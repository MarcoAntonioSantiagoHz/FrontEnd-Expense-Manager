
// Expenses View
import { Table } from '../components/Table.js';
import { Modal } from '../components/Modal.js';
import { Form } from '../components/Form.js';
import { Toast } from '../components/Toast.js';
import { ExpensesService } from '../services/ExpenseService.js';
import { PaymentService } from '../services/PaymentService.js';
import { CATEGORY_CHOICES } from '../utils/CategoryChoice.js';
import { STATUS_RENDER_CHOICES } from '../utils/RenderStatus.js';
import { BankAccountsService } from '../services/BankAccountsService.js';

function formatCurrency(amount) {
    return `$${parseFloat(amount || 0).toFixed(2)}`;
}

function formatDate(dateStr) {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    if (isNaN(date)) return '';
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
}

function getStatusBadgeClass(status) {
    switch (status) {
        case 'pending': return 'badge-warning';
        case 'approved': return 'badge-success';
        case 'cancelled': return 'badge-danger';
        default: return 'badge-secondary';
    }
}

export class ExpensesView {
    constructor(router, layout) {
        this.router = router;
        this.layout = layout;
        this.service = ExpensesService;
        this.tableContainer = null;
        this.expenses = [];
        this.currentFilter = 'all';
    }

    async render() {
        this.layout.setPageTitle('Sección Gastos');
        this.layout.setActiveNavItem('/expenses');

        const container = document.createElement('div');

        // Page header
        const header = document.createElement('div');
        header.className = 'page-header';
        header.innerHTML = `
            <div>
                <h2 style="font-size: var(--font-size-2xl); font-weight: 700; margin-bottom: 0.5rem;">Gastos Totales</h2>
                <p style="color: var(--color-gray-600);">Gestión Y Seguimiento De Gastos</p>
            </div>
            <button class="btn btn-primary" id="add-expense-btn">
                <span>+</span>
                <span>Agregar Gasto</span>
            </button>
        `;
        container.appendChild(header);

        // Load expenses from API
        await this.loadExpenses();

        // Stats summary
        const stats = this.renderStats();
        container.appendChild(stats);

        // Table card
        const card = document.createElement('div');
        card.className = 'card';

        const cardHeader = document.createElement('div');
        cardHeader.className = 'card-header';
        cardHeader.innerHTML = `<h3 class="card-title">Lista De Gastos Totales</h3>`;

        const cardBody = document.createElement('div');
        cardBody.className = 'card-body';
        cardBody.style.padding = '0';
        this.tableContainer = cardBody;

        // Filtro por estatus
        const filterContainer = document.createElement('div');
        filterContainer.style.display = 'flex';
        filterContainer.style.justifyContent = 'flex-end';
        filterContainer.style.marginBottom = '1rem';

        const statusFilter = document.createElement('select');
        statusFilter.id = 'status-filter';
        statusFilter.className = 'form-select';
        statusFilter.innerHTML = `
            <option value="all">Todos</option>
            <option value="pending">Pendientes</option>
            <option value="approved">Aprobados</option>
            <option value="cancelled">Cancelados</option>
        `;
        statusFilter.addEventListener('change', (e) => {
            this.currentFilter = e.target.value;
            this.renderTable(this.currentFilter);
        });

        filterContainer.appendChild(statusFilter);
        cardHeader.appendChild(filterContainer);

        // Render inicial de la tabla con filtro "all"
        this.renderTable('all');

        card.appendChild(cardHeader);
        card.appendChild(cardBody);
        container.appendChild(card);

        // Botón de agregar gasto
        setTimeout(() => {
            document.getElementById('add-expense-btn')?.addEventListener('click', () => this.showAddModal());
        }, 0);

        return container;
    }

    // LOAD EXPENSES
    async loadExpenses() {
        try {
            this.expenses = await this.service.findAll();
        } catch (error) {
            console.error('Error loading expenses:', error);
            Toast.error('Failed to load expenses');
            this.expenses = [];
        }
    }

    renderStats() {
        const totalAmount = this.expenses.reduce((sum, exp) => sum + parseFloat(exp.amount || 0), 0);
        const categories = {};
        this.expenses.forEach(exp => {
            categories[exp.category] = (categories[exp.category] || 0) + 1;
        });

        const statsDiv = document.createElement('div');
        statsDiv.className = 'grid grid-3';
        statsDiv.style.marginBottom = '2rem';

        const stats = [
            { label: 'Suma Total De Gastos', value: formatCurrency(totalAmount), icon: '💰' },
            { label: 'Total De Registros', value: this.expenses.length, icon: '📋' },
            { label: 'Categorías', value: Object.keys(categories).length, icon: '📊' }
        ];

        stats.forEach(stat => {
            const card = document.createElement('div');
            card.className = 'stat-card';
            card.innerHTML = `
                <div class="stat-header">
                    <div class="stat-label">${stat.label}</div>
                    <div class="stat-icon primary">${stat.icon}</div>
                </div>
                <div class="stat-value">${stat.value}</div>
            `;
            statsDiv.appendChild(card);
        });

        return statsDiv;
    }

    // RENDER TABLE
    renderTable(filter = 'all') {
        if (!this.tableContainer) return;

        let filteredExpenses = this.expenses;
        if (filter !== 'all') {
            filteredExpenses = this.expenses.filter(exp => exp.status === filter);
        }

        const tableData = filteredExpenses.sort((a, b) => new Date(b.date) - new Date(a.date));

        const table = new Table({
            columns: [
                { key: 'date', label: 'Fecha', render: (val) => formatDate(val) },
                { key: 'name', label: 'Nombre Del Gasto' },
                { key: 'description', label: 'Descripción' },
                { key: 'amount', label: 'Cantidad', render: (val) => `<strong style="color: var(--color-danger);">${formatCurrency(val)}</strong>` },
                {
                    key: 'status', label: 'Estatus', render: (val, row) => {
                        const statusObj = STATUS_RENDER_CHOICES.find(s => s.value === row.status);
                        return `<span class="badge ${getStatusBadgeClass(row.status)}">${statusObj ? statusObj.label : row.status}</span>`;
                    }
                }
            ],
            data: tableData,
            actions: [
                { label: 'Edit', icon: '✏️', className: 'btn btn-secondary', onClick: (row) => this.showEditModal(row) },
                { label: 'Modificar Estatus', icon: '🔄', className: 'btn btn-warning', onClick: (row) => this.showStatusModal(row) },
                {
                    label: 'Generar Pago',
                    icon: '💰',
                    className: 'btn btn-primary',
                    onClick: (row) => {
                        if (row.status === 'approved' && !row.payment_id) {
                            this.showGeneratePaymentModal(row);
                        }
                    },
                    render: (row) => {
                        // Retornamos la clase deshabilitada si no es aprobado o ya tiene pago
                        return (row.status !== 'approved' || row.payment_id) ? 'btn-disabled' : '';
                    }
                }
            ],
            emptyMessage: 'No existen registros para esta sección'
        });

        // Renderizamos la tabla y concatenamos la clase de render en los botones
        const tableNode = table.render();
        this.tableContainer.innerHTML = '';
        this.tableContainer.appendChild(tableNode instanceof Node ? tableNode : document.createElement('div').appendChild(tableNode));
    }



    // MODAL GENERAR PAGO (solo campos necesarios)

    async showGeneratePaymentModal(expense) {
        let modal;

        const form = new Form({
            fields: [
                {
                    name: 'name',
                    label: 'Nombre del Pago',
                    type: 'text',
                    value: expense.name,
                    required: true
                },
                {
                    name: 'amount',
                    label: 'Monto',
                    type: 'number',
                    value: expense.amount,
                    required: true
                },
                {
                    name: 'method',
                    label: 'Método',
                    type: 'select',
                    required: true,
                    options: [
                        { value: 'transferencia', label: 'Transferencia' },
                        { value: 'efectivo', label: 'Efectivo' },
                        { value: 'tarjeta', label: 'Tarjeta' }
                    ]
                }
            ],
            submitText: 'Registrar Pago',
            onSubmit: async (data) => {
                try {
                    // Crear pago en la API con payment_date automático
                    const paymentCreated = await PaymentService.create({
                        ...data,
                        expense: expense.id,
                        account: expense.account, // usar la cuenta del gasto
                        status: 'pending',
                        payment_date: new Date().toISOString()
                    });

                    // Actualizar gasto con el id del pago creado
                    await ExpensesService.update(expense.id, { ...expense, payment_id: paymentCreated.id });

                    Toast.success('Pago generado correctamente');
                    modal.close();

                    // Recargar lista de gastos
                    this.expenses = await this.service.findAll();
                    this.renderTable(this.currentFilter || 'all');
                } catch (error) {
                    console.error('Error generating payment:', error);
                    Toast.error('No se pudo generar el pago');
                }
            }
        });

        modal = new Modal({ title: 'Generar Pago', content: form.render() });
        modal.open();
    }


    // MODAL AGREGAR GASTO
    async showAddModal() {
        const accounts = await BankAccountsService.findAll();
        const availableAccounts = accounts.filter(acc => acc.is_active);

        const form = new Form({
            fields: [
                { name: 'name', label: 'Nombre Del Gasto', type: 'text', placeholder: 'Enter bank name', required: true },
                { name: 'date', type: 'hidden', value: new Date().toISOString().split('T')[0] },
                { name: 'description', label: 'Descripción', type: 'text', placeholder: 'Agrega Una Breve Descripción', required: true },
                {
                    name: 'account', label: 'Cuenta Bancaria', type: 'select', required: true,
                    options: availableAccounts.map(acc => ({ value: acc.id, label: `${acc.bank_name} - ${acc.account_holder}` }))
                },
                { name: 'category', label: 'Categoría', type: 'select', required: true, options: CATEGORY_CHOICES },
                { name: 'amount', label: 'Cantidad', type: 'number', placeholder: '0.00', required: true }
            ],
            submitText: 'Crear Gasto',
            onSubmit: async (data) => {
                await this.handleAdd(data);
                modal.close();
            }
        });

        const modal = new Modal({ title: 'Agregar Nuevo Gasto', content: form.render() });
        modal.open();
    }

    // MODAL EDITAR GASTO
    async showEditModal(expense) {
        const accounts = await BankAccountsService.findAll();
        const availableAccounts = accounts.filter(acc => acc.is_active);

        const form = new Form({
            fields: [
                { name: 'name', label: 'Nombre Del Gasto', type: 'text', required: true },
                { name: 'date', type: 'hidden', value: expense.date ? new Date(expense.date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0] },
                { name: 'description', label: 'Descripción', type: 'text', required: true },
                {
                    name: 'account', label: 'Cuenta Bancaria', type: 'select', required: true,
                    options: availableAccounts.map(acc => ({ value: acc.id, label: `${acc.bank_name} - ${acc.account_holder}` }))
                },
                { name: 'category', label: 'Categoría', type: 'select', required: true, options: CATEGORY_CHOICES },
                { name: 'amount', label: 'Cantidad', type: 'number', required: true }
            ],
            initialData: expense,
            submitText: 'Actualizar Gasto',
            onSubmit: async (data) => {
                data.status = expense.status || 'pending';
                data.amount = parseFloat(data.amount);
                data.account = Number(data.account);

                try {
                    await ExpensesService.update(expense.id, data);
                    this.expenses = await this.service.findAll();
                    Toast.success('Gasto actualizado correctamente');
                    modal.close();
                    this.renderTable(this.currentFilter || 'all');
                } catch (error) {
                    console.error('Error updating expense:', error);
                    Toast.error('No se pudo actualizar el gasto');
                }
            }
        });

        const modal = new Modal({ title: 'Editar Gasto', content: form.render() });
        modal.open();
    }

    async handleAdd(data) {
        try {
            data.type = 'expense';
            data.status = 'pending';
            data.amount = parseFloat(data.amount);
            data.account = Number(data.account);
            data.date = new Date().toISOString();

            const response = await ExpensesService.create(data);
            const createdExpense = response.data;

            this.expenses.push({ ...createdExpense, amount: parseFloat(createdExpense.amount), date: createdExpense.date });
            Toast.success('Gasto creado correctamente');
            this.renderTable();
        } catch (error) {
            console.error('Error adding expense:', error);
            Toast.error('No se pudo crear el gasto');
        }
    }

    // MODAL CAMBIAR ESTATUS
    showStatusModal(expense) {
        const modal = new Modal({
            title: 'Modificar Estatus del Gasto',
            content: `
                <p>¿Qué acción deseas realizar para "${expense.description}"?</p>
                <div style="display:flex; gap:1rem; margin-top:1rem;">
                    <button id="approve-btn" class="btn btn-success">Aprobar Gasto</button>
                    <button id="cancel-btn" class="btn btn-danger">Cancelar Gasto</button>
                </div>
            `
        });

        modal.open();

        setTimeout(() => {
            document.getElementById('approve-btn')?.addEventListener('click', async () => {
                modal.close();
                await this.updateExpenseStatus(expense, 'approved');
                this.renderTable('all');
            });
            document.getElementById('cancel-btn')?.addEventListener('click', async () => {
                modal.close();
                await this.updateExpenseStatus(expense, 'cancelled');
            });
        }, 0);
    }

    async updateExpenseStatus(expense, status) {
        try {
            await ExpensesService.updateStatus(expense.id, status);
            this.expenses = await this.service.findAll();
            Toast.success(`Gasto ${status === 'approved' ? 'aprobado' : 'cancelado'} correctamente`);
            const currentFilter = document.getElementById('status-filter')?.value || 'all';
            this.renderTable(currentFilter);
        } catch (error) {
            console.error('Error updating expense status:', error);
            Toast.error('No se pudo modificar el estatus del gasto');
        }

    }


}



const style = document.createElement('style');
style.textContent = `
.btn-disabled {
    opacity: 0.5;
    pointer-events: none;
    cursor: default;
}`;
document.head.appendChild(style);




