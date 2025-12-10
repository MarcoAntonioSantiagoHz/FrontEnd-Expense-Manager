// Users View
import { UsersModel } from '../models/Storage.js';
import { Table } from '../components/Table.js';
import { Modal } from '../components/Modal.js';
import { Form } from '../components/Form.js';
import { Toast } from '../components/Toast.js';
import { formatDate, validateEmail, getStatusBadgeClass } from '../utils/helpers.js';

export class UsersView {
    constructor(router, layout) {
        this.router = router;
        this.layout = layout;
        this.model = new UsersModel();
        this.tableContainer = null;
    }

    render() {
        this.layout.setPageTitle('Users');
        this.layout.setActiveNavItem('/users');

        const container = document.createElement('div');

        // Page header
        const header = document.createElement('div');
        header.className = 'page-header';
        header.innerHTML = `
            <div>
                <h2 style="font-size: var(--font-size-2xl); font-weight: 700; margin-bottom: 0.5rem;">Users</h2>
                <p style="color: var(--color-gray-600);">Manage system users and permissions</p>
            </div>
            <button class="btn btn-primary" id="add-user-btn">
                <span>+</span>
                <span>Add User</span>
            </button>
        `;
        container.appendChild(header);

        // Stats summary
        const stats = this.renderStats();
        container.appendChild(stats);

        // Table card
        const card = document.createElement('div');
        card.className = 'card';

        const cardHeader = document.createElement('div');
        cardHeader.className = 'card-header';
        cardHeader.innerHTML = `<h3 class="card-title">All Users</h3>`;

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
            document.getElementById('add-user-btn').addEventListener('click', () => {
                this.showAddModal();
            });
        }, 0);

        return container;
    }

    renderStats() {
        const users = this.model.findAll();
        const activeUsers = users.filter(u => u.status === 'active').length;
        const adminUsers = users.filter(u => u.role === 'Admin').length;

        const statsDiv = document.createElement('div');
        statsDiv.className = 'grid grid-3';
        statsDiv.style.marginBottom = '2rem';

        const stats = [
            { label: 'Total Users', value: users.length, icon: '👥', iconClass: 'primary' },
            { label: 'Active Users', value: activeUsers, icon: '✓', iconClass: 'success' },
            { label: 'Administrators', value: adminUsers, icon: '👑', iconClass: 'warning' }
        ];

        stats.forEach(stat => {
            const card = document.createElement('div');
            card.className = 'stat-card';
            card.innerHTML = `
                <div class="stat-header">
                    <div class="stat-label">${stat.label}</div>
                    <div class="stat-icon ${stat.iconClass}">${stat.icon}</div>
                </div>
                <div class="stat-value">${stat.value}</div>
            `;
            statsDiv.appendChild(card);
        });

        return statsDiv;
    }

    renderTable() {
        const users = this.model.findAll();

        const table = new Table({
            columns: [
                { key: 'name', label: 'Name' },
                { key: 'email', label: 'Email' },
                { key: 'role', label: 'Role', render: (val) => {
                    const badgeClass = val === 'Admin' ? 'badge-warning' : 'badge-primary';
                    return `<span class="badge ${badgeClass}">${val}</span>`;
                }},
                { key: 'department', label: 'Department' },
                { key: 'status', label: 'Status', render: (val) => {
                    return `<span class="badge ${getStatusBadgeClass(val)}">${val}</span>`;
                }},
                { key: 'createdAt', label: 'Created', render: (val) => formatDate(val) }
            ],
            data: users,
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
            emptyMessage: 'No users found. Click "Add User" to create one.'
        });

        this.tableContainer.innerHTML = '';
        this.tableContainer.appendChild(table.render());
    }

    showAddModal() {
        const form = new Form({
            fields: [
                {
                    name: 'name',
                    label: 'Full Name',
                    type: 'text',
                    placeholder: 'John Doe',
                    required: true
                },
                {
                    name: 'email',
                    label: 'Email',
                    type: 'email',
                    placeholder: 'john@example.com',
                    required: true,
                    validate: (value) => {
                        if (!validateEmail(value)) {
                            return 'Please enter a valid email';
                        }
                        if (this.model.findByEmail(value)) {
                            return 'Email already exists';
                        }
                        return null;
                    }
                },
                {
                    name: 'password',
                    label: 'Password',
                    type: 'password',
                    placeholder: 'Enter password',
                    required: true,
                    validate: (value) => {
                        if (value.length < 6) {
                            return 'Password must be at least 6 characters';
                        }
                        return null;
                    }
                },
                {
                    name: 'role',
                    label: 'Role',
                    type: 'select',
                    required: true,
                    options: [
                        { value: 'Admin', label: 'Admin' },
                        { value: 'Manager', label: 'Manager' },
                        { value: 'Employee', label: 'Employee' },
                        { value: 'Accountant', label: 'Accountant' }
                    ]
                },
                {
                    name: 'department',
                    label: 'Department',
                    type: 'select',
                    required: true,
                    options: [
                        { value: 'Finance', label: 'Finance' },
                        { value: 'HR', label: 'HR' },
                        { value: 'IT', label: 'IT' },
                        { value: 'Operations', label: 'Operations' },
                        { value: 'Sales', label: 'Sales' },
                        { value: 'Marketing', label: 'Marketing' }
                    ]
                },
                {
                    name: 'status',
                    label: 'Status',
                    type: 'select',
                    required: true,
                    options: [
                        { value: 'active', label: 'Active' },
                        { value: 'inactive', label: 'Inactive' }
                    ]
                }
            ],
            submitText: 'Add User',
            onSubmit: (data) => {
                this.handleAdd(data);
                modal.close();
            },
            onCancel: () => modal.close()
        });

        const modal = new Modal({
            title: 'Add New User',
            content: form.render()
        });

        modal.open();
    }

    showEditModal(user) {
        const form = new Form({
            fields: [
                {
                    name: 'name',
                    label: 'Full Name',
                    type: 'text',
                    required: true
                },
                {
                    name: 'email',
                    label: 'Email',
                    type: 'email',
                    required: true,
                    validate: (value) => {
                        if (!validateEmail(value)) {
                            return 'Please enter a valid email';
                        }
                        const existing = this.model.findByEmail(value);
                        if (existing && existing.id !== user.id) {
                            return 'Email already exists';
                        }
                        return null;
                    }
                },
                {
                    name: 'role',
                    label: 'Role',
                    type: 'select',
                    required: true,
                    options: [
                        { value: 'Admin', label: 'Admin' },
                        { value: 'Manager', label: 'Manager' },
                        { value: 'Employee', label: 'Employee' },
                        { value: 'Accountant', label: 'Accountant' }
                    ]
                },
                {
                    name: 'department',
                    label: 'Department',
                    type: 'select',
                    required: true,
                    options: [
                        { value: 'Finance', label: 'Finance' },
                        { value: 'HR', label: 'HR' },
                        { value: 'IT', label: 'IT' },
                        { value: 'Operations', label: 'Operations' },
                        { value: 'Sales', label: 'Sales' },
                        { value: 'Marketing', label: 'Marketing' }
                    ]
                },
                {
                    name: 'status',
                    label: 'Status',
                    type: 'select',
                    required: true,
                    options: [
                        { value: 'active', label: 'Active' },
                        { value: 'inactive', label: 'Inactive' }
                    ]
                }
            ],
            initialData: user,
            submitText: 'Update User',
            onSubmit: (data) => {
                // Preserve password if not changing it
                data.password = user.password;
                this.handleEdit(user.id, data);
                modal.close();
            },
            onCancel: () => modal.close()
        });

        const modal = new Modal({
            title: 'Edit User',
            content: form.render()
        });

        modal.open();
    }

    handleAdd(data) {
        this.model.create(data);
        Toast.success('User added successfully');
        this.renderTable();
        this.render();
    }

    handleEdit(id, data) {
        this.model.update(id, data);
        Toast.success('User updated successfully');
        this.renderTable();
        this.render();
    }

    async handleDelete(user) {
        const confirmed = await Modal.confirm({
            title: 'Delete User',
            message: `Are you sure you want to delete "${user.name}"?`,
            confirmText: 'Delete',
            cancelText: 'Cancel',
            type: 'danger'
        });

        if (confirmed) {
            this.model.delete(user.id);
            Toast.success('User deleted successfully');
            this.renderTable();
            this.render();
        }
    }
}
