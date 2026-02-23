/**
 * SKILL TREE VISUALIZATION
 * Interactive skill tree showing relationships between technologies
 * Uses canvas for rendering with hover effects
 */

class SkillTree {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = canvas.width;
        this.height = canvas.height;
        
        // Skill nodes data
        this.nodes = [
            // Core node
            { id: 'core', label: 'Computer Science', x: 250, y: 50, level: 0, category: 'core' },
            
            // Languages
            { id: 'js', label: 'JavaScript', x: 100, y: 150, level: 1, category: 'language', parent: 'core' },
            { id: 'cpp', label: 'C++', x: 200, y: 150, level: 1, category: 'language', parent: 'core' },
            { id: 'python', label: 'Python', x: 300, y: 150, level: 1, category: 'language', parent: 'core' },
            { id: 'java', label: 'Java', x: 400, y: 150, level: 1, category: 'language', parent: 'core' },
            
            // Frontend
            { id: 'html', label: 'HTML/CSS', x: 50, y: 250, level: 2, category: 'frontend', parent: 'js' },
            { id: 'react', label: 'React', x: 150, y: 250, level: 2, category: 'frontend', parent: 'js' },
            { id: 'tailwind', label: 'Tailwind', x: 250, y: 250, level: 2, category: 'frontend', parent: 'js' },
            
            // System
            { id: 'memory', label: 'Memory Mgmt', x: 150, y: 250, level: 2, category: 'system', parent: 'cpp' },
            { id: 'algo', label: 'Algorithms', x: 250, y: 250, level: 2, category: 'system', parent: 'cpp' },
            { id: 'os', label: 'OS Concepts', x: 350, y: 250, level: 2, category: 'system', parent: 'cpp' },
            
            // Backend
            { id: 'node', label: 'Node.js', x: 350, y: 250, level: 2, category: 'backend', parent: 'js' },
            { id: 'mongodb', label: 'MongoDB', x: 450, y: 250, level: 2, category: 'backend', parent: 'js' },
            
            // Advanced topics
            { id: 'compiler', label: 'Compilers', x: 100, y: 350, level: 3, category: 'advanced', parent: 'cpp' },
            { id: 'kernel', label: 'Kernel', x: 200, y: 350, level: 3, category: 'advanced', parent: 'os' },
            { id: 'distributed', label: 'Distributed Sys', x: 300, y: 350, level: 3, category: 'advanced', parent: 'node' }
        ];
        
        // Node states
        this.hoveredNode = null;
        this.selectedNode = null;
        
        // Colors
        this.colors = {
            core: '#00ffff',
            language: '#ffaa00',
            frontend: '#00ff9d',
            system: '#ff3355',
            backend: '#aa00ff',
            advanced: '#ff00aa',
            background: '#14181c',
            text: '#e0e0e0',
            line: 'rgba(0, 255, 255, 0.3)'
        };
        
        this.init();
    }

    init() {
        this.draw();
        this.attachEvents();
    }

    draw() {
        this.ctx.clearRect(0, 0, this.width, this.height);
        
        // Draw connections first
        this.drawConnections();
        
        // Draw nodes
        this.nodes.forEach(node => {
            this.drawNode(node);
        });
        
        // Draw labels
        this.nodes.forEach(node => {
            this.drawLabel(node);
        });
        
        // Draw hover effect
        if (this.hoveredNode) {
            this.drawHoverEffect(this.hoveredNode);
        }
        
        // Draw legend
        this.drawLegend();
    }

    drawConnections() {
        this.nodes.forEach(node => {
            if (node.parent) {
                const parent = this.nodes.find(n => n.id === node.parent);
                if (parent) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(parent.x, parent.y);
                    this.ctx.lineTo(node.x, node.y);
                    
                    // Gradient line
                    const gradient = this.ctx.createLinearGradient(parent.x, parent.y, node.x, node.y);
                    gradient.addColorStop(0, this.colors[parent.category] || this.colors.line);
                    gradient.addColorStop(1, this.colors[node.category] || this.colors.line);
                    
                    this.ctx.strokeStyle = gradient;
                    this.ctx.lineWidth = this.hoveredNode && (this.hoveredNode.id === node.id || this.hoveredNode.id === parent.id) ? 3 : 1.5;
                    this.ctx.shadowColor = this.colors.core;
                    this.ctx.shadowBlur = this.hoveredNode ? 10 : 5;
                    this.ctx.stroke();
                    
                    // Add arrow
                    this.drawArrow(parent, node);
                }
            }
        });
        
        this.ctx.shadowBlur = 0;
    }

    drawArrow(parent, child) {
        const angle = Math.atan2(child.y - parent.y, child.x - parent.x);
        const arrowSize = 8;
        const arrowX = child.x - 15 * Math.cos(angle);
        const arrowY = child.y - 15 * Math.sin(angle);
        
        this.ctx.beginPath();
        this.ctx.moveTo(arrowX, arrowY);
        this.ctx.lineTo(arrowX - arrowSize * Math.cos(angle - 0.3), arrowY - arrowSize * Math.sin(angle - 0.3));
        this.ctx.lineTo(arrowX - arrowSize * Math.cos(angle + 0.3), arrowY - arrowSize * Math.sin(angle + 0.3));
        this.ctx.closePath();
        
        this.ctx.fillStyle = this.colors[child.category] || this.colors.core;
        this.ctx.shadowBlur = 5;
        this.ctx.fill();
    }

    drawNode(node) {
        const radius = node.level === 0 ? 20 : (node.level === 1 ? 15 : 12);
        const color = this.colors[node.category] || this.colors.core;
        
        // Glow effect
        this.ctx.shadowColor = color;
        this.ctx.shadowBlur = 15;
        
        // Node circle
        this.ctx.beginPath();
        this.ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
        
        // Gradient fill
        const gradient = this.ctx.createRadialGradient(node.x - 3, node.y - 3, 2, node.x, node.y, radius);
        gradient.addColorStop(0, color);
        gradient.addColorStop(1, '#1a1e24');
        
        this.ctx.fillStyle = gradient;
        this.ctx.fill();
        
        // Border
        this.ctx.strokeStyle = color;
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
        
        // Inner glow for core node
        if (node.level === 0) {
            this.ctx.beginPath();
            this.ctx.arc(node.x, node.y, radius - 2, 0, Math.PI * 2);
            this.ctx.strokeStyle = '#ffffff';
            this.ctx.lineWidth = 1;
            this.ctx.stroke();
        }
        
        this.ctx.shadowBlur = 0;
    }

    drawLabel(node) {
        this.ctx.font = node.level === 0 ? 'bold 14px "JetBrains Mono", monospace' : '12px "JetBrains Mono", monospace';
        this.ctx.fillStyle = this.colors.text;
        this.ctx.shadowColor = this.colors.core;
        this.ctx.shadowBlur = 5;
        this.ctx.textAlign = 'center';
        this.ctx.fillText(node.label, node.x, node.y - 25);
        this.ctx.shadowBlur = 0;
    }

    drawHoverEffect(node) {
        this.ctx.beginPath();
        this.ctx.arc(node.x, node.y, 30, 0, Math.PI * 2);
        this.ctx.strokeStyle = this.colors[node.category] || this.colors.core;
        this.ctx.lineWidth = 2;
        this.ctx.setLineDash([5, 5]);
        this.ctx.stroke();
        this.ctx.setLineDash([]);
        
        // Draw info box
        const info = this.getNodeInfo(node);
        this.ctx.fillStyle = 'rgba(20, 24, 28, 0.95)';
        this.ctx.shadowBlur = 20;
        this.ctx.shadowColor = this.colors.core;
        this.ctx.fillRect(node.x + 40, node.y - 60, 200, 80);
        
        this.ctx.shadowBlur = 0;
        this.ctx.fillStyle = this.colors.text;
        this.ctx.font = 'bold 12px "JetBrains Mono", monospace';
        this.ctx.fillText(node.label, node.x + 50, node.y - 40);
        
        this.ctx.font = '10px "JetBrains Mono", monospace';
        info.split('\n').forEach((line, i) => {
            this.ctx.fillStyle = i === 0 ? this.colors[node.category] : this.colors.text;
            this.ctx.fillText(line, node.x + 50, node.y - 25 + i * 15);
        });
    }

    drawLegend() {
        const legendY = this.height - 100;
        const categories = [
            { label: 'Core', color: this.colors.core },
            { label: 'Languages', color: this.colors.language },
            { label: 'Frontend', color: this.colors.frontend },
            { label: 'System', color: this.colors.system },
            { label: 'Backend', color: this.colors.backend },
            { label: 'Advanced', color: this.colors.advanced }
        ];
        
        categories.forEach((cat, i) => {
            const x = 50 + i * 100;
            
            this.ctx.beginPath();
            this.ctx.arc(x, legendY, 6, 0, Math.PI * 2);
            this.ctx.fillStyle = cat.color;
            this.ctx.shadowBlur = 10;
            this.ctx.shadowColor = cat.color;
            this.ctx.fill();
            
            this.ctx.shadowBlur = 0;
            this.ctx.font = '10px "JetBrains Mono", monospace';
            this.ctx.fillStyle = this.colors.text;
            this.ctx.fillText(cat.label, x - 20, legendY + 20);
        });
        
        this.ctx.font = '8px "JetBrains Mono", monospace';
        this.ctx.fillStyle = 'rgba(255,255,255,0.5)';
        this.ctx.fillText('Hover over nodes for details', 50, legendY + 40);
    }

    getNodeInfo(node) {
        const infoMap = {
            'core': 'Foundation\nCS Fundamentals',
            'js': '85% mastery\nES6+, Async',
            'cpp': '75% mastery\nMemory, OOP',
            'python': '70% mastery\nData Science',
            'java': '60% mastery\nOOP, Android',
            'html': '90% mastery\nSemantic, Flex',
            'react': '70% mastery\nHooks, State',
            'tailwind': '80% mastery\nUtility-first',
            'memory': 'Memory Mgmt\nPointers, RAII',
            'algo': 'Algorithms\nSort, Search',
            'os': 'OS Concepts\nProcess, Thread',
            'node': 'Node.js\nExpress, API',
            'mongodb': 'MongoDB\nNoSQL, Agg',
            'compiler': 'Compilers\nParsing, AST',
            'kernel': 'Kernel\nSyscalls, Drivers',
            'distributed': 'Distributed\nConsensus, Scale'
        };
        
        return infoMap[node.id] || `${node.label}\nIn Progress`;
    }

    attachEvents() {
        this.canvas.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            const scaleX = this.canvas.width / rect.width;
            const scaleY = this.canvas.height / rect.height;
            
            const mouseX = (e.clientX - rect.left) * scaleX;
            const mouseY = (e.clientY - rect.top) * scaleY;
            
            // Check for node hover
            let hovered = null;
            for (const node of this.nodes) {
                const distance = Math.sqrt(
                    Math.pow(mouseX - node.x, 2) + Math.pow(mouseY - node.y, 2)
                );
                
                if (distance < 25) {
                    hovered = node;
                    break;
                }
            }
            
            if (hovered !== this.hoveredNode) {
                this.hoveredNode = hovered;
                this.draw();
            }
        });
        
        this.canvas.addEventListener('click', (e) => {
            if (this.hoveredNode) {
                this.selectedNode = this.hoveredNode;
                this.onNodeClick(this.hoveredNode);
            }
        });
        
        this.canvas.addEventListener('mouseleave', () => {
            this.hoveredNode = null;
            this.draw();
        });
    }

    onNodeClick(node) {
        // Show detailed info in console or trigger modal
        console.log('Selected skill:', node.label, node.category);
        
        // You could trigger a modal with more details here
        const event = new CustomEvent('skillSelected', { 
            detail: { node: node }
        });
        this.canvas.dispatchEvent(event);
    }

    // Animation method to highlight path to a node
    highlightPath(nodeId) {
        const node = this.nodes.find(n => n.id === nodeId);
        if (!node) return;
        
        const path = [node];
        let current = node;
        
        while (current.parent) {
            const parent = this.nodes.find(n => n.id === current.parent);
            if (parent) {
                path.unshift(parent);
                current = parent;
            } else {
                break;
            }
        }
        
        // Redraw with highlights
        this.draw();
        
        // Animate the path
        path.forEach((n, i) => {
            setTimeout(() => {
                this.drawNode(n);
            }, i * 200);
        });
    }
}

// Export for use in main.js
window.SkillTree = SkillTree;