/*
// DashboardView.js
import { formatCurrency, formatDate } from '../utils/helpers.js';
import { ExpensesService } from '../services/ExpenseService.js';
import { PaymentService } from '../services/PaymentService.js';
import { BankAccountsService } from '../services/BankAccountsService.js';
import { Toast } from '../components/Toast.js';
import { statusTextMap } from '../utils/StatusTextMap.js';
export class DashboardView {
    constructor(router, layout) {
        this.router = router;
        this.layout = layout;

        // Datos
        this.expenses = [];
        this.payments = [];
        this.accounts = [];
    }

    async render() {
        this.layout.setPageTitle('Tablero');
        this.layout.setActiveNavItem('/dashboard');

        const container = document.createElement('div');

        // Cargar datos desde la API
        await this.loadData();

        // Tarjetas de estadísticas
        container.appendChild(this.renderStatsCards());

        // Actividad reciente
        container.appendChild(this.renderRecentActivity());

        return container;
    }

    async loadData() {
        try {
            this.expenses = await ExpensesService.findAll();
            this.payments = await PaymentService.findAll();
            this.accounts = await BankAccountsService.findAll();
        } catch (err) {
            console.error(err);
            Toast.error('Error al cargar los datos del tablero');
            this.expenses = [];
            this.payments = [];
            this.accounts = [];
        }
    }

    renderStatsCards() {
        const grid = document.createElement('div');
        grid.className = 'grid grid-4';
        grid.style.marginBottom = '2rem';

        const totalExpenses = this.expenses.reduce((sum, exp) => sum + parseFloat(exp.amount || 0), 0);
        const totalBalance = this.accounts.reduce((sum, acc) => sum + parseFloat(acc.balance || 0), 0);
        const pendingPayments = this.payments.filter(p => p.status === 'pending').length;
        const completedPayments = this.payments.filter(p => p.status === 'completed').length;

        const stats = [
            { label: 'Gastos Totales', value: formatCurrency(totalExpenses), icon: '💰', iconClass: 'danger', change: '-12.5%', changeType: 'negative' },
            { label: 'Balance Total', value: formatCurrency(totalBalance), icon: '🏦', iconClass: 'success', change: '+8.2%', changeType: 'positive' },
            { label: 'Pagos Pendientes', value: pendingPayments, icon: '⏳', iconClass: 'warning', change: `${pendingPayments} pendientes`, changeType: 'neutral' },
            { label: 'Pagos Completados', value: completedPayments, icon: '✓', iconClass: 'primary', change: `${completedPayments} completados`, changeType: 'neutral' }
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
                <div class="stat-change ${stat.changeType}">${stat.change}</div>
            `;
            grid.appendChild(card);
        });

        return grid;
    }

    renderRecentActivity() {
        const section = document.createElement('div');
        section.className = 'grid grid-2';

        // Gastos recientes
        const recentExpensesCard = document.createElement('div');
        recentExpensesCard.className = 'card';
        recentExpensesCard.innerHTML = `
            <div class="card-header">
                <h3 class="card-title">Gastos Recientes</h3>
                <button class="btn btn-sm btn-primary" id="view-all-expenses">Ver Todos</button>
            </div>
        `;
        const expensesBody = document.createElement('div');
        expensesBody.className = 'card-body';
        const recentExpenses = this.expenses.slice(-5).reverse();

        if (recentExpenses.length === 0) {
            expensesBody.innerHTML = `<div class="empty-state"><p class="text-gray">No hay gastos registrados</p></div>`;
        } else {
            recentExpenses.forEach(exp => {
                const item = document.createElement('div');
                item.style.display = 'flex';
                item.style.justifyContent = 'space-between';
                item.style.alignItems = 'center';
                item.style.padding = '0.75rem';
                item.style.backgroundColor = 'var(--color-gray-50)';
                item.style.borderRadius = 'var(--radius-md)';
                item.innerHTML = `
                    <div>
                        <div style="font-weight: 600; margin-bottom: 0.25rem;">${exp.description}</div>
                        <div style="font-size: var(--font-size-sm); color: var(--color-gray-600);">
                            ${exp.category} • ${formatDate(exp.date)}
                        </div>
                    </div>
                    <div style="font-weight: 700; color: var(--color-danger);">
                        ${formatCurrency(exp.amount)}
                    </div>
                `;
                expensesBody.appendChild(item);
            });
        }

        recentExpensesCard.appendChild(expensesBody);

        // Pagos recientes
        const recentPaymentsCard = document.createElement('div');
        recentPaymentsCard.className = 'card';
        recentPaymentsCard.innerHTML = `
            <div class="card-header">
                <h3 class="card-title">Pagos Recientes</h3>
                <button class="btn btn-sm btn-primary" id="view-all-payments">Ver Todos</button>
            </div>
        `;
        const paymentsBody = document.createElement('div');
        paymentsBody.className = 'card-body';
        const recentPayments = this.payments.slice(-5).reverse();

        if (recentPayments.length === 0) {
            paymentsBody.innerHTML = `<div class="empty-state"><p class="text-gray">No hay pagos registrados</p></div>`;
        } else {
            // recentPayments.forEach(p => {
            //     const statusClass = p.status === 'completed' ? 'success' : p.status === 'pending' ? 'warning' : 'danger';
            //     const item = document.createElement('div');
            //     item.style.display = 'flex';
            //     item.style.justifyContent = 'space-between';
            //     item.style.alignItems = 'center';
            //     item.style.padding = '0.75rem';
            //     item.style.backgroundColor = 'var(--color-gray-50)';
            //     item.style.borderRadius = 'var(--radius-md)';
            //     item.innerHTML = `
            //         <div>
            //             <div style="font-weight: 600; margin-bottom: 0.25rem;">${p.name}</div>
            //             <div style="font-size: var(--font-size-sm); color: var(--color-gray-600);">
            //                 ${formatDate(p.date)}
            //             </div>
            //         </div>
            //         <div style="text-align: right;">
            //             <div style="font-weight: 700; color: var(--color-primary); margin-bottom: 0.25rem;">
            //                 ${formatCurrency(p.amount)}
            //             </div>
            //             <span class="badge badge-${statusClass}">${p.status}</span>
            //         </div>
            //     `;
            //     paymentsBody.appendChild(item);
            // });
            recentPayments.forEach(p => {
                const statusClass =
                    p.status === 'completed' || p.status === 'approved' ? 'success' :
                        p.status === 'pending' ? 'warning' :
                            p.status === 'rejected' ? 'danger' :
                                'gray';

                const statusText = statusTextMap[p.status] || p.status; // Traducción al español

                const item = document.createElement('div');
                item.style.display = 'flex';
                item.style.justifyContent = 'space-between';
                item.style.alignItems = 'center';
                item.style.padding = '0.75rem';
                item.style.backgroundColor = 'var(--color-gray-50)';
                item.style.borderRadius = 'var(--radius-md)';
                item.innerHTML = `
        <div>
            <div style="font-weight: 600; margin-bottom: 0.25rem;">${p.name}</div>
            <div style="font-size: var(--font-size-sm); color: var(--color-gray-600);">
                ${formatDate(p.date)}
            </div>
        </div>
        <div style="text-align: right;">
            <div style="font-weight: 700; color: var(--color-primary); margin-bottom: 0.25rem;">
                ${formatCurrency(p.amount)}
            </div>
            <span class="badge badge-${statusClass}">${statusText}</span>
        </div>
    `;
                paymentsBody.appendChild(item);
            });

        }

        recentPaymentsCard.appendChild(paymentsBody);

        // Agregar cards a la sección
        section.appendChild(recentExpensesCard);
        section.appendChild(recentPaymentsCard);

        // Event listeners
        setTimeout(() => {
            const viewExpensesBtn = document.getElementById('view-all-expenses');
            if (viewExpensesBtn) viewExpensesBtn.addEventListener('click', () => this.router.navigate('/expenses'));

            const viewPaymentsBtn = document.getElementById('view-all-payments');
            if (viewPaymentsBtn) viewPaymentsBtn.addEventListener('click', () => this.router.navigate('/payments'));
        }, 0);

        return section;
    }
}BUENO

*/























/*
// DashboardView.js
import { formatCurrency, formatDate } from '../utils/helpers.js';
import { ExpensesService } from '../services/ExpenseService.js';
import { PaymentService } from '../services/PaymentService.js';
import { BankAccountsService } from '../services/BankAccountsService.js';
import { Toast } from '../components/Toast.js';
import { statusTextMap } from '../utils/StatusTextMap.js';

export class DashboardView {
    constructor(router, layout) {
        this.router = router;
        this.layout = layout;
        this.chart = null;

        this.expenses = [];
        this.payments = [];
        this.accounts = [];
    }

    async render() {
        this.layout.setPageTitle('Dashboard - Resumen Financiero');
        this.layout.setActiveNavItem('/dashboard');

        const container = document.createElement('div');
        container.className = 'dashboard-container';

        // Cargar datos
        await this.loadData();

        // Grid principal
        const grid = document.createElement('div');
        grid.className = 'dashboard-grid';

        // Sección superior: Estadísticas
        grid.appendChild(this.renderStatsSection());

        // Sección media: Gráficos
        grid.appendChild(this.renderChartsSection());

        // Sección inferior: Actividad reciente
        grid.appendChild(this.renderActivitySection());

        container.appendChild(grid);
        return container;
    }

    async loadData() {
        try {
            [this.expenses, this.payments, this.accounts] = await Promise.all([
                ExpensesService.findAll(),
                PaymentService.findAll(),
                BankAccountsService.findAll()
            ]);
        } catch (err) {
            console.error('Error loading dashboard data:', err);
            Toast.error('Error al cargar los datos del dashboard');
            this.expenses = [];
            this.payments = [];
            this.accounts = [];
        }
    }

    renderStatsSection() {
        const section = document.createElement('section');
        section.className = 'dashboard-section';
        section.innerHTML = '<h2 class="section-title">Resumen General</h2>';

        const statsGrid = document.createElement('div');
        statsGrid.className = 'stats-grid';

        const totalExpenses = this.expenses.reduce((sum, exp) => sum + parseFloat(exp.amount || 0), 0);
        const totalBalance = this.accounts.reduce((sum, acc) => sum + parseFloat(acc.balance || 0), 0);
        const pendingPayments = this.payments.filter(p => p.status === 'pending').length;
        const completedPayments = this.payments.filter(p => p.status === 'completed').length;
        const avgExpense = this.expenses.length > 0 ? totalExpenses / this.expenses.length : 0;

        const stats = [
            {
                title: 'Gastos Totales',
                value: formatCurrency(totalExpenses),
                icon: '💰',
                trend: this.calculateExpenseTrend(),
                description: `${this.expenses.length} transacciones`,
                color: 'danger'
            },
            {
                title: 'Balance Total',
                value: formatCurrency(totalBalance),
                icon: '🏦',
                trend: this.calculateBalanceTrend(),
                description: `${this.accounts.length} cuentas`,
                color: 'success'
            },
            {
                title: 'Pagos Pendientes',
                value: pendingPayments,
                icon: '⏳',
                trend: { value: `${((pendingPayments / this.payments.length) * 100).toFixed(1)}%`, type: 'warning' },
                description: 'Por procesar',
                color: 'warning'
            },
            {
                title: 'Gasto Promedio',
                value: formatCurrency(avgExpense),
                icon: '📊',
                trend: { value: 'Promedio', type: 'info' },
                description: 'Por transacción',
                color: 'info'
            }
        ];

        stats.forEach(stat => {
            const card = this.createStatCard(stat);
            statsGrid.appendChild(card);
        });

        section.appendChild(statsGrid);
        return section;
    }

    renderChartsSection() {
        const section = document.createElement('section');
        section.className = 'dashboard-section';
        section.innerHTML = '<h2 class="section-title">Análisis Visual</h2>';

        const chartsGrid = document.createElement('div');
        chartsGrid.className = 'charts-grid';

        // Gráfico de gastos por categoría
        const chartCard1 = this.createChartCard(
            'Gastos por Categoría',
            'expensesByCategoryChart',
            'pie'
        );

        // Gráfico de tendencia mensual
        const chartCard2 = this.createChartCard(
            'Tendencia Mensual',
            'monthlyTrendChart',
            'line'
        );

        chartsGrid.appendChild(chartCard1);
        chartsGrid.appendChild(chartCard2);

        section.appendChild(chartsGrid);

        // Renderizar gráficos después de agregar al DOM
        setTimeout(() => {
            this.renderExpensesByCategoryChart();
            this.renderMonthlyTrendChart();
        }, 100);

        return section;
    }

    renderActivitySection() {
        const section = document.createElement('section');
        section.className = 'dashboard-section';
        section.innerHTML = '<h2 class="section-title">Actividad Reciente</h2>';

        const activityGrid = document.createElement('div');
        activityGrid.className = 'activity-grid';

        activityGrid.appendChild(this.createRecentExpensesCard());
        activityGrid.appendChild(this.createRecentPaymentsCard());

        section.appendChild(activityGrid);
        return section;
    }

    createStatCard(stat) {
        const card = document.createElement('div');
        card.className = `stat-card stat-card--${stat.color}`;
        
        card.innerHTML = `
            <div class="stat-card__header">
                <div class="stat-card__icon">${stat.icon}</div>
                <div class="stat-card__trend trend--${stat.trend.type}">
                    ${stat.trend.value}
                </div>
            </div>
            <div class="stat-card__body">
                <div class="stat-card__value">${stat.value}</div>
                <div class="stat-card__title">${stat.title}</div>
                <div class="stat-card__description">${stat.description}</div>
            </div>
        `;

        return card;
    }

    createChartCard(title, canvasId, type = 'pie') {
        const card = document.createElement('div');
        card.className = 'chart-card';
        
        card.innerHTML = `
            <div class="chart-card__header">
                <h3 class="chart-card__title">${title}</h3>
                <div class="chart-card__actions">
                    <button class="btn-icon" data-chart-type="${type}" data-canvas="${canvasId}">
                        <span>↻</span>
                    </button>
                </div>
            </div>
            <div class="chart-card__body">
                <div class="chart-container">
                    <canvas id="${canvasId}"></canvas>
                </div>
            </div>
        `;

        return card;
    }

    renderExpensesByCategoryChart() {
        const ctx = document.getElementById('expensesByCategoryChart');
        if (!ctx) return;

        const categoryData = this.calculateCategoryData();
        
        if (categoryData.labels.length === 0) {
            this.showEmptyState(ctx, 'No hay datos de gastos disponibles');
            return;
        }

        // Destruir gráfico anterior si existe
        if (this.chart && this.chart.expensesByCategory) {
            this.chart.expensesByCategory.destroy();
        }

        this.chart.expensesByCategory = new Chart(ctx.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: categoryData.labels,
                datasets: [{
                    data: categoryData.values,
                    backgroundColor: this.generateChartColors(categoryData.labels.length, 'categorical'),
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'right',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: (context) => {
                                const value = context.raw;
                                const total = categoryData.values.reduce((a, b) => a + b, 0);
                                const percentage = ((value / total) * 100).toFixed(1);
                                return `${context.label}: ${formatCurrency(value)} (${percentage}%)`;
                            }
                        }
                    }
                },
                cutout: '65%'
            }
        });
    }

    renderMonthlyTrendChart() {
        const ctx = document.getElementById('monthlyTrendChart');
        if (!ctx) return;

        const monthlyData = this.calculateMonthlyData();
        
        if (monthlyData.labels.length === 0) {
            this.showEmptyState(ctx, 'No hay datos de tendencia disponibles');
            return;
        }

        // Destruir gráfico anterior si existe
        if (this.chart && this.chart.monthlyTrend) {
            this.chart.monthlyTrend.destroy();
        }

        this.chart.monthlyTrend = new Chart(ctx.getContext('2d'), {
            type: 'line',
            data: {
                labels: monthlyData.labels,
                datasets: [{
                    label: 'Gastos',
                    data: monthlyData.values,
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    borderColor: 'rgba(59, 130, 246, 1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: 'rgba(59, 130, 246, 1)',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                        callbacks: {
                            label: (context) => `Gastos: ${formatCurrency(context.raw)}`
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            borderDash: [5, 5]
                        },
                        ticks: {
                            callback: (value) => formatCurrency(value)
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                },
                interaction: {
                    intersect: false,
                    mode: 'nearest'
                }
            }
        });
    }

    calculateCategoryData() {
        const categoryMap = new Map();
        
        this.expenses.forEach(expense => {
            const amount = parseFloat(expense.amount || 0);
            const category = expense.category || 'Sin categoría';
            
            if (categoryMap.has(category)) {
                categoryMap.set(category, categoryMap.get(category) + amount);
            } else {
                categoryMap.set(category, amount);
            }
        });

        // Ordenar por valor descendente
        const sorted = Array.from(categoryMap.entries())
            .sort((a, b) => b[1] - a[1])
            .slice(0, 8); // Limitar a 8 categorías principales

        return {
            labels: sorted.map(([category]) => category),
            values: sorted.map(([, amount]) => amount)
        };
    }

    calculateMonthlyData() {
        const monthlyMap = new Map();
        const monthNames = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

        this.expenses.forEach(expense => {
            const date = new Date(expense.date);
            const monthKey = `${date.getFullYear()}-${date.getMonth()}`;
            const amount = parseFloat(expense.amount || 0);
            
            if (monthlyMap.has(monthKey)) {
                monthlyMap.set(monthKey, monthlyMap.get(monthKey) + amount);
            } else {
                monthlyMap.set(monthKey, amount);
            }
        });

        // Ordenar por fecha y limitar a últimos 6 meses
        const sorted = Array.from(monthlyMap.entries())
            .sort(([a], [b]) => a.localeCompare(b))
            .slice(-6);

        return {
            labels: sorted.map(([monthKey]) => {
                const [year, month] = monthKey.split('-');
                return `${monthNames[parseInt(month)]} ${year}`;
            }),
            values: sorted.map(([, amount]) => amount)
        };
    }

    calculateExpenseTrend() {
        if (this.expenses.length < 2) {
            return { value: 'Sin datos', type: 'neutral' };
        }

        // Lógica simplificada para ejemplo
        const recentExpenses = this.expenses.slice(-10);
        const avgRecent = recentExpenses.reduce((sum, e) => sum + parseFloat(e.amount || 0), 0) / recentExpenses.length;
        const allAvg = this.expenses.reduce((sum, e) => sum + parseFloat(e.amount || 0), 0) / this.expenses.length;

        const change = ((avgRecent - allAvg) / allAvg) * 100;
        
        return {
            value: `${change >= 0 ? '+' : ''}${change.toFixed(1)}%`,
            type: change >= 0 ? 'danger' : 'success'
        };
    }

    calculateBalanceTrend() {
        if (this.accounts.length === 0) {
            return { value: 'Sin datos', type: 'neutral' };
        }

        // Lógica simplificada para ejemplo
        return {
            value: '+2.5%',
            type: 'success'
        };
    }

    generateChartColors(count, type = 'categorical') {
        const palettes = {
            categorical: [
                '#4F46E5', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6',
                '#EC4899', '#06B6D4', '#84CC16', '#F97316', '#6366F1'
            ],
            sequential: [
                '#3B82F6', '#60A5FA', '#93C5FD', '#BFDBFE', '#DBEAFE'
            ]
        };

        const palette = palettes[type] || palettes.categorical;
        return Array.from({ length: count }, (_, i) => palette[i % palette.length]);
    }

    showEmptyState(canvasElement, message) {
        const parent = canvasElement.parentElement;
        parent.innerHTML = `
            <div class="empty-chart-state">
                <div class="empty-chart-icon">📊</div>
                <p class="empty-chart-message">${message}</p>
            </div>
        `;
    }

    createRecentExpensesCard() {
        const card = document.createElement('div');
        card.className = 'activity-card';
        
        const recentExpenses = this.expenses
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 5);

        let content = '';
        if (recentExpenses.length === 0) {
            content = '<div class="empty-activity">No hay gastos recientes</div>';
        } else {
            content = recentExpenses.map(exp => `
                <div class="activity-item">
                    <div class="activity-item__icon">💰</div>
                    <div class="activity-item__content">
                        <div class="activity-item__title">${exp.description || 'Sin descripción'}</div>
                        <div class="activity-item__meta">
                            <span class="activity-item__category">${exp.category || 'General'}</span>
                            <span class="activity-item__date">${formatDate(exp.date)}</span>
                        </div>
                    </div>
                    <div class="activity-item__amount amount-expense">
                        ${formatCurrency(exp.amount)}
                    </div>
                </div>
            `).join('');
        }

        card.innerHTML = `
            <div class="activity-card__header">
                <h3 class="activity-card__title">Gastos Recientes</h3>
                <button class="btn btn-text" id="view-all-expenses">
                    Ver todos
                </button>
            </div>
            <div class="activity-card__body">
                ${content}
            </div>
        `;

        return card;
    }

    createRecentPaymentsCard() {
        const card = document.createElement('div');
        card.className = 'activity-card';
        
        const recentPayments = this.payments
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 5);

        let content = '';
        if (recentPayments.length === 0) {
            content = '<div class="empty-activity">No hay pagos recientes</div>';
        } else {
            content = recentPayments.map(payment => {
                const statusClass = `status-${payment.status}`;
                const statusText = statusTextMap[payment.status] || payment.status;
                
                return `
                    <div class="activity-item">
                        <div class="activity-item__icon">💳</div>
                        <div class="activity-item__content">
                            <div class="activity-item__title">${payment.name || 'Pago sin nombre'}</div>
                            <div class="activity-item__meta">
                                <span class="activity-item__status ${statusClass}">${statusText}</span>
                                <span class="activity-item__date">${formatDate(payment.date)}</span>
                            </div>
                        </div>
                        <div class="activity-item__amount amount-payment">
                            ${formatCurrency(payment.amount)}
                        </div>
                    </div>
                `;
            }).join('');
        }

        card.innerHTML = `
            <div class="activity-card__header">
                <h3 class="activity-card__title">Pagos Recientes</h3>
                <button class="btn btn-text" id="view-all-payments">
                    Ver todos
                </button>
            </div>
            <div class="activity-card__body">
                ${content}
            </div>
        `;

        return card;
    }

    destroy() {
        // Limpiar gráficos cuando se destruye la vista
        if (this.chart) {
            Object.values(this.chart).forEach(chartInstance => {
                if (chartInstance && typeof chartInstance.destroy === 'function') {
                    chartInstance.destroy();
                }
            });
            this.chart = null;
        }
    }
}

// Agregar estilos CSS (puedes moverlos a un archivo aparte)
const dashboardStyles = `
.dashboard-container {
    padding: 1.5rem;
    max-width: 1400px;
    margin: 0 auto;
}

.dashboard-section {
    margin-bottom: 2rem;
}

.section-title {
    font-size: 1.25rem;
    font-weight: 600;
    color: #1f2937;
    margin-bottom: 1.5rem;
}

.stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
}

.stat-card {
    background: white;
    border-radius: 12px;
    padding: 1.5rem;
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    border: 1px solid #e5e7eb;
    transition: all 0.3s ease;
}

.stat-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.stat-card__header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 1rem;
}

.stat-card__icon {
    font-size: 2rem;
    line-height: 1;
}

.stat-card__trend {
    font-size: 0.875rem;
    font-weight: 600;
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
}

.trend--success {
    background: #dcfce7;
    color: #166534;
}

.trend--danger {
    background: #fee2e2;
    color: #991b1b;
}

.trend--warning {
    background: #fef3c7;
    color: #92400e;
}

.trend--info {
    background: #dbeafe;
    color: #1e40af;
}

.trend--neutral {
    background: #f3f4f6;
    color: #4b5563;
}

.stat-card__body {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.stat-card__value {
    font-size: 1.875rem;
    font-weight: 700;
    color: #111827;
    line-height: 1;
}

.stat-card__title {
    font-size: 0.875rem;
    color: #6b7280;
    font-weight: 500;
}

.stat-card__description {
    font-size: 0.75rem;
    color: #9ca3af;
}

.charts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
}

.chart-card {
    background: white;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    border: 1px solid #e5e7eb;
}

.chart-card__header {
    padding: 1.25rem 1.5rem;
    border-bottom: 1px solid #e5e7eb;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.chart-card__title {
    font-size: 1rem;
    font-weight: 600;
    color: #1f2937;
    margin: 0;
}

.chart-card__body {
    padding: 1.5rem;
}

.chart-container {
    position: relative;
    height: 300px;
    width: 100%;
}

.empty-chart-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
    color: #9ca3af;
}

.empty-chart-icon {
    font-size: 3rem;
    margin-bottom: 1rem;
    opacity: 0.5;
}

.empty-chart-message {
    font-size: 0.875rem;
    text-align: center;
}

.activity-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
    gap: 1.5rem;
}

.activity-card {
    background: white;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    border: 1px solid #e5e7eb;
}

.activity-card__header {
    padding: 1.25rem 1.5rem;
    border-bottom: 1px solid #e5e7eb;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.activity-card__title {
    font-size: 1rem;
    font-weight: 600;
    color: #1f2937;
    margin: 0;
}

.activity-card__body {
    padding: 1rem 1.5rem;
}

.activity-item {
    display: flex;
    align-items: center;
    padding: 0.75rem 0;
    border-bottom: 1px solid #f3f4f6;
}

.activity-item:last-child {
    border-bottom: none;
}

.activity-item__icon {
    font-size: 1.25rem;
    margin-right: 0.75rem;
    flex-shrink: 0;
}

.activity-item__content {
    flex: 1;
    min-width: 0;
}

.activity-item__title {
    font-weight: 500;
    color: #1f2937;
    margin-bottom: 0.25rem;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.activity-item__meta {
    display: flex;
    gap: 0.75rem;
    font-size: 0.75rem;
    color: #6b7280;
}

.activity-item__category {
    background: #f3f4f6;
    padding: 0.125rem 0.5rem;
    border-radius: 0.25rem;
}

.activity-item__status {
    padding: 0.125rem 0.5rem;
    border-radius: 0.25rem;
    font-size: 0.75rem;
    font-weight: 500;
}

.status-pending, .status-waiting {
    background: #fef3c7;
    color: #92400e;
}

.status-completed, .status-approved {
    background: #dcfce7;
    color: #166534;
}

.status-rejected, .status-failed {
    background: #fee2e2;
    color: #991b1b;
}

.activity-item__amount {
    font-weight: 600;
    font-size: 0.875rem;
    flex-shrink: 0;
    margin-left: 0.75rem;
}

.amount-expense {
    color: #ef4444;
}

.amount-payment {
    color: #3b82f6;
}

.empty-activity {
    text-align: center;
    padding: 2rem;
    color: #9ca3af;
    font-size: 0.875rem;
}

.btn {
    padding: 0.5rem 1rem;
    border-radius: 0.375rem;
    font-size: 0.875rem;
    font-weight: 500;
    cursor: pointer;
    border: none;
    transition: all 0.2s;
}

.btn-text {
    background: transparent;
    color: #3b82f6;
}

.btn-text:hover {
    color: #2563eb;
}

.btn-icon {
    background: #f3f4f6;
    border: none;
    border-radius: 0.375rem;
    width: 2rem;
    height: 2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background 0.2s;
}

.btn-icon:hover {
    background: #e5e7eb;
}

@media (max-width: 768px) {
    .dashboard-container {
        padding: 1rem;
    }
    
    .stats-grid,
    .charts-grid,
    .activity-grid {
        grid-template-columns: 1fr;
        gap: 1rem;
    }
    
    .chart-card__header,
    .activity-card__header {
        padding: 1rem;
    }
    
    .chart-card__body,
    .activity-card__body {
        padding: 1rem;
    }
}
`;

// Agregar estilos al documento
if (!document.querySelector('#dashboard-styles')) {
    const styleElement = document.createElement('style');
    styleElement.id = 'dashboard-styles';
    styleElement.textContent = dashboardStyles;
    document.head.appendChild(styleElement);
}

*/


// DashboardView.js
import { formatCurrency, formatDate } from '../utils/helpers.js';
import { ExpensesService } from '../services/ExpenseService.js';
import { PaymentService } from '../services/PaymentService.js';
import { BankAccountsService } from '../services/BankAccountsService.js';
import { Toast } from '../components/Toast.js';
import { statusTextMap } from '../utils/StatusTextMap.js';
import { CATEGORY_CHOICES } from '../utils/CategoryChoice.js';

export class DashboardView {
    constructor(router, layout) {
        this.router = router;
        this.layout = layout;
        this.chart = null;

        this.expenses = [];
        this.payments = [];
        this.accounts = [];
    }

    // ------------------------------------------------------
    // Helper para traducir categorías
    getCategoryLabel(value) {
        const category = CATEGORY_CHOICES.find(c => c.value === value);
        return category ? category.label : value;
    }
    // ------------------------------------------------------

    async render() {
        this.layout.setPageTitle('Dashboard - Resumen Financiero');
        this.layout.setActiveNavItem('/dashboard');

        const container = document.createElement('div');
        container.className = 'dashboard-container';

        // Cargar datos
        await this.loadData();

        // Sección superior: Estadísticas
        container.appendChild(this.renderStatsSection());

        // Sección media: Actividad reciente
        container.appendChild(this.renderActivitySection());

        // Sección inferior: Gráfico de gastos por categoría
        container.appendChild(this.renderChartSection());

        return container;
    }

    async loadData() {
        try {
            [this.expenses, this.payments, this.accounts] = await Promise.all([
                ExpensesService.findAll(),
                PaymentService.findAll(),
                BankAccountsService.findAll()
            ]);
        } catch (err) {
            console.error('Error loading dashboard data:', err);
            Toast.error('Error al cargar los datos del dashboard');
            this.expenses = [];
            this.payments = [];
            this.accounts = [];
        }
    }

    renderStatsSection() {
        const section = document.createElement('section');
        section.className = 'dashboard-section';
        section.innerHTML = '<h2 class="section-title">Resumen General</h2>';

        const statsGrid = document.createElement('div');
        statsGrid.className = 'stats-grid';

        // Calcular valores
        const totalExpenses = this.expenses.reduce((sum, exp) => sum + parseFloat(exp.amount || 0), 0);
        const totalPayments = this.payments.reduce((sum, pay) => sum + parseFloat(pay.amount || 0), 0);

        const stats = [
            {
                title: 'Gastos Totales',
                value: formatCurrency(totalExpenses),
                icon: '💰',
                description: `${this.expenses.length} transacciones`,
                color: 'danger'
            },
            {
                title: 'Pagos Totales',
                value: formatCurrency(totalPayments),
                icon: '💳',
                description: `${this.payments.length} pagos`,
                color: 'primary'
            }
        ];

        stats.forEach(stat => {
            const card = this.createStatCard(stat);
            statsGrid.appendChild(card);
        });

        section.appendChild(statsGrid);
        return section;
    }

    renderChartSection() {
        const section = document.createElement('section');
        section.className = 'dashboard-section';
        section.innerHTML = '<h2 class="section-title">Distribución de Gastos por Categoría</h2>';

        const chartContainer = document.createElement('div');
        chartContainer.className = 'chart-main-container';

        const chartCard = document.createElement('div');
        chartCard.className = 'chart-main-card';

        chartCard.innerHTML = `
            <div class="chart-main-header">
                <h3 class="chart-main-title">Gastos por Categoría</h3>
                <div class="chart-legend" id="chartLegend"></div>
            </div>
            <div class="chart-main-body">
                <div class="chart-wrapper">
                    <canvas id="expensesChart"></canvas>
                </div>
            </div>
        `;

        chartContainer.appendChild(chartCard);
        section.appendChild(chartContainer);

        setTimeout(() => this.renderExpensesChart(), 100);

        return section;
    }

    renderActivitySection() {
        const section = document.createElement('section');
        section.className = 'dashboard-section';
        section.innerHTML = '<h2 class="section-title">Actividad Reciente</h2>';

        const activityGrid = document.createElement('div');
        activityGrid.className = 'activity-grid';

        activityGrid.appendChild(this.createRecentExpensesCard());
        activityGrid.appendChild(this.createRecentPaymentsCard());

        section.appendChild(activityGrid);
        return section;
    }

    createStatCard(stat) {
        const card = document.createElement('div');
        card.className = `stat-card stat-card--${stat.color}`;

        card.innerHTML = `
            <div class="stat-card__header">
                <div class="stat-card__icon">${stat.icon}</div>
            </div>
            <div class="stat-card__body">
                <div class="stat-card__value">${stat.value}</div>
                <div class="stat-card__title">${stat.title}</div>
                <div class="stat-card__description">${stat.description}</div>
            </div>
        `;
        return card;
    }

    renderExpensesChart() {
        const ctx = document.getElementById('expensesChart');
        const legendContainer = document.getElementById('chartLegend');
        if (!ctx) return;

        const categoryData = this.calculateCategoryData();
        if (categoryData.labels.length === 0) {
            this.showEmptyState(ctx, 'No hay datos de gastos disponibles');
            return;
        }

        if (this.chart) this.chart.destroy();

        const colors = this.generateChartColors(categoryData.labels.length);
        const total = categoryData.values.reduce((a, b) => a + b, 0);

        this.chart = new Chart(ctx.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: categoryData.labels,
                datasets: [{
                    data: categoryData.values,
                    backgroundColor: colors,
                    borderWidth: 3,
                    borderColor: '#fff',
                    hoverOffset: 15
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        callbacks: {
                            label: (context) => {
                                const value = context.raw;
                                const percentage = ((value / total) * 100).toFixed(1);
                                return `${context.label}: ${formatCurrency(value)} (${percentage}%)`;
                            }
                        }
                    }
                },
                cutout: '60%',
                animation: { animateScale: true, animateRotate: true }
            }
        });

        this.renderChartLegend(legendContainer, categoryData, colors, total);
    }

    renderChartLegend(container, data, colors, total) {
        if (!container) return;

        let legendHTML = '<div class="legend-items">';
        data.labels.forEach((label, index) => {
            const value = data.values[index];
            const percentage = ((value / total) * 100).toFixed(1);

            legendHTML += `
                <div class="legend-item">
                    <div class="legend-color" style="background-color: ${colors[index]}"></div>
                    <div class="legend-content">
                        <div class="legend-label">${label}</div>
                        <div class="legend-details">
                            <span class="legend-amount">${formatCurrency(value)}</span>
                            <span class="legend-percentage">${percentage}%</span>
                        </div>
                    </div>
                </div>
            `;
        });
        legendHTML += '</div>';
        container.innerHTML = legendHTML;
    }

    calculateCategoryData() {
        const categoryMap = new Map();

        this.expenses.forEach(expense => {
            const amount = parseFloat(expense.amount || 0);
            const category = this.getCategoryLabel(expense.category) || 'Sin categoría';

            if (categoryMap.has(category)) {
                categoryMap.set(category, categoryMap.get(category) + amount);
            } else {
                categoryMap.set(category, amount);
            }
        });

        const sorted = Array.from(categoryMap.entries()).sort((a, b) => b[1] - a[1]);
        return {
            labels: sorted.map(([category]) => category),
            values: sorted.map(([, amount]) => amount)
        };
    }

    generateChartColors(count) {
        const palettes = [
            '#4F46E5', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6',
            '#EC4899', '#06B6D4', '#84CC16', '#F97316', '#6366F1',
            '#8B5A2B', '#7E22CE', '#0EA5E9', '#BE123C', '#FBBF24'
        ];
        return Array.from({ length: count }, (_, i) => palettes[i % palettes.length]);
    }

    showEmptyState(canvasElement, message) {
        const parent = canvasElement.parentElement;
        parent.innerHTML = `
            <div class="empty-chart-state">
                <div class="empty-chart-icon">📊</div>
                <p class="empty-chart-message">${message}</p>
            </div>
        `;
    }

    createRecentExpensesCard() {
        const card = document.createElement('div');
        card.className = 'activity-card';

        const recentExpenses = this.expenses
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 5);

        let content = '';
        if (recentExpenses.length === 0) {
            content = '<div class="empty-activity">No hay gastos recientes</div>';
        } else {
            content = recentExpenses.map(exp => `
                <div class="activity-item">
                    <div class="activity-item__icon">💰</div>
                    <div class="activity-item__content">
                        <div class="activity-item__title">${exp.description || 'Sin descripción'}</div>
                        <div class="activity-item__meta">
                            <span class="activity-item__category">${this.getCategoryLabel(exp.category) || 'General'}</span>
                            <span class="activity-item__date">${formatDate(exp.date)}</span>
                        </div>
                    </div>
                    <div class="activity-item__amount amount-expense">
                        ${formatCurrency(exp.amount)}
                    </div>
                </div>
            `).join('');
        }

        card.innerHTML = `
            <div class="activity-card__header">
                <h3 class="activity-card__title">Gastos Recientes</h3>
                <button class="btn btn-text" id="view-all-expenses">Ver todos</button>
            </div>
            <div class="activity-card__body">${content}</div>
        `;

        setTimeout(() => {
            const btn = card.querySelector('#view-all-expenses');
            if (btn) btn.addEventListener('click', () => this.router.navigate('/expenses'));
        }, 0);

        return card;
    }

    createRecentPaymentsCard() {
        const card = document.createElement('div');
        card.className = 'activity-card';

        const recentPayments = this.payments
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 5);

        let content = '';
        if (recentPayments.length === 0) {
            content = '<div class="empty-activity">No hay pagos recientes</div>';
        } else {
            content = recentPayments.map(payment => {
                const statusClass = `status-${payment.status}`;
                const statusText = statusTextMap[payment.status] || payment.status;

                return `
                    <div class="activity-item">
                        <div class="activity-item__icon">💳</div>
                        <div class="activity-item__content">
                            <div class="activity-item__title">${payment.name || 'Pago sin nombre'}</div>
                            <div class="activity-item__meta">
                                <span class="activity-item__status ${statusClass}">${statusText}</span>
                                <span class="activity-item__date">${formatDate(payment.date)}</span>
                            </div>
                        </div>
                        <div class="activity-item__amount amount-payment">${formatCurrency(payment.amount)}</div>
                    </div>
                `;
            }).join('');
        }

        card.innerHTML = `
            <div class="activity-card__header">
                <h3 class="activity-card__title">Pagos Recientes</h3>
                <button class="btn btn-text" id="view-all-payments">Ver todos</button>
            </div>
            <div class="activity-card__body">${content}</div>
        `;

        setTimeout(() => {
            const btn = card.querySelector('#view-all-payments');
            if (btn) btn.addEventListener('click', () => this.router.navigate('/payments'));
        }, 0);

        return card;
    }

    destroy() {
        if (this.chart) {
            this.chart.destroy();
            this.chart = null;
        }
    }
}


// Estilos CSS
const dashboardStyles = `
.dashboard-container {
    padding: 1.5rem;
    max-width: 1200px;
    margin: 0 auto;
}

.dashboard-section {
    margin-bottom: 2.5rem;
}

.section-title {
    font-size: 1.5rem;
    font-weight: 600;
    color: #1f2937;
    margin-bottom: 1.5rem;
}

.stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2.5rem;
}

.stat-card {
    background: white;
    border-radius: 12px;
    padding: 1.5rem;
    box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    border: 1px solid #e5e7eb;
    transition: all 0.3s ease;
}

.stat-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 6px 20px rgba(0,0,0,0.12);
}

.stat-card__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
}

.stat-card__icon {
    font-size: 2.5rem;
    line-height: 1;
}

.stat-card__body {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.stat-card__value {
    font-size: 2rem;
    font-weight: 700;
    color: #111827;
    line-height: 1;
}

.stat-card__title {
    font-size: 1rem;
    color: #6b7280;
    font-weight: 500;
}

.stat-card__description {
    font-size: 0.875rem;
    color: #9ca3af;
}

/* Colores de las tarjetas */
.stat-card--danger .stat-card__value {
    color: #ef4444;
}

.stat-card--success .stat-card__value {
    color: #10b981;
}

.stat-card--warning .stat-card__value {
    color: #f59e0b;
}

.stat-card--primary .stat-card__value {
    color: #3b82f6;
}

/* Sección del gráfico principal */
.chart-main-container {
    background: white;
    border-radius: 12px;
    padding: 2rem;
    box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    border: 1px solid #e5e7eb;
    margin-bottom: 2.5rem;
}

.chart-main-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 2rem;
    flex-wrap: wrap;
    gap: 1rem;
}

.chart-main-title {
    font-size: 1.25rem;
    font-weight: 600;
    color: #1f2937;
    margin: 0;
}

.chart-main-body {
    display: flex;
    flex-direction: column;
    gap: 2rem;
}

.chart-wrapper {
    position: relative;
    height: 400px;
    width: 100%;
}

/* Leyenda del gráfico */
.chart-legend {
    flex: 1;
    max-width: 400px;
}

.legend-items {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
}

.legend-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.5rem;
    border-radius: 8px;
    background: #f9fafb;
    transition: background 0.2s;
}

.legend-item:hover {
    background: #f3f4f6;
}

.legend-color {
    width: 16px;
    height: 16px;
    border-radius: 4px;
    flex-shrink: 0;
}

.legend-content {
    flex: 1;
    min-width: 0;
}

.legend-label {
    font-weight: 500;
    color: #1f2937;
    margin-bottom: 0.25rem;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.legend-details {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.875rem;
}

.legend-amount {
    font-weight: 600;
    color: #374151;
}

.legend-percentage {
    color: #6b7280;
    background: #e5e7eb;
    padding: 0.125rem 0.5rem;
    border-radius: 9999px;
    font-size: 0.75rem;
}

/* Actividad reciente */
.activity-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
    gap: 1.5rem;
}

.activity-card {
    background: white;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    border: 1px solid #e5e7eb;
}

.activity-card__header {
    padding: 1.5rem;
    border-bottom: 1px solid #e5e7eb;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.activity-card__title {
    font-size: 1.125rem;
    font-weight: 600;
    color: #1f2937;
    margin: 0;
}

.activity-card__body {
    padding: 1rem 1.5rem;
}

.activity-item {
    display: flex;
    align-items: center;
    padding: 1rem 0;
    border-bottom: 1px solid #f3f4f6;
}

.activity-item:last-child {
    border-bottom: none;
}

.activity-item__icon {
    font-size: 1.5rem;
    margin-right: 1rem;
    flex-shrink: 0;
}

.activity-item__content {
    flex: 1;
    min-width: 0;
}

.activity-item__title {
    font-weight: 500;
    color: #1f2937;
    margin-bottom: 0.375rem;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.activity-item__meta {
    display: flex;
    gap: 1rem;
    font-size: 0.875rem;
    color: #6b7280;
}

.activity-item__category {
    background: #f3f4f6;
    padding: 0.25rem 0.625rem;
    border-radius: 0.375rem;
    font-weight: 500;
}

.activity-item__status {
    padding: 0.25rem 0.625rem;
    border-radius: 0.375rem;
    font-size: 0.875rem;
    font-weight: 500;
}

.status-pending, .status-waiting {
    background: #fef3c7;
    color: #92400e;
}

.status-completed, .status-approved {
    background: #dcfce7;
    color: #166534;
}

.status-rejected, .status-failed {
    background: #fee2e2;
    color: #991b1b;
}

.activity-item__amount {
    font-weight: 600;
    font-size: 1rem;
    flex-shrink: 0;
    margin-left: 1rem;
    text-align: right;
}

.amount-expense {
    color: #ef4444;
}

.amount-payment {
    color: #3b82f6;
}

.empty-activity {
    text-align: center;
    padding: 3rem 1rem;
    color: #9ca3af;
    font-size: 0.875rem;
}

.empty-chart-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
    color: #9ca3af;
}

.empty-chart-icon {
    font-size: 3.5rem;
    margin-bottom: 1rem;
    opacity: 0.5;
}

.empty-chart-message {
    font-size: 1rem;
    text-align: center;
}

/* Botones */
.btn {
    padding: 0.5rem 1rem;
    border-radius: 0.5rem;
    font-size: 0.875rem;
    font-weight: 500;
    cursor: pointer;
    border: none;
    transition: all 0.2s;
}

.btn-text {
    background: transparent;
    color: #3b82f6;
}

.btn-text:hover {
    color: #2563eb;
    background: #eff6ff;
}

@media (max-width: 768px) {
    .dashboard-container {
        padding: 1rem;
    }
    
    .stats-grid {
        grid-template-columns: 1fr;
        gap: 1rem;
    }
    
    .chart-main-container {
        padding: 1.5rem;
    }
    
    .chart-main-header {
        flex-direction: column;
    }
    
    .chart-wrapper {
        height: 300px;
    }
    
    .activity-grid {
        grid-template-columns: 1fr;
        gap: 1rem;
    }
    
    .activity-card__header,
    .activity-card__body {
        padding: 1rem;
    }
    
    .activity-item__meta {
        flex-direction: column;
        gap: 0.5rem;
    }
}

@media (max-width: 480px) {
    .stat-card__value {
        font-size: 1.75rem;
    }
    
    .chart-wrapper {
        height: 250px;
    }
}
`;

// Agregar estilos al documento
if (!document.querySelector('#dashboard-styles')) {
    const styleElement = document.createElement('style');
    styleElement.id = 'dashboard-styles';
    styleElement.textContent = dashboardStyles;
    document.head.appendChild(styleElement);
}