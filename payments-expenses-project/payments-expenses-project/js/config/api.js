// API Configuration
export const API_CONFIG = {
    BASE_URL: 'http://127.0.0.1:8000/api/v1', 
    ENDPOINTS: {
        ACCOUNTS: '/accounts',
        EXPENSES: '/expenses',
        PAYMENTS: '/payments',
        USERS: '/users'
    },
    HEADERS: {
        'Content-Type': 'application/json',
        // 'ngrok-skip-browser-warning': 'true' // Required for ngrok
    }
};


// Helper to build full URL
export const buildUrl = (endpoint) => {
    return `${API_CONFIG.BASE_URL}${endpoint}`;
};
// API fetch wrapper with error handling
export const apiFetch = async (endpoint, options = {}) => {
    try {
        const response = await fetch(buildUrl(endpoint), {
            ...options,
            headers: {
                ...API_CONFIG.HEADERS,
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
};
