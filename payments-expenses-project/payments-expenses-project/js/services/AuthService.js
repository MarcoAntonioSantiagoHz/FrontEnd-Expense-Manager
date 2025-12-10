// Authentication Service
import { Storage } from '../models/Storage.js';

export class AuthService {
    static CURRENT_USER_KEY = 'currentUser';
    static SESSION_KEY = 'session';

    static isAuthenticated() {
        const session = Storage.get(this.SESSION_KEY);
        if (!session) return false;

        // Check if session is expired (24 hours)
        const sessionTime = new Date(session.timestamp);
        const now = new Date();
        const hoursDiff = (now - sessionTime) / 1000 / 60 / 60;

        if (hoursDiff > 24) {
            this.logout();
            return false;
        }

        return true;
    }

    static getCurrentUser() {
        return Storage.get(this.CURRENT_USER_KEY);
    }

    static login(user) {
        Storage.set(this.CURRENT_USER_KEY, user);
        Storage.set(this.SESSION_KEY, {
            timestamp: new Date().toISOString()
        });
    }

    static logout() {
        Storage.remove(this.CURRENT_USER_KEY);
        Storage.remove(this.SESSION_KEY);
    }

    static updateUser(userData) {
        const currentUser = this.getCurrentUser();
        if (currentUser) {
            const updatedUser = { ...currentUser, ...userData };
            Storage.set(this.CURRENT_USER_KEY, updatedUser);
        }
    }
}
