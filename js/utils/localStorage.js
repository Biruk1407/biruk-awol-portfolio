/**
 * LOCAL STORAGE UTILITIES
 * Helper functions for localStorage management
 */

const Storage = {
    /**
     * Set item in localStorage
     */
    set(key, value) {
        try {
            const serialized = JSON.stringify(value);
            localStorage.setItem(key, serialized);
            return true;
        } catch (error) {
            console.error('Error saving to localStorage:', error);
            return false;
        }
    },

    /**
     * Get item from localStorage
     */
    get(key, defaultValue = null) {
        try {
            const serialized = localStorage.getItem(key);
            if (serialized === null) return defaultValue;
            return JSON.parse(serialized);
        } catch (error) {
            console.error('Error reading from localStorage:', error);
            return defaultValue;
        }
    },

    /**
     * Remove item from localStorage
     */
    remove(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error('Error removing from localStorage:', error);
            return false;
        }
    },

    /**
     * Clear all localStorage
     */
    clear() {
        try {
            localStorage.clear();
            return true;
        } catch (error) {
            console.error('Error clearing localStorage:', error);
            return false;
        }
    },

    /**
     * Check if key exists
     */
    has(key) {
        return localStorage.getItem(key) !== null;
    },

    /**
     * Get all keys
     */
    keys() {
        return Object.keys(localStorage);
    },

    /**
     * Get storage size
     */
    size() {
        return localStorage.length;
    },

    /**
     * Get storage usage in bytes
     */
    usage() {
        let total = 0;
        for (let key in localStorage) {
            if (localStorage.hasOwnProperty(key)) {
                total += localStorage[key].length * 2; // UTF-16 = 2 bytes per character
            }
        }
        return total;
    },

    /**
     * Set with expiration
     */
    setWithExpiry(key, value, ttl) {
        const item = {
            value: value,
            expiry: Date.now() + ttl
        };
        this.set(key, item);
    },

    /**
     * Get with expiration check
     */
    getWithExpiry(key, defaultValue = null) {
        const item = this.get(key);
        if (!item) return defaultValue;
        
        if (item.expiry && Date.now() > item.expiry) {
            this.remove(key);
            return defaultValue;
        }
        
        return item.value;
    }
};

// Export for use
window.Storage = Storage;