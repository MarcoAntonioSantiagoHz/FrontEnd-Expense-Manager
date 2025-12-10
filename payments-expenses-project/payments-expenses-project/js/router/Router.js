// Router
export class Router {
    constructor() {
        this.routes = {};
        this.currentRoute = null;
        this.beforeEach = null;
    }

    register(path, handler) {
        this.routes[path] = handler;
    }

    navigate(path, params = {}) {
        // Call beforeEach guard if set
        if (this.beforeEach) {
            const canNavigate = this.beforeEach(path, this.currentRoute);
            if (!canNavigate) {
                return;
            }
        }

        const handler = this.routes[path];
        if (handler) {
            this.currentRoute = path;
            window.history.pushState({ path }, '', `#${path}`);
            handler(params);
        } else {
            console.error(`Route not found: ${path}`);
            this.navigate('/dashboard');
        }
    }

    init() {
        // Handle browser back/forward
        window.addEventListener('popstate', (e) => {
            if (e.state && e.state.path) {
                const handler = this.routes[e.state.path];
                if (handler) {
                    this.currentRoute = e.state.path;
                    handler();
                }
            }
        });

        // Handle initial load
        const hash = window.location.hash.slice(1);
        if (hash && this.routes[hash]) {
            this.navigate(hash);
        } else {
            this.navigate('/dashboard');
        }
    }

    setBeforeEach(callback) {
        this.beforeEach = callback;
    }
}
