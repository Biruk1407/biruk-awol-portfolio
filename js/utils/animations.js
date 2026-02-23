/**
 * ANIMATION UTILITIES
 * Helper functions for animations and transitions
 */

const Animations = {
    /**
     * Animate element with keyframes
     */
    animate(element, keyframes, options) {
        if (!element) return null;
        return element.animate(keyframes, options);
    },

    /**
     * Fade in element
     */
    fadeIn(element, duration = 300) {
        if (!element) return;
        element.style.opacity = 0;
        element.style.display = 'block';
        
        let last = performance.now();
        const timer = setInterval(() => {
            const now = performance.now();
            const progress = Math.min((now - last) / duration, 1);
            element.style.opacity = progress;
            
            if (progress >= 1) {
                clearInterval(timer);
            }
        }, 16);
    },

    /**
     * Fade out element
     */
    fadeOut(element, duration = 300) {
        if (!element) return;
        element.style.opacity = 1;
        
        let last = performance.now();
        const timer = setInterval(() => {
            const now = performance.now();
            const progress = Math.min((now - last) / duration, 1);
            element.style.opacity = 1 - progress;
            
            if (progress >= 1) {
                element.style.display = 'none';
                clearInterval(timer);
            }
        }, 16);
    },

    /**
     * Slide element in from direction
     */
    slideIn(element, direction = 'left', duration = 300) {
        if (!element) return;
        
        const directions = {
            left: { start: '-100px', end: '0' },
            right: { start: '100px', end: '0' },
            top: { start: '-100px', end: '0' },
            bottom: { start: '100px', end: '0' }
        };
        
        const transform = direction === 'left' || direction === 'right' ? 'translateX' : 'translateY';
        element.style.transform = `${transform}(${directions[direction].start})`;
        element.style.opacity = 0;
        element.style.display = 'block';
        
        let last = performance.now();
        const timer = setInterval(() => {
            const now = performance.now();
            const progress = Math.min((now - last) / duration, 1);
            
            const current = directions[direction].start * (1 - progress) + 
                           parseInt(directions[direction].end) * progress;
            
            element.style.transform = `${transform}(${current}px)`;
            element.style.opacity = progress;
            
            if (progress >= 1) {
                element.style.transform = '';
                clearInterval(timer);
            }
        }, 16);
    },

    /**
     * Scale element
     */
    scale(element, from = 0, to = 1, duration = 300) {
        if (!element) return;
        
        element.style.transform = `scale(${from})`;
        element.style.display = 'block';
        
        let last = performance.now();
        const timer = setInterval(() => {
            const now = performance.now();
            const progress = Math.min((now - last) / duration, 1);
            
            const current = from * (1 - progress) + to * progress;
            element.style.transform = `scale(${current})`;
            
            if (progress >= 1) {
                element.style.transform = '';
                clearInterval(timer);
            }
        }, 16);
    },

    /**
     * Rotate element
     */
    rotate(element, from = 0, to = 360, duration = 1000) {
        if (!element) return;
        
        element.style.transform = `rotate(${from}deg)`;
        
        let last = performance.now();
        const timer = setInterval(() => {
            const now = performance.now();
            const progress = Math.min((now - last) / duration, 1);
            
            const current = from * (1 - progress) + to * progress;
            element.style.transform = `rotate(${current}deg)`;
            
            if (progress >= 1) {
                element.style.transform = '';
                clearInterval(timer);
            }
        }, 16);
    },

    /**
     * Typewriter effect
     */
    typewriter(element, text, speed = 50, callback) {
        if (!element) return;
        
        element.textContent = '';
        let i = 0;
        
        const timer = setInterval(() => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(timer);
                if (callback) callback();
            }
        }, speed);
        
        return timer;
    },

    /**
     * Blink animation
     */
    blink(element, speed = 500) {
        if (!element) return;
        
        let visible = true;
        const timer = setInterval(() => {
            visible = !visible;
            element.style.opacity = visible ? 1 : 0;
        }, speed);
        
        return timer;
    },

    /**
     * Shake animation
     */
    shake(element, intensity = 5, duration = 500) {
        if (!element) return;
        
        const originalTransform = element.style.transform;
        let last = performance.now();
        const timer = setInterval(() => {
            const now = performance.now();
            const elapsed = now - last;
            
            if (elapsed >= duration) {
                element.style.transform = originalTransform;
                clearInterval(timer);
                return;
            }
            
            const x = (Math.random() - 0.5) * intensity;
            const y = (Math.random() - 0.5) * intensity;
            element.style.transform = `translate(${x}px, ${y}px)`;
        }, 50);
        
        return timer;
    },

    /**
     * Pulse animation
     */
    pulse(element, scale = 1.1, duration = 1000) {
        if (!element) return;
        
        const originalTransform = element.style.transform;
        const timer = setInterval(() => {
            element.style.transform = `scale(${scale})`;
            setTimeout(() => {
                element.style.transform = originalTransform;
            }, duration / 2);
        }, duration);
        
        return timer;
    },

    /**
     * Stop all animations on element
     */
    stopAnimations(element) {
        if (!element) return;
        element.style.transition = 'none';
        element.style.animation = 'none';
        element.getAnimations().forEach(anim => anim.cancel());
    },

    /**
     * Reset element styles
     */
    resetStyles(element) {
        if (!element) return;
        element.style.cssText = '';
    },

    /**
     * Chain animations
     */
    chainAnimations(element, animations) {
        return animations.reduce((promise, animation) => {
            return promise.then(() => {
                return new Promise(resolve => {
                    const { name, params } = animation;
                    if (this[name]) {
                        this[name](element, ...params);
                        setTimeout(resolve, params.duration || 300);
                    } else {
                        resolve();
                    }
                });
            });
        }, Promise.resolve());
    },

    /**
     * Parallel animations
     */
    parallelAnimations(elements, animations) {
        return Promise.all(elements.map((element, index) => {
            const animation = animations[index];
            if (!element || !animation) return Promise.resolve();
            
            return new Promise(resolve => {
                const { name, params } = animation;
                if (this[name]) {
                    this[name](element, ...params);
                    setTimeout(resolve, params.duration || 300);
                } else {
                    resolve();
                }
            });
        }));
    }
};

// Export for use
window.Animations = Animations;