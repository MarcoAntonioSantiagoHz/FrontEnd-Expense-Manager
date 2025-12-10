// Bank Accounts Service - API Integration
import { API_CONFIG, apiFetch } from '../config/api.js';

export class BankAccountsService {
    static async findAll() {
        const result = await apiFetch(API_CONFIG.ENDPOINTS.ACCOUNTS, {
            method: 'GET'
        });


        if (result.success) {
            return result.data;
        }

        console.error('Error fetching accounts:', result.error);
        return [];
    }

    static async findById(id) {
        const result = await apiFetch(`${API_CONFIG.ENDPOINTS.ACCOUNTS}/${id}`, {
            method: 'GET'
        });

        if (result.success) {
            return result.data;
        }

        console.error('Error fetching account:', result.error);
        return null;
    }

    static async create(data) {
        const result = await apiFetch(API_CONFIG.ENDPOINTS.ACCOUNTS + "/create", {
            method: 'POST',
            body: JSON.stringify(data)
        });

        if (result.success) {
            return result.data;
        }

        console.error('Error creating account:', result.error);
        throw new Error(result.error);
    }

    static async update(id, data) {
        const result = await apiFetch(`${API_CONFIG.ENDPOINTS.ACCOUNTS}/update/${id}/`, {
            method: 'PUT',
            body: JSON.stringify(data)
        });

        if (result.success) {
            return result.data;
        }

        console.error('Error updating account:', result.error);
        throw new Error(result.error);
    }

    static async delete(id) {
        const result = await apiFetch(`${API_CONFIG.ENDPOINTS.ACCOUNTS}/delete/${id}/`, {
            method: 'DELETE'
        });

        if (result.success) {
            return true;
        }

        console.error('Error deleting account:', result.error);
        return false;
    }

    static async getTotalBalance() {
        const accounts = await this.findAll();
        return accounts.reduce((sum, item) => sum + parseFloat(item.balance || 0), 0);
    }

    static async findByType(type) {
        const accounts = await this.findAll();
        return accounts.filter(item => item.type === type);
    }

    static async updateBalance(id, amount, operation = 'add') {
        const account = await this.findById(id);
        if (!account) return null;

        const newBalance = operation === 'add'
            ? parseFloat(account.balance) + parseFloat(amount)
            : parseFloat(account.balance) - parseFloat(amount);

        return await this.update(id, { ...account, balance: newBalance });
    }
}
