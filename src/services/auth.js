import { api } from './api';

export const auth = {
    getCurrentUser: () => {
        const user = sessionStorage.getItem('nuggets_user');
        return user ? JSON.parse(user) : null;
    },

    login: async (email, password) => {
        const user = await api.login(email, password);
        sessionStorage.setItem('nuggets_user', JSON.stringify(user));
        return user;
    },

    logout: () => {
        sessionStorage.removeItem('nuggets_user');
    }
};