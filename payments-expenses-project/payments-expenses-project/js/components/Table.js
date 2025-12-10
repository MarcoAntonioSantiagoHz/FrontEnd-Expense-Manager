// Table Component
export class Table {
    constructor(options = {}) {
        this.columns = options.columns || [];
        this.data = options.data || [];
        this.actions = options.actions || [];
        this.onRowClick = options.onRowClick || null;
        this.emptyMessage = options.emptyMessage || 'No data available';
    }

    render() {
        const container = document.createElement('div');
        container.className = 'table-container';

        if (this.data.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">📋</div>
                    <h3 class="empty-state-title">No Data</h3>
                    <p class="empty-state-description">${this.emptyMessage}</p>
                </div>
            `;
            return container;
        }

        const table = document.createElement('table');
        table.className = 'table';

        // Table head
        const thead = document.createElement('thead');
        const headerRow = document.createElement('tr');

        this.columns.forEach(col => {
            const th = document.createElement('th');
            th.textContent = col.label;
            if (col.width) {
                th.style.width = col.width;
            }
            headerRow.appendChild(th);
        });

        if (this.actions.length > 0) {
            const th = document.createElement('th');
            th.textContent = 'ACCIONES';
            // th.textContent = 'Actions';
            th.style.width = '150px';
            headerRow.appendChild(th);
        }

        thead.appendChild(headerRow);
        table.appendChild(thead);

        // Table body
        const tbody = document.createElement('tbody');

        this.data.forEach(row => {
            const tr = document.createElement('tr');
            if (this.onRowClick) {
                tr.style.cursor = 'pointer';
            }

            this.columns.forEach(col => {
                const td = document.createElement('td');

                if (col.render) {
                    const rendered = col.render(row[col.key], row);
                    if (typeof rendered === 'string') {
                        td.innerHTML = rendered;
                    } else {
                        td.appendChild(rendered);
                    }
                } else {
                    td.textContent = row[col.key] || '-';
                }

                tr.appendChild(td);
            });

            if (this.actions.length > 0) {
                const td = document.createElement('td');
                const actionsDiv = document.createElement('div');
                actionsDiv.className = 'table-actions';

                // this.actions.forEach(action => {
                //     const btn = document.createElement('button');
                //     btn.className = `btn btn-sm ${action.className || 'btn-secondary'}`;
                //     btn.innerHTML = action.icon || action.label;
                //     btn.title = action.label;
                //     btn.addEventListener('click', (e) => {
                //         e.stopPropagation();
                //         action.onClick(row);
                //     });
                //     actionsDiv.appendChild(btn);
                // });
                this.actions.forEach(action => {
                    const btn = document.createElement('button');

                    // Concatenamos la clase original con la que devuelva render(row)
                    const extraClass = action.render ? action.render(row) : '';
                    btn.className = `btn btn-sm ${action.className || 'btn-secondary'} ${extraClass}`.trim();

                    btn.innerHTML = `${action.icon || ''} ${action.label}`;
                    btn.title = action.label;

                    btn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        // Solo ejecutar onClick si no está deshabilitado
                        if (!btn.classList.contains('btn-disabled')) {
                            action.onClick(row);
                        }
                    });

                    actionsDiv.appendChild(btn);
                });

                td.appendChild(actionsDiv);
                tr.appendChild(td);
            }

            if (this.onRowClick) {
                tr.addEventListener('click', () => this.onRowClick(row));
            }

            tbody.appendChild(tr);
        });

        table.appendChild(tbody);
        container.appendChild(table);

        return container;
    }

    update(data) {
        this.data = data;
    }
}
