// Login View
import { Form } from '../components/Form.js';
import { Toast } from '../components/Toast.js';
import { UsersModel } from '../models/Storage.js';
import { AuthService } from '../services/AuthService.js';
import { validateEmail } from '../utils/helpers.js';

export class LoginView {
    constructor(router) {
        this.router = router;
        this.usersModel = new UsersModel();
    }

    render() {
        const container = document.createElement('div');
        container.className = 'auth-container';

        const card = document.createElement('div');
        card.className = 'auth-card';

        const header = document.createElement('div');
        header.className = 'auth-header';
        header.innerHTML = `
           <div class="auth-logo">G.A</div>
           <h1 class="auth-title">Bienvenido a GestiónApp</h1>
           <p class="auth-subtitle">Inicia sesión para gestionar tus gastos y pagos</p>

        `;

        card.appendChild(header);

        // Login form
        const form = new Form({
            fields: [
                {
                    name: 'email',
                    label: 'Correo',
                    // label: 'Email',
                    type: 'email',
                    placeholder: 'admin@example.com',
                    required: true,
                    validate: (value) => {
                        if (!validateEmail(value)) {
                            return 'Please enter a valid email';
                        }
                        return null;
                    }
                },
                {
                    name: 'password',
                    // label: 'Password',
                    label: 'Contraseña',
                    type: 'password',
                    placeholder: 'Enter your password',
                    required: true
                }
            ],
            submitText: 'Iniciar Sesión',
            // submitText: 'Sign In',
            onSubmit: (data) => {
                this.handleLogin(data);
            }
        });

        card.appendChild(form.render());

        // Demo credentials info
        const demoInfo = document.createElement('div');
        demoInfo.className = 'alert alert-info';
        demoInfo.style.marginTop = '1rem';
        demoInfo.innerHTML = `
            <strong>Demo Credentials:</strong><br>
            Email: admin@example.com<br>
            Password: admin123
        `;
        card.appendChild(demoInfo);

        container.appendChild(card);

        return container;
    }

    handleLogin(data) {
        const user = this.usersModel.authenticate(data.email, data.password);

        if (user) {
            AuthService.login(user);
            // Toast.success('Login successful!');
            Toast.success('¡Inicio de sesión correcto!');

            // Reload to show authenticated app
            setTimeout(() => {
                window.location.reload();
            }, 500);
        } else {
            Toast.error('Correo O Contraseña Invalida');
            // Toast.error('Invalid email or password');
        }
    }
}
