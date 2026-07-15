// ============================================
// ROUTER.JS — Hash-based SPA Router
// ============================================

class Router {
  constructor() {
    this._routes = {};
    this._currentRoute = null;
    this._container = null;
    this._beforeHooks = [];
    window.addEventListener('hashchange', () => this._handleRoute());
  }

  init(containerId) {
    this._container = document.getElementById(containerId);
    this._handleRoute();
  }

  // Register a route
  register(path, renderFn) {
    this._routes[path] = renderFn;
  }

  // Add before-navigation hook
  before(hookFn) {
    this._beforeHooks.push(hookFn);
  }

  // Navigate programmatically
  navigate(path) {
    window.location.hash = path;
  }

  // Get current route info
  getCurrentRoute() {
    const hash = window.location.hash.slice(1) || 'dashboard';
    const parts = hash.split('/');
    return {
      path: parts[0],
      params: parts.slice(1),
      full: hash,
    };
  }

  // Handle route changes
  _handleRoute() {
    const route = this.getCurrentRoute();

    // Run before hooks
    for (const hook of this._beforeHooks) {
      if (hook(route) === false) return;
    }

    const renderFn = this._routes[route.path];
    if (renderFn && this._container) {
      // Fade out current content
      this._container.style.opacity = '0';
      this._container.style.transform = 'translateY(8px)';

      setTimeout(() => {
        this._container.innerHTML = '';
        renderFn(this._container, route.params);
        this._container.style.opacity = '1';
        this._container.style.transform = 'translateY(0)';
        this._container.style.transition = 'opacity 0.25s ease, transform 0.25s ease';

        // Update active nav item
        this._updateNav(route.path);
        this._currentRoute = route.path;

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 100);
    } else if (this._container) {
      // Default to dashboard
      this.navigate('dashboard');
    }
  }

  // Update bottom navigation active state
  _updateNav(path) {
    document.querySelectorAll('.nav-item').forEach(item => {
      const href = item.getAttribute('href')?.replace('#', '');
      item.classList.toggle('active', href === path);
    });
  }
}

export const router = new Router();
