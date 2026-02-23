"""async-server.py placeholder"""
"""
ASYNCHRONOUS HTTP SERVER
Simple async HTTP server using asyncio
Demonstrates async/await pattern in Python
"""

import asyncio
import json
from datetime import datetime
from urllib.parse import parse_qs, urlparse

class AsyncHTTPServer:
    def __init__(self, host='localhost', port=8000):
        self.host = host
        self.port = port
        self.routes = {}
        self.middleware = []
        
    def route(self, path, methods=['GET']):
        """Decorator to register route handlers"""
        def decorator(handler):
            for method in methods:
                self.routes[(method, path)] = handler
            return handler
        return decorator
    
    def use(self, middleware_func):
        """Add middleware to the chain"""
        self.middleware.append(middleware_func)
    
    async def handle_client(self, reader, writer):
        """Handle client connection"""
        try:
            # Read request
            request_data = await reader.read(1024)
            request = request_data.decode('utf-8')
            
            # Parse request
            lines = request.split('\r\n')
            if not lines:
                return
            
            # Parse request line
            method, path, version = lines[0].split()
            
            # Parse headers
            headers = {}
            for line in lines[1:]:
                if line == '':
                    break
                key, value = line.split(': ', 1)
                headers[key] = value
            
            # Parse body if present
            body = ''
            if 'Content-Length' in headers:
                content_length = int(headers['Content-Length'])
                body = request[-content_length:]
            
            # Parse query parameters
            parsed_url = urlparse(path)
            path = parsed_url.path
            query_params = parse_qs(parsed_url.query)
            
            # Create request object
            req = {
                'method': method,
                'path': path,
                'headers': headers,
                'body': body,
                'query': query_params,
                'timestamp': datetime.now().isoformat()
            }
            
            # Create response object
            res = {
                'status': 200,
                'headers': {'Content-Type': 'text/plain'},
                'body': ''
            }
            
            # Apply middleware chain
            for middleware_func in self.middleware:
                result = await middleware_func(req, res)
                if result is False:  # Stop chain
                    break
            
            # Find route handler
            handler = self.routes.get((method, path))
            if handler:
                await handler(req, res)
            else:
                res['status'] = 404
                res['body'] = '404 Not Found'
            
            # Send response
            response = f"HTTP/1.1 {res['status']} {self._get_status_text(res['status'])}\r\n"
            for key, value in res['headers'].items():
                response += f"{key}: {value}\r\n"
            response += f"Content-Length: {len(res['body'])}\r\n"
            response += "\r\n"
            response += res['body']
            
            writer.write(response.encode('utf-8'))
            await writer.drain()
            
        except Exception as e:
            print(f"Error handling client: {e}")
        finally:
            writer.close()
            await writer.wait_closed()
    
    async def run(self):
        """Start the server"""
        server = await asyncio.start_server(
            self.handle_client,
            self.host,
            self.port
        )
        
        print(f"Server running at http://{self.host}:{self.port}/")
        
        async with server:
            await server.serve_forever()
    
    def _get_status_text(self, status):
        """Get HTTP status text"""
        status_texts = {
            200: 'OK',
            201: 'Created',
            400: 'Bad Request',
            404: 'Not Found',
            500: 'Internal Server Error'
        }
        return status_texts.get(status, 'Unknown')

# Example middleware
async def logger_middleware(req, res):
    print(f"[{req['timestamp']}] {req['method']} {req['path']}")
    return True

async def json_middleware(req, res):
    if req['headers'].get('Content-Type') == 'application/json':
        try:
            req['json'] = json.loads(req['body'])
        except:
            res['status'] = 400
            res['body'] = 'Invalid JSON'
            return False
    return True

async def cors_middleware(req, res):
    res['headers']['Access-Control-Allow-Origin'] = '*'
    res['headers']['Access-Control-Allow-Methods'] = 'GET, POST, PUT, DELETE'
    res['headers']['Access-Control-Allow-Headers'] = 'Content-Type'
    return True

# Example usage
server = AsyncHTTPServer()

# Add middleware
server.use(logger_middleware)
server.use(json_middleware)
server.use(cors_middleware)

# Define routes
@server.route('/')
async def home(req, res):
    res['headers']['Content-Type'] = 'text/html'
    res['body'] = """
    <html>
        <head><title>Async Server</title></head>
        <body>
            <h1>Welcome to Async HTTP Server</h1>
            <p>This is a simple async HTTP server in Python</p>
        </body>
    </html>
    """

@server.route('/api/time')
async def get_time(req, res):
    res['headers']['Content-Type'] = 'application/json'
    res['body'] = json.dumps({
        'time': datetime.now().isoformat(),
        'timestamp': datetime.now().timestamp()
    })

@server.route('/api/echo', methods=['POST'])
async def echo(req, res):
    res['headers']['Content-Type'] = 'application/json'
    res['body'] = json.dumps({
        'received': req.get('json', req['body']),
        'method': req['method'],
        'headers': req['headers']
    })

# Run server
if __name__ == '__main__':
    asyncio.run(server.run())