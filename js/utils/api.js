/**
 * API UTILITIES
 * Helper functions for API calls
 */

const API = {
    /**
     * Base fetch with error handling
     */
    async fetch(url, options = {}) {
        try {
            const response = await fetch(url, {
                ...options,
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers
                }
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            return { success: true, data };
        } catch (error) {
            console.error('API fetch error:', error);
            return { success: false, error: error.message };
        }
    },

    /**
     * GET request
     */
    async get(url, params = {}) {
        const queryString = new URLSearchParams(params).toString();
        const fullUrl = queryString ? `${url}?${queryString}` : url;
        return this.fetch(fullUrl);
    },

    /**
     * POST request
     */
    async post(url, data = {}) {
        return this.fetch(url, {
            method: 'POST',
            body: JSON.stringify(data)
        });
    },

    /**
     * PUT request
     */
    async put(url, data = {}) {
        return this.fetch(url, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    },

    /**
     * DELETE request
     */
    async delete(url) {
        return this.fetch(url, {
            method: 'DELETE'
        });
    },

    /**
     * Fetch with timeout
     */
    async fetchWithTimeout(url, options = {}, timeout = 5000) {
        const controller = new AbortController();
        const id = setTimeout(() => controller.abort(), timeout);

        try {
            const response = await fetch(url, {
                ...options,
                signal: controller.signal
            });
            clearTimeout(id);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            return { success: true, data };
        } catch (error) {
            clearTimeout(id);
            console.error('API fetch error:', error);
            return { success: false, error: error.message };
        }
    },

    /**
     * Fetch with retry
     */
    async fetchWithRetry(url, options = {}, maxRetries = 3, delay = 1000) {
        for (let i = 0; i < maxRetries; i++) {
            const result = await this.fetch(url, options);
            if (result.success) return result;
            
            if (i < maxRetries - 1) {
                await new Promise(resolve => setTimeout(resolve, delay * Math.pow(2, i)));
            }
        }
        return { success: false, error: 'Max retries exceeded' };
    },

    /**
     * Fetch GitHub API
     */
    async github(endpoint) {
        const response = await this.fetch(`https://api.github.com${endpoint}`);
        return response;
    },

    /**
     * Fetch with cache
     */
    async fetchWithCache(url, options = {}, cacheTime = 300000) { // 5 minutes default
        const cacheKey = `api_cache_${url}`;
        const cached = Storage.getWithExpiry(cacheKey);
        
        if (cached) {
            return { success: true, data: cached, cached: true };
        }

        const result = await this.fetch(url, options);
        if (result.success) {
            Storage.setWithExpiry(cacheKey, result.data, cacheTime);
        }
        
        return { ...result, cached: false };
    }
};

// Export for use
window.API = API;