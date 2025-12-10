// Seed initial data
import { ExpensesModel, PaymentsModel, BankAccountsModel, UsersModel, Storage } from '../models/Storage.js';

export function seedData() {
    // Check if data already exists
    if (Storage.get('dataSeeded')) {
        return;
    }

    // Seed Users
    const usersModel = new UsersModel();
    const users = [
        {
            name: 'Admin User',
            email: 'admin@example.com',
            password: 'admin123',
            role: 'Admin',
            department: 'IT',
            status: 'active'
        },
        {
            name: 'John Manager',
            email: 'john@example.com',
            password: 'john123',
            role: 'Manager',
            department: 'Finance',
            status: 'active'
        },
        {
            name: 'Sarah Accountant',
            email: 'sarah@example.com',
            password: 'sarah123',
            role: 'Accountant',
            department: 'Finance',
            status: 'active'
        },
        {
            name: 'Mike Employee',
            email: 'mike@example.com',
            password: 'mike123',
            role: 'Employee',
            department: 'Sales',
            status: 'active'
        }
    ];

    users.forEach(user => usersModel.create(user));

    // Seed Bank Accounts
    const accountsModel = new BankAccountsModel();
    const accounts = [
        {
            name: 'Business Checking',
            accountNumber: '****1234',
            bankName: 'Chase Bank',
            type: 'Checking',
            balance: 125000.00,
            currency: 'USD',
            status: 'active',
            notes: 'Primary business account'
        },
        {
            name: 'Business Savings',
            accountNumber: '****5678',
            bankName: 'Bank of America',
            type: 'Savings',
            balance: 250000.00,
            currency: 'USD',
            status: 'active',
            notes: 'Emergency fund'
        },
        {
            name: 'Corporate Credit',
            accountNumber: '****9012',
            bankName: 'American Express',
            type: 'Credit',
            balance: 50000.00,
            currency: 'USD',
            status: 'active',
            notes: 'Corporate credit card'
        }
    ];

    const createdAccounts = [];
    accounts.forEach(account => {
        createdAccounts.push(accountsModel.create(account));
    });

    // Seed Expenses
    const expensesModel = new ExpensesModel();
    const expenses = [
        {
            date: '2024-12-01',
            description: 'Office supplies and stationery',
            category: 'Office Supplies',
            amount: 450.00,
            status: 'approved',
            notes: 'Monthly office supplies order'
        },
        {
            date: '2024-12-03',
            description: 'Business trip to New York',
            category: 'Travel',
            amount: 2350.00,
            status: 'approved',
            notes: 'Conference attendance'
        },
        {
            date: '2024-12-05',
            description: 'Software licenses renewal',
            category: 'Software',
            amount: 1200.00,
            status: 'approved',
            notes: 'Adobe Creative Cloud team plan'
        },
        {
            date: '2024-12-06',
            description: 'New laptops for development team',
            category: 'Equipment',
            amount: 8500.00,
            status: 'pending',
            notes: 'MacBook Pro 16" x3'
        },
        {
            date: '2024-12-07',
            description: 'Monthly internet and phone bills',
            category: 'Utilities',
            amount: 680.00,
            status: 'approved',
            notes: 'December utilities'
        },
        {
            date: '2024-11-28',
            description: 'Google Ads campaign',
            category: 'Marketing',
            amount: 3500.00,
            status: 'approved',
            notes: 'Q4 marketing campaign'
        },
        {
            date: '2024-11-25',
            description: 'Client dinner meeting',
            category: 'Other',
            amount: 420.00,
            status: 'approved',
            notes: 'Dinner with potential client'
        },
        {
            date: '2024-11-20',
            description: 'Printer and scanner',
            category: 'Equipment',
            amount: 1100.00,
            status: 'approved',
            notes: 'Office equipment upgrade'
        }
    ];

    expenses.forEach(expense => expensesModel.create(expense));

    // Seed Payments
    const paymentsModel = new PaymentsModel();
    const payments = [
        {
            date: '2024-12-01',
            recipient: 'ABC Suppliers Inc.',
            amount: 5600.00,
            method: 'Bank Transfer',
            accountId: createdAccounts[0].id,
            status: 'completed',
            reference: 'TXN-2024-001',
            notes: 'Payment for office equipment'
        },
        {
            date: '2024-12-03',
            recipient: 'Tech Solutions Ltd.',
            amount: 12000.00,
            method: 'Bank Transfer',
            accountId: createdAccounts[0].id,
            status: 'completed',
            reference: 'TXN-2024-002',
            notes: 'Software development services'
        },
        {
            date: '2024-12-05',
            recipient: 'Marketing Agency Pro',
            amount: 8500.00,
            method: 'Credit Card',
            accountId: createdAccounts[2].id,
            status: 'completed',
            reference: 'TXN-2024-003',
            notes: 'Marketing campaign Q4'
        },
        {
            date: '2024-12-06',
            recipient: 'Office Lease Management',
            amount: 15000.00,
            method: 'Bank Transfer',
            accountId: createdAccounts[0].id,
            status: 'pending',
            reference: 'TXN-2024-004',
            notes: 'December rent payment'
        },
        {
            date: '2024-12-07',
            recipient: 'Cloud Services Provider',
            amount: 3200.00,
            method: 'Credit Card',
            accountId: createdAccounts[2].id,
            status: 'pending',
            reference: 'TXN-2024-005',
            notes: 'Monthly cloud hosting'
        },
        {
            date: '2024-11-28',
            recipient: 'Legal Services LLC',
            amount: 4500.00,
            method: 'Bank Transfer',
            accountId: createdAccounts[0].id,
            status: 'completed',
            reference: 'TXN-2024-006',
            notes: 'Legal consultation fees'
        },
        {
            date: '2024-11-25',
            recipient: 'Employee Salaries',
            amount: 95000.00,
            method: 'Bank Transfer',
            accountId: createdAccounts[0].id,
            status: 'completed',
            reference: 'TXN-2024-007',
            notes: 'November payroll'
        }
    ];

    payments.forEach(payment => paymentsModel.create(payment));

    // Mark as seeded
    Storage.set('dataSeeded', true);
    
    console.log('Initial data seeded successfully!');
}
