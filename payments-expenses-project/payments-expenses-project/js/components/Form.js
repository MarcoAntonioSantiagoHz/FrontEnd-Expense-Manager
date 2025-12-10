// Form Component
export class Form {
    constructor(options = {}) {
        this.fields = options.fields || [];
        this.onSubmit = options.onSubmit || null;
        this.submitText = options.submitText || 'Submit';
        this.cancelText = options.cancelText || 'Cancel';
        this.onCancel = options.onCancel || null;
        this.initialData = options.initialData || {};
    }

    render() {
        const form = document.createElement('form');
        form.className = 'form';
        
        this.fields.forEach(field => {
            const formGroup = document.createElement('div');
            formGroup.className = 'form-group';
            
            // Label
            if (field.label) {
                const label = document.createElement('label');
                label.className = 'form-label';
                if (field.required) {
                    label.classList.add('required');
                }
                label.textContent = field.label;
                label.setAttribute('for', field.name);
                formGroup.appendChild(label);
            }
            
            // Input
            let input;
            
            if (field.type === 'textarea') {
                input = document.createElement('textarea');
                input.className = 'form-textarea';
            } else if (field.type === 'select') {
                input = document.createElement('select');
                input.className = 'form-select';
                
                const defaultOption = document.createElement('option');
                defaultOption.value = '';
                defaultOption.textContent = field.placeholder || 'Select...';
                input.appendChild(defaultOption);
                
                if (field.options) {
                    field.options.forEach(opt => {
                        const option = document.createElement('option');
                        option.value = opt.value;
                        option.textContent = opt.label;
                        input.appendChild(option);
                    });
                }
            } else {
                input = document.createElement('input');
                input.className = 'form-input';
                input.type = field.type || 'text';
            }
            
            input.name = field.name;
            input.id = field.name;
            
            if (field.placeholder) {
                input.placeholder = field.placeholder;
            }
            
            if (field.required) {
                input.required = true;
            }
            
            if (this.initialData[field.name] !== undefined) {
                input.value = this.initialData[field.name];
            }
            
            formGroup.appendChild(input);
            
            // Hint
            if (field.hint) {
                const hint = document.createElement('div');
                hint.className = 'form-hint';
                hint.textContent = field.hint;
                formGroup.appendChild(hint);
            }
            
            // Error container
            const error = document.createElement('div');
            error.className = 'form-error';
            error.id = `${field.name}-error`;
            formGroup.appendChild(error);
            
            form.appendChild(formGroup);
        });
        
        // Buttons
        const buttonGroup = document.createElement('div');
        buttonGroup.className = 'form-group';
        buttonGroup.style.display = 'flex';
        buttonGroup.style.gap = '1rem';
        buttonGroup.style.justifyContent = 'flex-end';
        
        if (this.onCancel) {
            const cancelBtn = document.createElement('button');
            cancelBtn.type = 'button';
            cancelBtn.className = 'btn btn-secondary';
            cancelBtn.textContent = this.cancelText;
            cancelBtn.addEventListener('click', this.onCancel);
            buttonGroup.appendChild(cancelBtn);
        }
        
        const submitBtn = document.createElement('button');
        submitBtn.type = 'submit';
        submitBtn.className = 'btn btn-primary';
        submitBtn.textContent = this.submitText;
        buttonGroup.appendChild(submitBtn);
        
        form.appendChild(buttonGroup);
        
        // Submit handler
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Clear previous errors
            form.querySelectorAll('.form-error').forEach(el => el.textContent = '');
            form.querySelectorAll('.form-input, .form-select, .form-textarea').forEach(el => {
                el.style.borderColor = '';
            });
            
            // Get form data
            const formData = new FormData(form);
            const data = {};
            
            for (let [key, value] of formData.entries()) {
                data[key] = value;
            }
            
            // Validate
            let isValid = true;
            
            this.fields.forEach(field => {
                if (field.required && !data[field.name]) {
                    isValid = false;
                    const errorEl = document.getElementById(`${field.name}-error`);
                    errorEl.textContent = `${field.label} is required`;
                    form.querySelector(`[name="${field.name}"]`).style.borderColor = 'var(--color-danger)';
                }
                
                if (field.validate) {
                    const error = field.validate(data[field.name]);
                    if (error) {
                        isValid = false;
                        const errorEl = document.getElementById(`${field.name}-error`);
                        errorEl.textContent = error;
                        form.querySelector(`[name="${field.name}"]`).style.borderColor = 'var(--color-danger)';
                    }
                }
            });
            
            if (isValid && this.onSubmit) {
                this.onSubmit(data);
            }
        });
        
        return form;
    }
}
