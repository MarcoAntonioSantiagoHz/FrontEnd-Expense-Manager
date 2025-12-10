// Utility functions
export const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
};

// export const formatDate = (dateString) => {
//     const date = new Date(dateString);
//     return new Intl.DateFormat('en-US', {
//         year: 'numeric',
//         month: 'short',
//         day: 'numeric'
//     }).format(date);
// };

// export const formatDateTime = (dateString) => {
//     const date = new Date(dateString);
//     return new Intl.DateFormat('en-US', {
//         year: 'numeric',
//         month: 'short',
//         day: 'numeric',
//         hour: '2-digit',
//         minute: '2-digit'
//     }).format(date);
// };
// helpers.js
export const formatDate = (dateString) => {
    if (!dateString) return ''; // si es null o undefined, retornar vacío
    const date = new Date(dateString);
    if (isNaN(date)) return ''; // si no es un date válido, retornar vacío
    return new Intl.DateTimeFormat('es-MX', {
        year: 'numeric',
        month: 'short',
        day: '2-digit'
    }).format(date);
};


export const formatNumber = (num) => {
    return new Intl.NumberFormat('en-US').format(num);
};

export const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

export const validateRequired = (value, fieldName) => {
    if (!value || value.trim() === '') {
        return `${fieldName} is required`;
    }
    return null;
};

export const validateNumber = (value, fieldName) => {
    if (isNaN(value) || value === '') {
        return `${fieldName} must be a valid number`;
    }
    if (parseFloat(value) < 0) {
        return `${fieldName} must be positive`;
    }
    return null;
};

export const truncate = (str, length = 50) => {
    if (str.length <= length) return str;
    return str.substring(0, length) + '...';
};

export const getInitials = (name) => {
    return name
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .substring(0, 2);
};

export const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

export const getStatusBadgeClass = (status) => {
    const statusMap = {
        'completed': 'badge-success',
        'pending': 'badge-warning',
        'failed': 'badge-danger',
        'cancelled': 'badge-gray',
        'approved': 'badge-success',
        'rejected': 'badge-danger',
        'active': 'badge-success',
        'inactive': 'badge-gray'
    };
    return statusMap[status.toLowerCase()] || 'badge-gray';
};

export const generateId = () => {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const groupBy = (array, key) => {
    return array.reduce((result, item) => {
        const group = item[key];
        if (!result[group]) {
            result[group] = [];
        }
        result[group].push(item);
        return result;
    }, {});
};

export const sortBy = (array, key, order = 'asc') => {
    return [...array].sort((a, b) => {
        if (a[key] < b[key]) return order === 'asc' ? -1 : 1;
        if (a[key] > b[key]) return order === 'asc' ? 1 : -1;
        return 0;
    });
};

export const filterBy = (array, filters) => {
    return array.filter(item => {
        return Object.keys(filters).every(key => {
            if (!filters[key]) return true;
            return item[key] === filters[key];
        });
    });
};

export const calculatePercentageChange = (current, previous) => {
    if (previous === 0) return current > 0 ? 100 : 0;
    return ((current - previous) / previous) * 100;
};
