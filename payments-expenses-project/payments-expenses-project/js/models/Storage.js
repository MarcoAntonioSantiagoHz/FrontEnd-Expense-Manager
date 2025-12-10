// Storage utility for LocalStorage operations
export class Storage {
    static get(key) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (error) {
            console.error('Storage get error:', error);
            return null;
        }
    }

    static set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error('Storage set error:', error);
            return false;
        }
    }

    static remove(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error('Storage remove error:', error);
            return false;
        }
    }

    static clear() {
        try {
            localStorage.clear();
            return true;
        } catch (error) {
            console.error('Storage clear error:', error);
            return false;
        }
    }
}

// Base Model class
export class Model {
    constructor(storageKey) {
        this.storageKey = storageKey;
        this.items = Storage.get(storageKey) || [];
    }

    findAll() {
        return this.items;
    }

    findById(id) {
        return this.items.find(item => item.id === id);
    }

    create(data) {
        const newItem = {
            id: this.generateId(),
            ...data,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        this.items.push(newItem);
        this.save();
        return newItem;
    }

    update(id, data) {
        const index = this.items.findIndex(item => item.id === id);
        if (index === -1) {
            return null;
        }

        this.items[index] = {
            ...this.items[index],
            ...data,
            id: this.items[index].id, // Preserve ID
            createdAt: this.items[index].createdAt, // Preserve creation date
            updatedAt: new Date().toISOString()
        };

        this.save();
        return this.items[index];
    }

    delete(id) {
        const index = this.items.findIndex(item => item.id === id);
        if (index === -1) {
            return false;
        }

        this.items.splice(index, 1);
        this.save();
        return true;
    }

    save() {
        Storage.set(this.storageKey, this.items);
    }

    generateId() {
        return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }
}

// Expenses Model
export class ExpensesModel extends Model {
    constructor() {
        super('expenses');
    }

    findByCategory(category) {
        return this.items.filter(item => item.category === category);
    }

    findByDateRange(startDate, endDate) {
        return this.items.filter(item => {
            const date = new Date(item.date);
            return date >= new Date(startDate) && date <= new Date(endDate);
        });
    }

    getTotalByCategory() {
        const totals = {};
        this.items.forEach(item => {
            totals[item.category] = (totals[item.category] || 0) + parseFloat(item.amount);
        });
        return totals;
    }

    getMonthlyTotal(year, month) {
        return this.items
            .filter(item => {
                const date = new Date(item.date);
                return date.getFullYear() === year && date.getMonth() === month;
            })
            .reduce((sum, item) => sum + parseFloat(item.amount), 0);
    }
}

// // Payments Model
// export class PaymentsModel extends Model {
//     constructor() {
//         super('payments');
//     }

//     findByStatus(status) {
//         return this.items.filter(item => item.status === status);
//     }

//     findByAccount(accountId) {
//         return this.items.filter(item => item.accountId === accountId);
//     }

//     getPendingTotal() {
//         return this.items
//             .filter(item => item.status === 'pending')
//             .reduce((sum, item) => sum + parseFloat(item.amount), 0);
//     }

//     getCompletedTotal() {
//         return this.items
//             .filter(item => item.status === 'completed')
//             .reduce((sum, item) => sum + parseFloat(item.amount), 0);
//     }ORIGINAL
// }

export class PaymentsModel extends Model {
    constructor() {
        super('payments');
    }

    findByCategory(category) {
        return this.items.filter(item => item.category === category);
    }

    findByDateRange(startDate, endDate) {
        return this.items.filter(item => {
            const date = new Date(item.date);
            return date >= new Date(startDate) && date <= new Date(endDate);
        });
    }

    getTotalByCategory() {
        const totals = {};
        this.items.forEach(item => {
            totals[item.category] = (totals[item.category] || 0) + parseFloat(item.amount);
        });
        return totals;
    }

    getMonthlyTotal(year, month) {
        return this.items
            .filter(item => {
                const date = new Date(item.date);
                return date.getFullYear() === year && date.getMonth() === month;
            })
            .reduce((sum, item) => sum + parseFloat(item.amount), 0);
    }
}

// Bank Accounts Model
export class BankAccountsModel extends Model {
    constructor() {
        super('bankAccounts');
    }

    findByType(type) {
        return this.items.filter(item => item.type === type);
    }

    getTotalBalance() {
        return this.items.reduce((sum, item) => sum + parseFloat(item.balance), 0);
    }

    updateBalance(id, amount, operation = 'add') {
        const account = this.findById(id);
        if (!account) return null;

        const newBalance = operation === 'add'
            ? parseFloat(account.balance) + parseFloat(amount)
            : parseFloat(account.balance) - parseFloat(amount);

        return this.update(id, { balance: newBalance });
    }
}

// Users Model
export class UsersModel extends Model {
    constructor() {
        super('users');
    }

    findByEmail(email) {
        return this.items.find(item => item.email === email);
    }

    findByRole(role) {
        return this.items.filter(item => item.role === role);
    }

    authenticate(email, password) {
        const user = this.findByEmail(email);
        if (!user) return null;

        // In a real app, password would be hashed
        if (user.password === password) {
            return {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            };
        }

        return null;
    }
}
