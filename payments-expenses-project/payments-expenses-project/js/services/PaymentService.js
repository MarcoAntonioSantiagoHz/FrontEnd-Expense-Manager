// Payment Service - API Integration
import { API_CONFIG, apiFetch } from '../config/api.js';

export class PaymentService {

    static async findAll() {
        const result = await apiFetch(API_CONFIG.ENDPOINTS.PAYMENTS, {
            method: 'GET'
        });

        console.log('Fetched PAYMENTS:', result); // debug seguro

        if (result.success) {
            return result.data;
        }

        console.error('Error fetching PAYMENTS:', result.error);
        return [];
    }

    static async findById(id) {
        const result = await apiFetch(`${API_CONFIG.ENDPOINTS.PAYMENTS}/${id}`, {
            method: 'GET'
        });

        if (result.success) {
            return result.data;
        }

        console.error('Error fetching account:', result.error);
        return null;
    }

    static async create(data) {
        const result = await apiFetch(API_CONFIG.ENDPOINTS.PAYMENTS + "/create/", {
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
        const result = await apiFetch(`${API_CONFIG.ENDPOINTS.PAYMENTS}/${id}/status/`, {
            method: 'PATCH',
            body: JSON.stringify(payload)
        });

        console.log('Payload enviado:', payload);
        console.log('Respuesta de la API:', result);

        if (result.success) return result.data;

        console.error('Error updating status:', result.error);
        throw new Error(result.error || 'Error updating status');
    }
    // SERVICE UPDATE ALL payment
    static async update(id, data) {
        const result = await apiFetch(`${API_CONFIG.ENDPOINTS.PAYMENTS}/update/${id}/`, {
            method: 'PUT',
            body: JSON.stringify(data)
        });

        if (result.success) {
            return result.data;
        }

        console.error('Error updating payment:', result.error);
        throw new Error(result.error);
    }



    static async getTotalBalance() {
        const PAYMENTS = await this.findAll();
        return PAYMENTS.reduce((sum, item) => sum + parseFloat(item.balance || 0), 0);
    }

    static async findByType(type) {
        const PAYMENTS = await this.findAll();
        return PAYMENTS.filter(item => item.type === type);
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
