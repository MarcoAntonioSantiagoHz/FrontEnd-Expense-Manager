// Bank EXPENSES Service - API Integration
import { API_CONFIG, apiFetch } from '../config/api.js';

export class ExpensesService {

    // static async findAll() {
    //     const result = await apiFetch(API_CONFIG.ENDPOINTS.EXPENSES, {
    //         method: 'GET'
    //     });

    //     console.log(await ExpensesService.findAll());

    //     if (result.success) {
    //         return result.data;
    //     }

    //     console.error('Error fetching EXPENSES:', result.error);
    //     return [];
    // }
    static async findAll() {
        const result = await apiFetch(API_CONFIG.ENDPOINTS.EXPENSES, {
            method: 'GET'
        });

        console.log('Fetched expenses:', result); // debug seguro

        if (result.success) {
            return result.data;
        }

        console.error('Error fetching EXPENSES:', result.error);
        return [];
    }

    static async findById(id) {
        const result = await apiFetch(`${API_CONFIG.ENDPOINTS.EXPENSES}/${id}`, {
            method: 'GET'
        });

        if (result.success) {
            return result.data;
        }

        console.error('Error fetching account:', result.error);
        return null;
    }

    static async create(data) {
        const result = await apiFetch(API_CONFIG.ENDPOINTS.EXPENSES + "/create/", {
            method: 'POST',
            body: JSON.stringify(data)
        });

        if (result.success) {
            return result.data;
        }

        console.error('Error creating account:', result.error);
        throw new Error(result.error);
    }


    // SERVICE CHANGE STATUS ONLY STATUS
    static async updateStatus(id, status) {
        const payload = { status };
        const result = await apiFetch(`${API_CONFIG.ENDPOINTS.EXPENSES}/${id}/status/`, {
            method: 'PATCH',
            body: JSON.stringify(payload)
        });

        console.log('Payload enviado:', payload);
        console.log('Respuesta de la API:', result);

        if (result.success) return result.data;

        console.error('Error updating status:', result.error);
        throw new Error(result.error || 'Error updating status');
    }
    // SERVICE UPDATE ALL EXPENSE
    static async update(id, data) {
        const result = await apiFetch(`${API_CONFIG.ENDPOINTS.EXPENSES}/update/${id}/`, {
            method: 'PUT',
            body: JSON.stringify(data)
        });

        if (result.success) {
            return result.data;
        }

        console.error('Error updating EXPENSE:', result.error);
        throw new Error(result.error);
    }



    static async getTotalBalance() {
        const EXPENSES = await this.findAll();
        return EXPENSES.reduce((sum, item) => sum + parseFloat(item.balance || 0), 0);
    }

    static async findByType(type) {
        const EXPENSES = await this.findAll();
        return EXPENSES.filter(item => item.type === type);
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
