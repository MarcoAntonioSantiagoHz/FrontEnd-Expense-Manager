// Modal Component
export class Modal {
    constructor(options = {}) {
        this.title = options.title || 'Modal';
        this.content = options.content || '';
        this.size = options.size || 'md'; // sm, md, lg
        this.onClose = options.onClose || null;
        this.footer = options.footer || null;
        this.overlay = null;
        this.modal = null;
    }

    render() {
        // Create overlay
        this.overlay = document.createElement('div');
        this.overlay.className = 'modal-overlay';
        
        // Create modal
        this.modal = document.createElement('div');
        this.modal.className = `modal modal-${this.size}`;
        
        // Modal header
        const header = document.createElement('div');
        header.className = 'modal-header';
        header.innerHTML = `
            <h3 class="modal-title">${this.title}</h3>
            <button class="modal-close" aria-label="Close">&times;</button>
        `;
        
        // Modal body
        const body = document.createElement('div');
        body.className = 'modal-body';
        if (typeof this.content === 'string') {
            body.innerHTML = this.content;
        } else {
            body.appendChild(this.content);
        }
        
        // Append parts
        this.modal.appendChild(header);
        this.modal.appendChild(body);
        
        // Modal footer (optional)
        if (this.footer) {
            const footer = document.createElement('div');
            footer.className = 'modal-footer';
            if (typeof this.footer === 'string') {
                footer.innerHTML = this.footer;
            } else {
                footer.appendChild(this.footer);
            }
            this.modal.appendChild(footer);
        }
        
        this.overlay.appendChild(this.modal);
        
        // Event listeners
        const closeBtn = header.querySelector('.modal-close');
        closeBtn.addEventListener('click', () => this.close());
        
        this.overlay.addEventListener('click', (e) => {
            if (e.target === this.overlay) {
                this.close();
            }
        });
        
        // ESC key
        this.escHandler = (e) => {
            if (e.key === 'Escape') {
                this.close();
            }
        };
        document.addEventListener('keydown', this.escHandler);
        
        return this.overlay;
    }

    open() {
        const modalRoot = document.getElementById('modal-root');
        modalRoot.appendChild(this.render());
        document.body.style.overflow = 'hidden';
    }

    close() {
        if (this.onClose) {
            this.onClose();
        }
        document.removeEventListener('keydown', this.escHandler);
        document.body.style.overflow = '';
        if (this.overlay && this.overlay.parentNode) {
            this.overlay.parentNode.removeChild(this.overlay);
        }
    }

    // static confirm(options = {}) {
    //     return new Promise((resolve) => {
    //         const footerEl = document.createElement('div');
    //         footerEl.style.display = 'flex';
    //         footerEl.style.gap = '1rem';
            
    //         const cancelBtn = document.createElement('button');
    //         cancelBtn.className = 'btn btn-secondary';
    //         cancelBtn.textContent = options.cancelText || 'Cancel';
            
    //         const confirmBtn = document.createElement('button');
    //         confirmBtn.className = `btn ${options.type === 'danger' ? 'btn-danger' : 'btn-primary'}`;
    //         confirmBtn.textContent = options.confirmText || 'Confirm';
            
    //         footerEl.appendChild(cancelBtn);
    //         footerEl.appendChild(confirmBtn);
            
    //         const modal = new Modal({
    //             title: options.title || 'Confirm',
    //             content: options.message || 'Are you sure?',
    //             footer: footerEl,
    //             onClose: () => resolve(false)
    //         });
            
    //         cancelBtn.addEventListener('click', () => {
    //             modal.close();
    //             resolve(false);
    //         });
            
    //         confirmBtn.addEventListener('click', () => {
    //             modal.close();
    //             resolve(true);
    //         });
            
    //         modal.open();
    //     });
    // }


    static confirm(options = {}) {
    return new Promise((resolve) => {
        const footerEl = document.createElement('div');
        footerEl.style.display = 'flex';
        footerEl.style.gap = '1rem';
        
        const cancelBtn = document.createElement('button');
        cancelBtn.className = 'btn btn-secondary';
        cancelBtn.textContent = options.cancelText || 'Cancel';
        
        const confirmBtn = document.createElement('button');
        confirmBtn.className = `btn ${options.type === 'danger' ? 'btn-danger' : 'btn-primary'}`;
        confirmBtn.textContent = options.confirmText || 'Confirm';
        
        footerEl.appendChild(cancelBtn);
        footerEl.appendChild(confirmBtn);
        
        const modal = new Modal({
            title: options.title || 'Confirm',
            content: options.message || 'Are you sure?',
            footer: footerEl,
            onClose: () => {
                // Solo cerrar visualmente, no resolver la promesa aquí
                modal.destroy?.(); // si tu Modal tiene método destroy
            }
        });
        
        cancelBtn.addEventListener('click', () => {
            resolve(false); // resolvemos false solo aquí
            modal.close();
        });
        
        confirmBtn.addEventListener('click', () => {
            resolve(true); // resolvemos true solo aquí
            modal.close();
        });
        
        modal.open();
    });
}

}
