/**
 * PARTICLE NETWORK COMPONENT
 * Interactive particle background using particles.js
 */

class ParticleNetwork {
    constructor() {
        this.container = document.getElementById('particle-network');
        this.theme = document.documentElement.getAttribute('data-theme');
        
        this.init();
    }
    
    init() {
        if (!this.container || typeof particlesJS === 'undefined') return;
        
        const isDark = this.theme === 'neon-dark';
        
        particlesJS('particle-network', {
            particles: {
                number: {
                    value: 80,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: isDark ? '#00ffff' : '#0066cc'
                },
                shape: {
                    type: 'circle',
                    stroke: {
                        width: 0,
                        color: '#000000'
                    }
                },
                opacity: {
                    value: 0.5,
                    random: false,
                    anim: {
                        enable: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: isDark ? '#00ffff' : '#0066cc',
                    opacity: 0.4,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: 'none',
                    random: false,
                    straight: false,
                    out_mode: 'out',
                    bounce: false
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: {
                        enable: true,
                        mode: 'grab'
                    },
                    onclick: {
                        enable: true,
                        mode: 'push'
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 140,
                        line_linked: {
                            opacity: 1
                        }
                    },
                    push: {
                        particles_nb: 4
                    }
                }
            },
            retina_detect: true
        });
        
        // Listen for theme changes
        window.addEventListener('themeChanged', (e) => {
            this.updateTheme(e.detail.theme);
        });
    }
    
    updateTheme(theme) {
        if (typeof pJSDom === 'undefined' || !pJSDom[0]) return;
        
        const isDark = theme === 'neon-dark';
        const color = isDark ? '#00ffff' : '#0066cc';
        
        // Update particle colors
        pJSDom[0].pJS.particles.color.value = color;
        pJSDom[0].pJS.particles.line_linked.color = color;
        
        // Refresh
        pJSDom[0].pJS.fn.particlesRefresh();
    }
    
    destroy() {
        if (typeof pJSDom !== 'undefined' && pJSDom[0]) {
            pJSDom[0].pJS.fn.vendors.destroypJS();
        }
    }
    
    pause() {
        if (typeof pJSDom !== 'undefined' && pJSDom[0]) {
            pJSDom[0].pJS.particles.move.enable = false;
        }
    }
    
    resume() {
        if (typeof pJSDom !== 'undefined' && pJSDom[0]) {
            pJSDom[0].pJS.particles.move.enable = true;
        }
    }
    
    setParticleCount(count) {
        if (typeof pJSDom !== 'undefined' && pJSDom[0]) {
            pJSDom[0].pJS.particles.number.value = count;
            pJSDom[0].pJS.fn.particlesRefresh();
        }
    }
    
    setSpeed(speed) {
        if (typeof pJSDom !== 'undefined' && pJSDom[0]) {
            pJSDom[0].pJS.particles.move.speed = speed;
        }
    }
}

// Initialize particle network
document.addEventListener('DOMContentLoaded', () => {
    window.particleNetwork = new ParticleNetwork();
});