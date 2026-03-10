export const formatters = {
    money: (amount) => {
        if (amount === undefined || amount === null) return '$0 MXN';
        return new Intl.NumberFormat('es-MX', { 
            style: 'currency', 
            currency: 'MXN',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(amount);
    },
    
    date: (dateString) => {
        if (!dateString) return '';
        return dateString;
    },
    
    uppercase: (text) => {
        if (!text) return '';
        return text.toUpperCase();
    }
};