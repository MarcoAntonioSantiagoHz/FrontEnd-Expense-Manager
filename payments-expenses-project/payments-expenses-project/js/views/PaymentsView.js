
// Payments View
import { Table } from "../components/Table.js";
import { Modal } from "../components/Modal.js";
import { Form } from "../components/Form.js";
import { Toast } from "../components/Toast.js";
import { CATEGORY_CHOICES } from "../utils/CategoryChoice.js";
import { STATUS_RENDER_CHOICES } from "../utils/RenderStatus.js";
import { PaymentService } from "../services/PaymentService.js";
import { BankAccountsService } from "../services/BankAccountsService.js";

function formatCurrency(amount) {
    return `$${parseFloat(amount || 0).toFixed(2)}`;
}

function formatDate(dateStr) {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    if (isNaN(date)) return "";
    const d = String(date.getDate()).padStart(2, "0");
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const y = date.getFullYear();
    return `${d}/${m}/${y}`;
}

function getStatusBadgeClass(status) {
    switch (status) {
        case "pending": return "badge-warning";
        case "approved": return "badge-success";
        case "cancelled": return "badge-danger";
        default: return "badge-secondary";
    }
}

export class PaymentsView {
    constructor(router, layout) {
        this.router = router;
        this.layout = layout;
        this.service = PaymentService;
        this.tableContainer = null;
        this.payments = [];
        this.currentFilter = "all";
        this.accounts = []; // <-- declare save accounts banks

    }

    async render() {
        this.layout.setPageTitle("Sección Pagos");
        this.layout.setActiveNavItem("/payments");

        const container = document.createElement("div");

        // HEADER
        const header = document.createElement("div");
        header.className = "page-header";
        header.innerHTML = `
            <div>
                <h2 style="font-size: var(--font-size-2xl); font-weight:700;">
                    Pagos Realizados
                </h2>
                <p style="color:var(--color-gray-600);">Control y gestión de Pagos</p>
            </div>
        `;
        container.appendChild(header);

        // Cargar pagos desde API
        await this.loadPayments();

        // Stats
        container.appendChild(this.renderStats());

        // CARD principal
        const card = document.createElement("div");
        card.className = "card";

        const cardHeader = document.createElement("div");
        cardHeader.className = "card-header";
        cardHeader.innerHTML = `<h3 class="card-title">Historial de Pagos</h3>`;

        // FILTRO
        const filterContainer = document.createElement("div");
        filterContainer.style.display = "flex";
        filterContainer.style.justifyContent = "flex-end";
        filterContainer.style.marginBottom = "1rem";

        const statusFilter = document.createElement("select");
        statusFilter.className = "form-select";
        statusFilter.innerHTML = `
            <option value="all">Todos</option>
            <option value="pending">Pendientes</option>
            <option value="approved">Aprobados</option>
            <option value="cancelled">Cancelados</option>
        `;
        statusFilter.addEventListener("change", (e) => {
            this.currentFilter = e.target.value;
            this.renderTable(this.currentFilter);
        });

        filterContainer.appendChild(statusFilter);
        cardHeader.appendChild(filterContainer);

        const cardBody = document.createElement("div");
        cardBody.className = "card-body";
        cardBody.style.padding = "0";
        this.tableContainer = cardBody;

        this.renderTable("all");

        card.appendChild(cardHeader);
        card.appendChild(cardBody);
        container.appendChild(card);

        return container;
    }

    async loadPayments() {
        try {
            this.payments = await this.service.findAll();
            this.accounts = await BankAccountsService.findAll(); // <-- cargar cuentas
        } catch (err) {
            console.error(err);
            Toast.error("Error al cargar los pagos");
            this.payments = [];
            this.accounts = [];
        }
    }

    renderStats() {
        const totalAmount = this.payments.reduce((sum, p) => sum + parseFloat(p.amount || 0), 0);
        const stats = [
            { label: "Total Pagado", value: formatCurrency(totalAmount), icon: "💵" },
            { label: "Registros", value: this.payments.length, icon: "📄" },
            { label: "Categorías", value: new Set(this.payments.map(p => p.category)).size, icon: "🏷️" }
        ];

        const statsDiv = document.createElement("div");
        statsDiv.className = "grid grid-3";
        statsDiv.style.marginBottom = "2rem";

        stats.forEach(s => {
            const card = document.createElement("div");
            card.className = "stat-card";
            card.innerHTML = `
                <div class="stat-header">
                    <div class="stat-label">${s.label}</div>
                    <div class="stat-icon primary">${s.icon}</div>
                </div>
                <div class="stat-value">${s.value}</div>
            `;
            statsDiv.appendChild(card);
        });

        return statsDiv;
    }

    renderTable(filter = "all") {
        if (!this.tableContainer) return;

        let filtered = this.payments;
        if (filter !== "all") {
            filtered = this.payments.filter(p => p.status === filter);
        }

        const table = new Table({

            columns: [
                { key: "created_at", label: "Fecha", render: (v) => formatDate(v) },
                { key: "name", label: "Nombre del Pago" },
                { key: "method", label: "Método De Pago", render: (v) => v ? v.charAt(0).toUpperCase() + v.slice(1) : "-" },

                { key: "amount", label: "Monto", render: (v) => `<strong style="color:var(--color-success);">${formatCurrency(v)}</strong>` },
                {
                    key: "account", label: "Cuenta", render: (val) => {
                        const acc = this.accounts.find(a => a.id === val);
                        return acc ? `${acc.bank_name} - ${acc.account_holder}` : "-";
                    }
                },
                {
                    key: "status", label: "Estatus", render: (v, row) => {
                        const s = STATUS_RENDER_CHOICES.find(x => x.value === row.status);
                        return `<span class="badge ${getStatusBadgeClass(row.status)}">${s ? s.label : row.status}</span>`;
                    }
                }
            ],

            data: filtered.sort((a, b) => new Date(b.payment_date || b.created_at) - new Date(a.payment_date || a.created_at)),
            actions: [
                { label: "Editar", icon: "✏️", className: "btn-secondary", onClick: (row) => this.showEditModal(row) },
                { label: "Cambiar Estatus", icon: "🔄", className: "btn-warning", onClick: (row) => this.showStatusModal(row) }
            ],
            emptyMessage: "No existen registros en Pagos"
        });

        const node = table.render();
        this.tableContainer.innerHTML = "";
        this.tableContainer.appendChild(node);
    }
    // =======================
    // MODAL: EDITAR PAGO
    // =======================


    async showEditModal(payment) {
        let modal; // <-- declarar modal primero

        const form = new Form({
            fields: [
                { name: "name", label: "Nombre del Pago", type: "text", required: true },
                { name: "description", label: "Descripción", type: "text", required: true },
                { name: "amount", label: "Monto", type: "number", required: true }
            ],
            initialData: payment,
            submitText: "Actualizar Pago",
            onSubmit: async (data) => {
                try {
                    data.amount = parseFloat(data.amount);
                    await this.service.update(payment.id, { ...payment, ...data });
                    Toast.success("Pago actualizado");
                    await this.loadPayments();
                    this.renderTable(this.currentFilter || "all");
                    modal.close();
                } catch (err) {
                    console.error(err);
                    Toast.error("No se pudo actualizar el pago");
                }
            }
        });

        modal = new Modal({ title: "Editar Pago", content: form.render() });
        modal.open();
    }

    // =======================
    // MODAL: CAMBIAR ESTATUS
    // // =======================

    async showEditModal(payment) {
        let modal; // declarar modal primero

        // Cargar cuentas activas
        const accounts = await BankAccountsService.findAll();
        const availableAccounts = accounts.filter(acc => acc.is_active);

        const form = new Form({
            fields: [
                {
                    name: "name",
                    label: "Nombre del Pago",
                    type: "text",
                    required: true
                },
                {
                    name: "amount",
                    label: "Monto",
                    type: "number",
                    required: true
                },

                {
                    name: "method",
                    label: "Método de Pago",
                    type: "select",
                    required: true,
                    options: [
                        { value: "transferencia", label: "Transferencia" },
                        { value: "efectivo", label: "Efectivo" },
                        { value: "tarjeta", label: "Tarjeta" }
                    ]
                },

            ],
            initialData: payment,
            submitText: "Actualizar Pago",
            onSubmit: async (data) => {
                try {
                    data.amount = parseFloat(data.amount);

                    // No modificamos payment_date
                    delete data.payment_date;

                    await this.service.update(payment.id, { ...payment, ...data });

                    Toast.success("Pago actualizado");
                    await this.loadPayments();
                    this.renderTable(this.currentFilter || "all");
                    modal.close();
                } catch (err) {
                    console.error(err);
                    Toast.error("No se pudo actualizar el pago");
                }
            }
        });

        modal = new Modal({ title: "Editar Pago", content: form.render() });
        modal.open();

    }
    async showStatusModal(payment) {
        let modal;

        const form = new Form({
            fields: [
                {
                    name: "status",
                    label: "Nuevo Estatus",
                    type: "select",
                    required: true,
                    options: [
                        { value: "approved", label: "Aprobado" },
                        { value: "cancelled", label: "Cancelado" }
                    ]
                }
            ],
            initialData: { status: payment.status },
            submitText: "Actualizar Estatus",
            onSubmit: async (data) => {
                try {
                    await this.service.updateStatus(payment.id, data.status);
                    Toast.success("Estatus actualizado");
                    await this.loadPayments();
                    this.renderTable(this.currentFilter || "all");
                    modal.close();
                } catch (err) {
                    console.error(err);
                    Toast.error("No se pudo actualizar el estatus");
                }
            }
        });

        modal = new Modal({ title: "Modificar Estatus", content: form.render() });
        modal.open();
    }

}
