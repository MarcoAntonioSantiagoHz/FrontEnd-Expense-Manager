// Layout Component
import { AuthService } from '../services/AuthService.js';
import { getInitials } from '../utils/helpers.js';

export class Layout {
    constructor(router) {
        this.router = router;
        this.currentUser = AuthService.getCurrentUser();
        this.isSidebarOpen = true;
    }

    render() {
        const container = document.createElement('div');
        container.className = 'app-container';

        // Sidebar
        const sidebar = this.renderSidebar();
        container.appendChild(sidebar);

        // Main content area
        const mainContent = document.createElement('div');
        mainContent.className = 'main-content';
        mainContent.id = 'main-content';

        // Topbar
        const topbar = this.renderTopbar();
        mainContent.appendChild(topbar);

        // Page content (will be replaced by views)
        const pageContent = document.createElement('div');
        pageContent.className = 'page-content';
        pageContent.id = 'page-content';
        mainContent.appendChild(pageContent);

        container.appendChild(mainContent);

        return container;
    }

    renderSidebar() {
        const sidebar = document.createElement('aside');
        sidebar.className = 'sidebar';
        sidebar.id = 'sidebar';

        // Sidebar header
        const header = document.createElement('div');
        header.className = 'sidebar-header';
        header.innerHTML = `
            <div class="sidebar-logo">GA</div>
            <h2 class="sidebar-title">Gestión App</h2>

        `;

        // Sidebar navigation
        const nav = document.createElement('nav');
        nav.className = 'sidebar-nav';

        const menuItems = [
            {
                section: 'Main',
                items: [
                    // { icon: '📊', label: 'Dashboard', path: '/dashboard' },
                    // { icon: '💰', label: 'Expenses', path: '/expenses' },
                    // { icon: '💳', label: 'Payments', path: '/payments' },
                    // { icon: '🏦', label: 'Bank Accounts', path: '/accounts' }
                    { icon: '📊', label: 'Panel Principal', path: '/dashboard' },
                    { icon: '🏦', label: 'Cuentas Bancarias', path: '/accounts' },
                    { icon: '💰', label: 'Gastos', path: '/expenses' },
                    { icon: '💳', label: 'Pagos', path: '/payments' },

                ]
            },
            {
                section: 'Management',
                items: [
                    // { icon: '👥', label: 'Users', path: '/users' }
                    { icon: '👥', label: 'Admin', path: '/users' }
                ]
            }
        ];

        menuItems.forEach(section => {
            const sectionDiv = document.createElement('div');
            sectionDiv.className = 'nav-section';

            const sectionTitle = document.createElement('div');
            sectionTitle.className = 'nav-section-title';
            sectionTitle.textContent = section.section;
            sectionDiv.appendChild(sectionTitle);

            section.items.forEach(item => {
                const navItem = document.createElement('div');
                navItem.className = 'nav-item';
                navItem.innerHTML = `
                    <span class="nav-icon">${item.icon}</span>
                    <span>${item.label}</span>
                `;
                navItem.addEventListener('click', () => {
                    this.router.navigate(item.path);
                    this.setActiveNavItem(item.path);

                    // Close sidebar on mobile
                    if (window.innerWidth <= 768) {
                        this.toggleSidebar();
                    }
                });
                sectionDiv.appendChild(navItem);
            });

            nav.appendChild(sectionDiv);
        });

        // Sidebar footer
        const footer = document.createElement('div');
        footer.className = 'sidebar-footer';
        footer.innerHTML = `
            <div class="nav-item" id="logout-btn">
                <span class="nav-icon">🚪</span>
                <span>Cerrar Sesión</span>
            </div>
        `;

        sidebar.appendChild(header);
        sidebar.appendChild(nav);
        sidebar.appendChild(footer);

        // Logout handler
        setTimeout(() => {
            document.getElementById('logout-btn').addEventListener('click', () => {
                AuthService.logout();
                window.location.reload();
            });
        }, 0);

        return sidebar;
    }

    renderTopbar() {
        const topbar = document.createElement('div');
        topbar.className = 'topbar';

        const leftSide = document.createElement('div');
        leftSide.className = 'topbar-left';
        leftSide.innerHTML = `
            <button class="menu-toggle" id="menu-toggle">☰</button>
            <h1 class="page-title" id="page-title">Dashboard</h1>
        `;

        const rightSide = document.createElement('div');
        rightSide.className = 'topbar-right';

        const userMenu = document.createElement('div');
        userMenu.className = 'user-menu';
        userMenu.innerHTML = `
            <div class="user-avatar">${getInitials(this.currentUser.name)}</div>
            <div class="user-info">
                <div class="user-name">${this.currentUser.name}</div>
                <div class="user-role">${this.currentUser.role}</div>
            </div>
        `;

        rightSide.appendChild(userMenu);

        topbar.appendChild(leftSide);
        topbar.appendChild(rightSide);

        // Menu toggle handler
        setTimeout(() => {
            document.getElementById('menu-toggle').addEventListener('click', () => {
                this.toggleSidebar();
            });
        }, 0);

        return topbar;
    }

    setPageTitle(title) {
        const titleEl = document.getElementById('page-title');
        if (titleEl) {
            titleEl.textContent = title;
        }
    }

    setActiveNavItem(path) {
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.classList.remove('active');
        });

        const activeItem = Array.from(navItems).find(item => {
            const span = item.querySelector('span:last-child');
            const itemPath = this.getPathFromLabel(span?.textContent);
            return itemPath === path;
        });

        if (activeItem) {
            activeItem.classList.add('active');
        }
    }

    getPathFromLabel(label) {
        const pathMap = {
            'Dashboard': '/dashboard',
            'Expenses': '/expenses',
            'Payments': '/payments',
            'Bank Accounts': '/accounts',
            'Users': '/users'
        };
        return pathMap[label] || '/dashboard';
    }

    toggleSidebar() {
        const sidebar = document.getElementById('sidebar');
        const mainContent = document.getElementById('main-content');

        if (window.innerWidth <= 768) {
            sidebar.classList.toggle('open');
        } else {
            sidebar.classList.toggle('collapsed');
            mainContent.classList.toggle('full-width');
        }

        this.isSidebarOpen = !this.isSidebarOpen;
    }
}
