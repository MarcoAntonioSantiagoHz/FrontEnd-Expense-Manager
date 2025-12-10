// Bank Accounts View
import { BankAccountsService } from '../services/BankAccountsService.js';
import { Table } from '../components/Table.js';
import { Modal } from '../components/Modal.js';
import { Form } from '../components/Form.js';
import { Toast } from '../components/Toast.js';
import { formatCurrency, getStatusBadgeClass } from '../utils/helpers.js';

export class AccountsView {
    constructor(router, layout) {
        this.router = router;
        this.layout = layout;
        this.service = BankAccountsService;
        this.tableContainer = null;
        this.accounts = [];
    }

    async render() {
        this.layout.setPageTitle('Sección Cuentas Bancarias');
        this.layout.setActiveNavItem('/accounts');

        const container = document.createElement('div');

        // Loading state
        container.innerHTML = '<div style="text-align: center; padding: 2rem;">Loading accounts...</div>';

        // Load accounts from API
        await this.loadAccounts();

        // Clear loading and render content
        container.innerHTML = '';

        // Page header
        const pageHeader = document.createElement('div');
        pageHeader.className = 'page-header';
        pageHeader.innerHTML = `
            <div>
                <h2 style="font-size: var(--font-size-2xl); font-weight: 700; margin-bottom: 0.5rem;">Cuentas Bancarias</h2>
                <p style="color: var(--color-gray-600);">Gestión De Cuentas Bancarias</p>
            </div>
            <button class="btn btn-primary" id="add-account-btn">
                <span>+</span>
                <span>Agregar Cuenta</span>
            </button>
        `;
        container.appendChild(pageHeader);

        // Stats summary
        const stats = await this.renderStats();
        container.appendChild(stats);

        // Table card
        const card = document.createElement('div');
        card.className = 'card';

        const cardHeader = document.createElement('div');
        cardHeader.className = 'card-header';
        cardHeader.innerHTML = `<h3 class="card-title">Todas las cuentas bancarias</h3>`;

        const cardBody = document.createElement('div');
        cardBody.className = 'card-body';
        cardBody.style.padding = '0';

        this.tableContainer = cardBody;
        this.renderTable();

        card.appendChild(cardHeader);
        card.appendChild(cardBody);
        container.appendChild(card);

        // Event listeners
        setTimeout(() => {
            document.getElementById('add-account-btn')?.addEventListener('click', () => {
                this.showAddModal();
            });
        }, 0);

        return container;
    }

    async loadAccounts() {
        try {
            this.accounts = await this.service.findAll();
        } catch (error) {
            console.error('Error loading accounts:', error);
            Toast.error('Error loading accounts');
            this.accounts = [];
        }
    }

    // async renderStats() {
    //     const totalBalance = await this.service.getTotalBalance();
    //     const activeAccounts = this.accounts.filter(acc => acc.is_active).length;

    //     const statsDiv = document.createElement('div');
    //     statsDiv.className = 'grid grid-3';
    //     statsDiv.style.marginBottom = '2rem';

    //     const stats = [
    //         // { label: 'Total Balance', value: formatCurrency(totalBalance), icon: '💰', iconClass: 'success' },
    //         //  { label: 'Total Accounts', value: this.accounts.length, icon: '🏦', iconClass: 'primary' },
    //         // { label: 'Active Accounts', value: activeAccounts, icon: '✓', iconClass: 'success' }
    //         { label: 'Balance Total', value: formatCurrency(totalBalance), icon: '💰', iconClass: 'success' },
    //         { label: 'Cuentas Totales', value: this.accounts.length, icon: '🏦', iconClass: 'primary' },
    //         { label: 'Cuentas Activas', value: activeAccounts, icon: '✓', iconClass: 'success' }
    //     ];

    //     for (const stat of stats) {
    //         const statCard = document.createElement('div');
    //         statCard.className = 'stat-card';
    //         statCard.innerHTML = `
    //             <div class="stat-header">
    //                 <div class="stat-label">${stat.label}</div>
    //                 <div class="stat-icon ${stat.iconClass}">${stat.icon}</div>
    //             </div>
    //             <div class="stat-value">${stat.value}</div>
    //         `;
    //         statsDiv.appendChild(statCard);
    //     }

    //     return statsDiv;
    // }
    async renderStats() {
        // const totalBalance = await this.service.getTotalBalance(); // si quieres usar datos del backend
        const totalBalance = this.calculateTotalBalance(); // suma local de todas las cuentas cargadas
        const activeAccounts = this.accounts.filter(acc => acc.is_active).length;

        const statsDiv = document.createElement('div');
        statsDiv.className = 'grid grid-3';
        statsDiv.style.marginBottom = '2rem';

        const stats = [
            { label: 'Balance Total', value: formatCurrency(totalBalance), icon: '💰', iconClass: 'success' },
            { label: 'Cuentas Totales', value: this.accounts.length, icon: '🏦', iconClass: 'primary' },
            { label: 'Cuentas Activas', value: activeAccounts, icon: '✓', iconClass: 'success' }
        ];
        // AQUI ME QUEDE EN LA MADRUGAFAS
        for (const stat of stats) {
            const statCard = document.createElement('div');
            statCard.className = 'stat-card';
            statCard.innerHTML = `
            <div class="stat-header">
                <div class="stat-label">${stat.label}</div>
                <div class="stat-icon ${stat.iconClass}">${stat.icon}</div>
            </div>
            <div class="stat-value">${stat.value}</div>
        `;
            statsDiv.appendChild(statCard);
        }

        return statsDiv;
    }


    renderTable() {
        if (!this.tableContainer) return;

        const table = new Table({
            columns: [
                // { key: 'bank_name', label: 'Bank Name' },
                // { key: 'account_holder', label: 'Account Holder' },
                // { key: 'account_number', label: 'Account Number' },
                { key: 'bank_name', label: 'Nombre Del Banco' },
                { key: 'account_holder', label: 'Titular de la cuenta' },
                { key: 'account_number', label: 'Numero De Cuenta' },
                {
                    key: 'current_balance', label: 'Saldo actual', render: (val) => {
                        return `<strong style="color: var(--color-success);">${formatCurrency(val)}</strong>`;
                    }
                },
                {
                    key: 'is_active', label: 'Estatus', render: (val) => {
                        const status = val ? 'active' : 'inactive';
                        return `<span class="badge ${getStatusBadgeClass(status)}">${status}</span>`;
                    }
                }
            ],
            data: this.accounts,
            actions: [
                {
                    label: 'Edit',
                    icon: '✏️',
                    className: 'btn-secondary',
                    onClick: (row) => this.showEditModal(row)
                },
                {
                    label: 'Delete',
                    icon: '🗑️',
                    className: 'btn-danger',
                    onClick: (row) => this.handleDelete(row)
                }
            ],
            emptyMessage: 'No bank accounts found. Click "Add Account" to create one.'
        });

        this.tableContainer.innerHTML = '';
        this.tableContainer.appendChild(table.render());
    }

    showAddModal() {
        const form = new Form({
            fields: [
                {
                    name: 'bank_name',
                    // label: 'Bank Name',
                    label: 'Nombre Del Banco',
                    type: 'text',
                    placeholder: 'Enter bank name',
                    required: true
                },
                {
                    name: 'account_holder',
                    // label: 'Account Holder',
                    label: 'Titular De La Cuenta',
                    type: 'text',
                    placeholder: 'Enter account holder name',
                    required: true
                },
                {
                    name: 'account_number',
                    // label: 'Account Number',
                    label: 'Numero De Cuenta',
                    type: 'text',
                    placeholder: 'Enter account number',
                    required: true
                },
                {
                    name: 'current_balance',
                    // label: 'Current Balance',
                    label: 'Agregar Saldo',
                    type: 'number',
                    placeholder: '0.00',
                    required: true,
                    validate: (val) => {
                        if (Number.isNaN(Number(val))) return 'Balance must be a number';
                        return null;
                    }
                },
                {
                    name: 'is_active',
                    // label: 'Status',
                    label: 'Estatus',
                    type: 'select',
                    required: true,
                    options: [
                        // { value: 'true', label: 'Active' },
                        // { value: 'false', label: 'Inactive' }
                        { value: 'true', label: 'Activo' },
                        { value: 'false', label: 'Inactivo' }
                    ]
                }
            ],
            // submitText: 'Add Account',
            submitText: 'Crear Cuenta',
            onSubmit: async (data) => {
                await this.handleAdd(data);
                modal.close();
            },
            onCancel: () => modal.close()
        });

        const modal = new Modal({
            // title: 'Add New Bank Account',
            title: 'Añadir Cuenta',
            content: form.render()
        });

        modal.open();
    }

    showEditModal(account) {
        const form = new Form({
            fields: [
                {
                    name: 'bank_name',
                    // label: 'Bank Name',
                    label: 'Nombre Del Banco',
                    type: 'text',
                    required: true
                },
                {
                    name: 'account_holder',
                    // label: 'Account Holder',
                    label: 'Titular De La Cuenta',
                    type: 'text',
                    required: true
                },
                {
                    name: 'account_number',
                    // label: 'Account Number',
                    label: 'Numero De Cuenta',
                    type: 'text',
                    required: true
                },
                {
                    name: 'current_balance',
                    // label: 'Current Balance',
                    label: 'Editar Saldo',
                    type: 'number',
                    required: true
                },
                {
                    name: 'is_active',
                    // label: 'Status',
                    label: 'Estatus',
                    type: 'select',
                    required: true,
                    options: [
                        // { value: 'true', label: 'Active' },
                        // { value: 'false', label: 'Inactive' }
                        { value: 'true', label: 'Activo' },
                        { value: 'false', label: 'Inactivo' }
                    ]
                }
            ],
            initialData: {
                ...account,
                is_active: account.is_active ? 'true' : 'false'
            },
            // submitText: 'Update Account',
            submitText: 'Actualizar Cuenta',
            onSubmit: async (data) => {
                await this.handleEdit(account.id, data);
                modal.close();
            },
            onCancel: () => modal.close()
        });

        const modal = new Modal({
            // title: 'Edit Bank Account',
            title: 'Editar Cuenta Bancaria',
            content: form.render()
        });

        modal.open();
    }

    async handleAdd(data) {
        try {
            // Convert is_active to boolean
            data.is_active = data.is_active === 'true';
            data.current_balance = Number.parseFloat(data.current_balance);

            await this.service.create(data);
            // Toast.success('Bank account added successfully');
            Toast.success('Cuenta Bancaria Agregado Correctamente');
            await this.loadAccounts();
            this.renderTable();
        } catch (error) {
            console.error('Error adding account:', error);
            Toast.error('Failed to add account');
        }
    }

    async handleEdit(id, data) {
        try {
            // Convert is_active to boolean
            data.is_active = data.is_active === 'true';
            data.current_balance = Number.parseFloat(data.current_balance);

            await this.service.update(id, data);
            // Toast.success('Bank account updated successfully');
            Toast.success('Cuenta bancaria actualizada correctamente');
            await this.loadAccounts();
            this.renderTable();
        } catch (error) {
            // console.error('Error updating account:', error);
            // Toast.error('Failed to update account');
            console.error('Error Al Actualizar Los Campos', error);
            Toast.error('Error Al Actualizar Los Campos');
        }
    }


    // async handleDelete(account) {
    //     const confirmed = await Modal.confirm({
    //         title: 'Delete Bank Account',
    //         message: `Are you sure you want to delete "${account.bank_name}"?`,
    //         // confirmText: 'Delete',
    //         // cancelText: 'Cancel',
    //         type: 'danger',


    //     });

    //     console.log(account);
    //     console.log("valor de", confirmed);

    //     if (confirmed) {
    //         try {
    //             console.log(account);
    //             await this.service.delete(account.id);
    //             Toast.success('Bank account deleted successfully');
    //             await this.loadAccounts();
    //             this.renderTable();
    //         } catch (error) {
    //             console.error('Error deleting account:', error);
    //             Toast.error('Failed to delete account');
    //         }
    //     }
    // }ORIGINAL


    /*VERSION2
    async handleDelete(account) {
        try {
            // Mostramos el modal de confirmación
            await Modal.confirm({
                title: 'Delete Bank Account',
                message: `Are you sure you want to delete "${account.bank_name}"?`,
                type: 'danger',
            });

            // Si el usuario confirma, el modal resuelve y seguimos con la eliminación
            await this.service.delete(account.id);
            Toast.success('Bank account deleted successfully');

            await this.loadAccounts();
            this.renderTable();

        } catch (error) {
            // Si el usuario cancela, el modal lanza un error o simplemente no resuelve
            // Aquí podemos manejarlo o ignorarlo
            console.log('User cancelled delete or error:', error);
        }
    }
}
    */


    async handleDelete(account) {
        const confirmed = await Modal.confirm({
            // title: 'Delete Bank Account',
            // message: `Are you sure you want to delete "${account.bank_name}"?`,
            title: 'ELIMINAR CUENTA BANCARIA',
            message: `Estas seguro eliminar la cuenta"${account.bank_name}"?`,
            // confirmText: 'Delete',
            // cancelText: 'Cancel',
            type: 'danger',


        });

        console.log(account);
        console.log("valor de", confirmed);

        if (confirmed) {
            try {
                console.log(account);
                await this.service.delete(account.id);
                // Toast.success('Bank account deleted successfully');
                Toast.success('Cuenta Bancaria Eliminado Correctamente');
                await this.loadAccounts();
                this.renderTable();
            } catch (error) {
                // console.error('Error deleting account:', error);
                // Toast.error('Failed to delete account');
                console.error('Error al eliminar la cuenta:', error);
                Toast.error('Error al eliminar la cuenta');
            }
        }
    }

    calculateTotalBalance() {
        // Sumar todos los current_balance de las cuentas
        return this.accounts.reduce((total, acc) => total + Number(acc.current_balance || 0), 0);
    }

}