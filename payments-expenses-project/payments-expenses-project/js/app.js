// Main Application Entry Point
import { Router } from './router/Router.js';
import { Layout } from './components/Layout.js';
import { AuthService } from './services/AuthService.js';
import { LoginView } from './views/LoginView.js';
import { DashboardView } from './views/DashboardView.js';
import { ExpensesView } from './views/ExpensesView.js';
import { PaymentsView } from './views/PaymentsView.js';
import { AccountsView } from './views/AccountsView.js';
import { UsersView } from './views/UsersView.js';
import { seedData } from './utils/seedData.js';

class App {
    constructor() {
        this.router = new Router();
        this.layout = null;
        this.appContainer = document.getElementById('app');

        // Seed initial data
        seedData();

        this.init();
    }

    init() {
        // Check authentication
        if (!AuthService.isAuthenticated()) {
            this.showLogin();
            return;
        }

        // Setup authenticated app
        this.setupAuthenticatedApp();
    }

    showLogin() {
        const loginView = new LoginView(this.router);
        this.appContainer.innerHTML = '';
        this.appContainer.appendChild(loginView.render());
    }

    setupAuthenticatedApp() {
        // Create layout
        this.layout = new Layout(this.router);
        this.appContainer.innerHTML = '';
        this.appContainer.appendChild(this.layout.render());

        // Register routes
        this.registerRoutes();

        // Set up navigation guard
        this.router.setBeforeEach((to, from) => {
            // Check if still authenticated
            if (!AuthService.isAuthenticated()) {
                window.location.reload();
                return false;
            }
            return true;
        });

        // Initialize router
        this.router.init();
    }

    registerRoutes() {
        const pageContent = document.getElementById('page-content');

        // Dashboard
        // this.router.register('/dashboard', () => {
        //     const view = new DashboardView(this.router, this.layout);
        //     pageContent.innerHTML = '';
        //     pageContent.appendChild(view.render());
        // });
        this.router.register('/dashboard', async () => {
            const view = new DashboardView(this.router, this.layout);
            pageContent.innerHTML = '';
            pageContent.appendChild(await view.render());
        });

        // // Expenses
        // this.router.register('/expenses', () => {
        //     const view = new ExpensesView(this.router, this.layout);
        //     pageContent.innerHTML = '';
        //     pageContent.appendChild(view.render());
        // });
        this.router.register('/expenses', async () => {
            const view = new ExpensesView(this.router, this.layout);
            pageContent.innerHTML = '';
            pageContent.appendChild(await view.render());
        });

        // Payments
        // this.router.register('/payments', () => {
        //     const view = new PaymentsView(this.router, this.layout);
        //     pageContent.innerHTML = '';
        //     pageContent.appendChild(view.render());
        // });
        this.router.register('/payments', async () => {
            const view = new PaymentsView(this.router, this.layout);
            pageContent.innerHTML = '';
            pageContent.appendChild(await view.render());
        });
        // Bank Accounts
        this.router.register('/accounts', async () => {
            const view = new AccountsView(this.router, this.layout);
            pageContent.innerHTML = '';
            pageContent.appendChild(await view.render());
        });

        // Users
        this.router.register('/users', () => {
            const view = new UsersView(this.router, this.layout);
            pageContent.innerHTML = '';
            pageContent.appendChild(view.render());
        });
    }
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new App();
    });
} else {
    new App();
}
