/**
 * THEME TOGGLE COMPONENT
 * Handles dark/light theme switching with local storage
 */

class ThemeToggle {
    constructor() {
        this.themeSwitcher = document.getElementById('theme-switcher');
        this.htmlElement = document.documentElement;
        this.moonIcon = document.querySelector('.fa-moon');
        this.sunIcon = document.querySelector('.fa-sun');
        
        this.init();
    }
    
    init() {
        // Check for saved theme preference
        const savedTheme = localStorage.getItem('theme') || 'neon-dark';
        this.setTheme(savedTheme);
        
        // Add event listener
        if (this.themeSwitcher) {
            this.themeSwitcher.addEventListener('click', () => this.toggleTheme());
        }
        
        // Listen for system theme changes
        window.matchMedia('(prefers-color-scheme: dark)').addListener((e) => {
            if (!localStorage.getItem('theme')) {
                this.setTheme(e.matches ? 'neon-dark' : 'light');
            }
        });
    }
    
    toggleTheme() {
        const currentTheme = this.htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'neon-dark' ? 'light' : 'neon-dark';
        
        this.setTheme(newTheme);
        this.animateThemeSwitch();
    }
    
    setTheme(theme) {
        this.htmlElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        this.updateIcons(theme);
        
        // Dispatch custom event for other components
        window.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme } }));
    }
    
    updateIcons(theme) {
        if (!this.moonIcon || !this.sunIcon) return;
        
        if (theme === 'neon-dark') {
            this.moonIcon.style.display = 'inline-block';
            this.sunIcon.style.display = 'none';
        } else {
            this.moonIcon.style.display = 'none';
            this.sunIcon.style.display = 'inline-block';
        }
    }
    
    animateThemeSwitch() {
        document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
        setTimeout(() => {
            document.body.style.transition = '';
        }, 300);
        
        // Add flash effect
        const flash = document.createElement('div');
        flash.style.position = 'fixed';
        flash.style.top = '0';
        flash.style.left = '0';
        flash.style.width = '100%';
        flash.style.height = '100%';
        flash.style.backgroundColor = 'rgba(0, 255, 255, 0.1)';
        flash.style.pointerEvents = 'none';
        flash.style.zIndex = '9999';
        flash.style.animation = 'fadeOut 0.3s ease';
        document.body.appendChild(flash);
        
        setTimeout(() => {
            document.body.removeChild(flash);
        }, 300);
    }
    
    getCurrentTheme() {
        return this.htmlElement.getAttribute('data-theme');
    }
    
    isDark() {
        return this.getCurrentTheme() === 'neon-dark';
    }
    
    isLight() {
        return this.getCurrentTheme() === 'light';
    }
}

// Initialize theme toggle
document.addEventListener('DOMContentLoaded', () => {
    window.themeToggle = new ThemeToggle();
});