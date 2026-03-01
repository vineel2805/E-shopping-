/* ============================================
   SHARED COMPONENTS
   ============================================ */

// Utility: Get base path based on current location
function getBasePath() {
    const href = window.location.href;
    const pathname = window.location.pathname;
    
    // Check if we're in pages directory
    const isInPages = pathname.includes('/pages/') || 
                      pathname.includes('\\pages\\') || 
                      href.includes('/pages/') || 
                      href.includes('\\pages\\') ||
                      href.includes('%5Cpages%5C') ||
                      href.includes('%2Fpages%2F');
    
    return isInPages ? '../' : './';
}

// Utility: Get paths for navigation
function getPaths() {
    const basePath = getBasePath();
    return {
        home: basePath === '../' ? '../index.html' : './index.html',
        products: basePath === '../' ? './products.html' : './pages/products.html',
        cart: basePath === '../' ? './cart.html' : './pages/cart.html',
        product: basePath === '../' ? './product.html' : './pages/product.html'
    };
}

// Make paths globally available
window.getBasePath = getBasePath;
window.getPaths = getPaths;

// Navigation Component with Mobile Support
function createNavigation() {
    const paths = getPaths();
    
    return `
        <!-- Skip to main content link for accessibility -->
        <a href="#main-content" class="skip-link">Skip to main content</a>
        
        <nav class="fixed top-0 left-0 right-0 z-50 bg-[#111111] h-16 border-b border-[rgba(255,255,255,0.06)]" role="navigation" aria-label="Main navigation">
            <div class="max-w-[1440px] mx-auto px-4 md:px-8 h-full flex items-center justify-between">
                <!-- Logo -->
                <div class="flex-shrink-0">
                    <a href="${paths.home}" aria-label="Premium Sneakers - Home">
                        <svg class="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 69 32" aria-hidden="true">
                            <path d="M68.56 4L18.4 25.36Q12.16 28 7.92 28q-4.8 0-6.96-3.36-1.36-2.16-.8-5.48t2.96-7.08q2-3.04 6.56-8-1.6 2.56-2.24 5.28-.88 3.4.4 5.44 1.04 2.08 3.12 2.08 2.24 0 5.04-.72L68.56 4z"/>
                        </svg>
                        <span class="sr-only">Premium Sneakers Home</span>
                    </a>
                </div>
                
                <!-- Desktop Navigation Links -->
                <div class="desktop-nav hidden md:flex items-center gap-8 flex-1 justify-center">
                    <a href="${paths.products}?category=mens" class="nav-link text-white">MEN'S</a>
                    <a href="${paths.products}?category=womens" class="nav-link text-white">WOMEN'S</a>
                    <a href="${paths.products}?category=kids" class="nav-link text-white">KID'S</a>
                    <a href="${paths.products}?category=sale" class="nav-link text-white">SALE</a>
                    <a href="${paths.products}?category=sneakers" class="nav-link text-white">SNEAKERS</a>
                </div>
                
                <!-- Search and Cart -->
                <div class="flex items-center gap-4 flex-shrink-0">
                    <!-- Desktop Search -->
                    <div class="relative search-container hidden md:block">
                        <label for="search-input" class="sr-only">Search products</label>
                        <input 
                            id="search-input"
                            type="search" 
                            placeholder="Search products..." 
                            class="search-input px-4 py-2 rounded-full text-sm text-white placeholder-[rgba(255,255,255,0.5)] w-40 focus:w-64 transition-all duration-300"
                            autocomplete="off"
                            aria-label="Search products"
                        >
                        <svg class="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[rgba(255,255,255,0.5)] pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                        </svg>
                    </div>
                    
                    <!-- Cart Button -->
                    <a href="${paths.cart}" id="cart-button" class="relative p-2 hover:opacity-75 transition-opacity" aria-label="Shopping cart">
                        <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                        </svg>
                        <span id="cart-count" class="absolute -top-1 -right-1 bg-white text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center" style="display: none;" aria-live="polite">0</span>
                    </a>
                    
                    <!-- Mobile Menu Button -->
                    <button class="mobile-menu-btn md:hidden" aria-label="Toggle menu" aria-expanded="false" aria-controls="mobile-nav">
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </div>
        </nav>
        
        <!-- Mobile Navigation -->
        <div id="mobile-nav" class="mobile-nav" role="navigation" aria-label="Mobile navigation">
            <!-- Mobile Search -->
            <div class="search-container mb-6">
                <label for="mobile-search-input" class="sr-only">Search products</label>
                <input 
                    id="mobile-search-input"
                    type="search" 
                    placeholder="Search products..." 
                    class="search-input w-full px-4 py-3 rounded-lg text-white placeholder-[rgba(255,255,255,0.5)]"
                    autocomplete="off"
                >
            </div>
            
            <a href="${paths.products}?category=mens">MEN'S</a>
            <a href="${paths.products}?category=womens">WOMEN'S</a>
            <a href="${paths.products}?category=kids">KID'S</a>
            <a href="${paths.products}?category=sale">SALE</a>
            <a href="${paths.products}?category=sneakers">SNEAKERS</a>
            <a href="${paths.products}">ALL PRODUCTS</a>
        </div>
    `;
}

// Footer Component with Dynamic Year
function createFooter() {
    const currentYear = new Date().getFullYear();
    const paths = getPaths();
    
    return `
        <footer class="bg-[#111111] border-t border-[rgba(255,255,255,0.06)] py-12" role="contentinfo">
            <div class="max-w-[1440px] mx-auto px-4 md:px-8">
                <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div>
                        <h3 class="text-white font-barlow font-semibold mb-4 text-sm tracking-wider">COMPANY</h3>
                        <ul class="space-y-2 text-[rgba(255,255,255,0.75)] text-sm" role="list">
                            <li><a href="#" class="hover:text-white transition">About Us</a></li>
                            <li><a href="#" class="hover:text-white transition">Careers</a></li>
                            <li><a href="#" class="hover:text-white transition">Press</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 class="text-white font-barlow font-semibold mb-4 text-sm tracking-wider">HELP</h3>
                        <ul class="space-y-2 text-[rgba(255,255,255,0.75)] text-sm" role="list">
                            <li><a href="#" class="hover:text-white transition">Contact Us</a></li>
                            <li><a href="#" class="hover:text-white transition">Shipping Info</a></li>
                            <li><a href="#" class="hover:text-white transition">Returns & Exchanges</a></li>
                            <li><a href="#" class="hover:text-white transition">Size Guide</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 class="text-white font-barlow font-semibold mb-4 text-sm tracking-wider">LEGAL</h3>
                        <ul class="space-y-2 text-[rgba(255,255,255,0.75)] text-sm" role="list">
                            <li><a href="#" class="hover:text-white transition">Privacy Policy</a></li>
                            <li><a href="#" class="hover:text-white transition">Terms of Service</a></li>
                            <li><a href="#" class="hover:text-white transition">Cookie Policy</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 class="text-white font-barlow font-semibold mb-4 text-sm tracking-wider">FOLLOW US</h3>
                        <div class="flex flex-wrap gap-4">
                            <a href="#" class="text-[rgba(255,255,255,0.75)] hover:text-white transition" aria-label="Follow us on Instagram">
                                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                            </a>
                            <a href="#" class="text-[rgba(255,255,255,0.75)] hover:text-white transition" aria-label="Follow us on Twitter">
                                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                            </a>
                            <a href="#" class="text-[rgba(255,255,255,0.75)] hover:text-white transition" aria-label="Follow us on Facebook">
                                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                            </a>
                        </div>
                        
                        <!-- Payment Methods -->
                        <div class="mt-6">
                            <p class="text-[rgba(255,255,255,0.5)] text-xs mb-2">Secure Payments</p>
                            <div class="flex gap-2 text-[rgba(255,255,255,0.6)]">
                                <span class="text-xs border border-[rgba(255,255,255,0.2)] px-2 py-1 rounded">VISA</span>
                                <span class="text-xs border border-[rgba(255,255,255,0.2)] px-2 py-1 rounded">MC</span>
                                <span class="text-xs border border-[rgba(255,255,255,0.2)] px-2 py-1 rounded">AMEX</span>
                                <span class="text-xs border border-[rgba(255,255,255,0.2)] px-2 py-1 rounded">PayPal</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="mt-8 pt-8 border-t border-[rgba(255,255,255,0.06)] flex flex-col md:flex-row justify-between items-center gap-4">
                    <p class="text-[rgba(255,255,255,0.6)] text-sm">&copy; ${currentYear} Premium Sneakers. All rights reserved.</p>
                    <div class="flex gap-6 text-[rgba(255,255,255,0.6)] text-sm">
                        <a href="#" class="hover:text-white transition">Accessibility</a>
                        <a href="#" class="hover:text-white transition">Sitemap</a>
                    </div>
                </div>
            </div>
        </footer>
    `;
}

// Toast notification utility
function showToast(message, type = 'success', duration = 3000) {
    // Remove existing toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) existingToast.remove();
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.setAttribute('role', 'alert');
    toast.setAttribute('aria-live', 'polite');
    toast.innerHTML = `
        <div class="flex items-center gap-3">
            ${type === 'success' ? 
                '<svg class="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>' :
                '<svg class="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>'
            }
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    // Trigger animation
    requestAnimationFrame(() => {
        toast.classList.add('show');
    });
    
    // Remove after duration
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

// Make toast globally available
window.showToast = showToast;

// Initialize mobile menu
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const mobileNav = document.getElementById('mobile-nav');
    
    if (!menuBtn || !mobileNav) return;
    
    menuBtn.addEventListener('click', () => {
        const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
        menuBtn.setAttribute('aria-expanded', !isExpanded);
        menuBtn.classList.toggle('active');
        mobileNav.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close menu when clicking a link
    mobileNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menuBtn.classList.remove('active');
            mobileNav.classList.remove('active');
            menuBtn.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
            menuBtn.classList.remove('active');
            mobileNav.classList.remove('active');
            menuBtn.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
    });
}

// Initialize shared components
function initComponents() {
    // Add main content ID for skip link
    const mainContent = document.querySelector('section') || document.querySelector('main');
    if (mainContent && !mainContent.id) {
        mainContent.id = 'main-content';
    }
    
    const navPlaceholder = document.getElementById('navigation');
    if (navPlaceholder) {
        navPlaceholder.innerHTML = createNavigation();
        initMobileMenu();
    }

    const footerPlaceholder = document.getElementById('footer');
    if (footerPlaceholder) {
        footerPlaceholder.innerHTML = createFooter();
    }
}

// Run on DOM load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initComponents);
} else {
    initComponents();
}
