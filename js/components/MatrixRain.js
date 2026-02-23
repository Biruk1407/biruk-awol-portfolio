/**
 * MATRIX RAIN EFFECT
 * Digital rain animation inspired by The Matrix
 * Creates falling characters with cyberpunk aesthetic
 */

class MatrixRain {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.characters = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ$%#@!&*()+=-[]{};:?/<>';
        this.fontSize = 16;
        this.columns = 0;
        this.drops = [];
        this.speed = 1;
        this.isRunning = false;
        this.animationFrame = null;
        
        // Color variations
        this.colors = {
            primary: '#00ffff',
            secondary: '#0077ff',
            tertiary: '#00ccff',
            fade: 'rgba(0, 255, 255, 0.1)'
        };
        
        this.init();
    }

    init() {
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.columns = Math.floor(this.canvas.width / this.fontSize);
        
        // Initialize drops
        for (let i = 0; i < this.columns; i++) {
            this.drops[i] = Math.floor(Math.random() * -this.canvas.height / this.fontSize);
        }
    }

    start() {
        if (!this.isRunning) {
            this.isRunning = true;
            this.animate();
        }
    }

    stop() {
        this.isRunning = false;
        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
            this.animationFrame = null;
        }
    }

    animate() {
        if (!this.isRunning) return;
        
        // Create fading trail effect
        this.ctx.fillStyle = 'rgba(10, 12, 15, 0.05)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Set text style
        this.ctx.font = `${this.fontSize}px 'JetBrains Mono', 'Fira Code', monospace`;
        
        // Draw characters
        for (let i = 0; i < this.drops.length; i++) {
            // Random character
            const char = this.characters[Math.floor(Math.random() * this.characters.length)];
            
            // Calculate position
            const x = i * this.fontSize;
            const y = this.drops[i] * this.fontSize;
            
            // Color gradient based on position
            const gradient = this.ctx.createLinearGradient(x, y - 20, x, y + 20);
            gradient.addColorStop(0, this.colors.fade);
            gradient.addColorStop(0.5, this.colors.primary);
            gradient.addColorStop(1, this.colors.fade);
            
            // Glow effect
            this.ctx.shadowColor = this.colors.primary;
            this.ctx.shadowBlur = 10;
            this.ctx.shadowOffsetX = 0;
            this.ctx.shadowOffsetY = 0;
            
            // Draw character with varying opacity
            this.ctx.fillStyle = gradient;
            this.ctx.fillText(char, x, y);
            
            // Reset shadow
            this.ctx.shadowBlur = 0;
            
            // Move drop
            if (y > this.canvas.height && Math.random() > 0.99) {
                this.drops[i] = 0;
            } else {
                this.drops[i] += this.speed;
            }
            
            // Add variation with occasional brighter characters
            if (Math.random() > 0.95) {
                this.ctx.fillStyle = '#ffffff';
                this.ctx.shadowBlur = 15;
                this.ctx.fillText(char, x, y);
                this.ctx.shadowBlur = 0;
            }
        }
        
        this.animationFrame = requestAnimationFrame(() => this.animate());
    }

    // Additional methods for enhanced effects
    addBurst(x, y) {
        const burstCount = 20;
        for (let i = 0; i < burstCount; i++) {
            setTimeout(() => {
                if (!this.isRunning) return;
                
                const angle = (i / burstCount) * Math.PI * 2;
                const distance = Math.random() * 50;
                const burstX = x + Math.cos(angle) * distance;
                const burstY = y + Math.sin(angle) * distance;
                
                this.ctx.font = `${this.fontSize}px 'JetBrains Mono'`;
                this.ctx.fillStyle = '#ffffff';
                this.ctx.shadowBlur = 20;
                this.ctx.fillText(
                    this.characters[Math.floor(Math.random() * this.characters.length)],
                    burstX,
                    burstY
                );
                this.ctx.shadowBlur = 0;
            }, i * 50);
        }
    }

    setSpeed(speed) {
        this.speed = Math.max(0.5, Math.min(3, speed));
    }

    setIntensity(intensity) {
        // Adjust number of drops or character density
        const newColumns = Math.floor((intensity / 100) * (window.innerWidth / this.fontSize));
        if (newColumns > this.columns) {
            // Add more drops
            for (let i = this.columns; i < newColumns; i++) {
                this.drops[i] = Math.floor(Math.random() * -this.canvas.height / this.fontSize);
            }
        }
        this.columns = newColumns;
    }

    clear() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    // Create matrix-style text reveal
    revealText(text, x, y, duration = 2000) {
        const chars = text.split('');
        const startTime = Date.now();
        
        const revealInterval = setInterval(() => {
            if (!this.isRunning) {
                clearInterval(revealInterval);
                return;
            }
            
            const elapsed = Date.now() - startTime;
            const progress = Math.min(1, elapsed / duration);
            const revealCount = Math.floor(chars.length * progress);
            
            // Clear area
            this.ctx.fillStyle = 'rgba(10, 12, 15, 1)';
            this.ctx.fillRect(x - 10, y - 20, chars.length * this.fontSize, 30);
            
            // Draw revealed characters
            this.ctx.font = `${this.fontSize}px 'JetBrains Mono'`;
            this.ctx.fillStyle = this.colors.primary;
            this.ctx.shadowBlur = 10;
            
            for (let i = 0; i < revealCount; i++) {
                this.ctx.fillText(chars[i], x + i * this.fontSize, y);
            }
            
            this.ctx.shadowBlur = 0;
            
            if (progress >= 1) {
                clearInterval(revealInterval);
            }
        }, 50);
    }

    // Create matrix-style code rain in a specific area
    rainInArea(x, y, width, height, density = 10) {
        const areaDrops = [];
        const areaColumns = Math.floor(width / this.fontSize);
        
        for (let i = 0; i < areaColumns; i++) {
            areaDrops[i] = Math.floor(Math.random() * -height / this.fontSize);
        }
        
        const rainInterval = setInterval(() => {
            if (!this.isRunning) {
                clearInterval(rainInterval);
                return;
            }
            
            // Clear area
            this.ctx.fillStyle = 'rgba(10, 12, 15, 0.1)';
            this.ctx.fillRect(x, y, width, height);
            
            // Draw area rain
            for (let i = 0; i < areaDrops.length; i += density) {
                const char = this.characters[Math.floor(Math.random() * this.characters.length)];
                const dropX = x + i * this.fontSize;
                const dropY = y + areaDrops[i] * this.fontSize;
                
                if (dropY < y + height) {
                    this.ctx.font = `${this.fontSize}px 'JetBrains Mono'`;
                    this.ctx.fillStyle = this.colors.primary;
                    this.ctx.shadowBlur = 5;
                    this.ctx.fillText(char, dropX, dropY);
                    this.ctx.shadowBlur = 0;
                }
                
                areaDrops[i] += this.speed;
                if (areaDrops[i] * this.fontSize > height) {
                    areaDrops[i] = 0;
                }
            }
        }, 50);
    }
}

// Export for use in main.js
window.MatrixRain = MatrixRain;