/**
 * LANGUAGE TOGGLE COMPONENT
 * Handles English/Amharic language switching
 */

class LanguageToggle {
    constructor() {
        this.langSwitcher = document.getElementById('lang-switcher');
        this.enSpan = this.langSwitcher?.querySelector('span:first-child');
        this.amSpan = this.langSwitcher?.querySelector('span:last-child');
        this.currentLang = localStorage.getItem('language') || 'en';
        this.translations = window.translations || {};
        
        this.init();
    }
    
    init() {
        if (!this.langSwitcher) return;
        
        this.setLanguage(this.currentLang);
        
        this.langSwitcher.addEventListener('click', () => {
            this.currentLang = this.currentLang === 'en' ? 'am' : 'en';
            this.setLanguage(this.currentLang);
        });
    }
    
    setLanguage(lang) {
        localStorage.setItem('language', lang);
        document.documentElement.lang = lang;
        
        // Update toggle button display
        if (this.enSpan && this.amSpan) {
            if (lang === 'en') {
                this.enSpan.style.display = 'inline';
                this.amSpan.style.display = 'none';
            } else {
                this.enSpan.style.display = 'none';
                this.amSpan.style.display = 'inline';
            }
        }
        
        // Translate all elements with data-translate attribute
        this.translatePage(lang);
        
        // Dispatch custom event
        window.dispatchEvent(new CustomEvent('languageChanged', { detail: { language: lang } }));
    }
    
    translatePage(lang) {
        const elements = document.querySelectorAll('[data-translate]');
        
        elements.forEach(element => {
            const key = element.getAttribute('data-translate');
            
            if (this.translations[lang] && this.translations[lang][key]) {
                const translation = this.translations[lang][key];
                
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    if (element.hasAttribute('placeholder')) {
                        element.placeholder = translation;
                    } else if (element.hasAttribute('value')) {
                        element.value = translation;
                    }
                } else {
                    element.textContent = translation;
                }
            }
        });
        
        // Update meta tags
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription && this.translations[lang]) {
            metaDescription.setAttribute('content', this.translations[lang]['meta.description'] || metaDescription.getAttribute('content'));
        }
        
        // Update title
        const titleMap = {
            en: 'Biruk Awol | System Developer & CS Student',
            am: 'ብሩክ አወል | የሲስተም ገንቢ እና የኮምፒውተር ሳይንስ ተማሪ'
        };
        
        if (titleMap[lang]) {
            document.title = titleMap[lang];
        }
    }
    
    getCurrentLanguage() {
        return this.currentLang;
    }
    
    isAmharic() {
        return this.currentLang === 'am';
    }
    
    isEnglish() {
        return this.currentLang === 'en';
    }
    
    translate(key, lang = this.currentLang) {
        if (this.translations[lang] && this.translations[lang][key]) {
            return this.translations[lang][key];
        }
        return key;
    }
}

// Initialize language toggle
document.addEventListener('DOMContentLoaded', () => {
    window.languageToggle = new LanguageToggle();
});