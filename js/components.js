/* ============================================
   SHARED COMPONENTS
   ============================================ */

// Get base path based on current location
function getBasePath() {
    const href = window.location.href;
    const pathname = window.location.pathname;
    
    // Check if we're in pages directory (handle both / and \ separators, and file:// protocol)
    const isInPages = pathname.includes('/pages/') || 
                      pathname.includes('\\pages\\') || 
                      href.includes('/pages/') || 
                      href.includes('\\pages\\') ||
                      href.includes('%5Cpages%5C') || // URL encoded backslash
                      href.includes('%2Fpages%2F');   // URL encoded forward slash
    
    if (isInPages) {
        return '../';
    }
    return './';
}

// Navigation Component
function createNavigation() {
    const basePath = getBasePath();
    // Always use pages/products.html from root, or products.html from pages directory
    const productsPath = basePath === '../' ? './products.html' : './pages/products.html';
    const cartPath = basePath === '../' ? './cart.html' : './pages/cart.html';
    const homePath = basePath === '../' ? '../index.html' : './index.html';
    
    return `
        <nav class="fixed top-0 left-0 right-0 z-50 bg-[#111111] h-16 border-b border-[rgba(255,255,255,0.06)]">
            <div class="max-w-[1440px] mx-auto px-8 h-full flex items-center justify-between">
                <!-- Logo -->
                <div class="flex-shrink-0">
                    <a href="${homePath}">
                        <svg class="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 69 32">
                            <path d="M68.56 4L18.4 25.36Q12.16 28 7.92 28q-4.8 0-6.96-3.36-1.36-2.16-.8-5.48t2.96-7.08q2-3.04 6.56-8-1.6 2.56-2.24 5.28-.88 3.4.4 5.44 1.04 2.08 3.12 2.08 2.24 0 5.04-.72L68.56 4z"/>
                        </svg>
                    </a>
                </div>
                
                <!-- Navigation Links -->
                <div class="flex items-center gap-8 flex-1 justify-center">
                    <a href="${productsPath}?category=mens" class="nav-link text-white">MEN'S</a>
                    <a href="${productsPath}?category=womens" class="nav-link text-white">WOMEN'S</a>
                    <a href="${productsPath}?category=kids" class="nav-link text-white">KID'S</a>
                    <a href="${productsPath}?category=sale" class="nav-link text-white">SALE</a>
                    <a href="${productsPath}?category=sneakers" class="nav-link text-white">SNEAKERS</a>
                </div>
                
                <!-- Search and Cart -->
                <div class="flex items-center gap-4 flex-shrink-0">
                    <div class="relative search-container">
                        <input 
                            id="search-input"
                            type="text" 
                            placeholder="SEARCH" 
                            class="search-input px-4 py-2 rounded-full text-sm text-white placeholder-[rgba(255,255,255,0.5)] w-32 focus:w-64 transition-all duration-300"
                            autocomplete="off"
                        >
                        <svg class="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[rgba(255,255,255,0.5)] pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                        </svg>
                        <!-- Search suggestions will be added here -->
                    </div>
                    <button id="cart-button" class="relative p-2 hover:opacity-75 transition-opacity" aria-label="Shopping cart">
                        <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                        </svg>
                        <span id="cart-count" class="absolute -top-1 -right-1 bg-white text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center" style="display: none;">0</span>
                    </button>
                </div>
            </div>
        </nav>
    `;
}

// Footer Component
function createFooter() {
    return `
        <footer class="bg-[#111111] border-t border-[rgba(255,255,255,0.06)] py-12">
            <div class="max-w-[1440px] mx-auto px-8">
                <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 class="text-white font-barlow font-semibold mb-4 text-sm tracking-wider">COMPANY</h3>
                        <ul class="space-y-2 text-[rgba(255,255,255,0.65)] text-sm">
                            <li><a href="#" class="hover:text-white transition">About Us</a></li>
                            <li><a href="#" class="hover:text-white transition">Careers</a></li>
                            <li><a href="#" class="hover:text-white transition">Press</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 class="text-white font-barlow font-semibold mb-4 text-sm tracking-wider">CUSTOMER SERVICE</h3>
                        <ul class="space-y-2 text-[rgba(255,255,255,0.65)] text-sm">
                            <li><a href="#" class="hover:text-white transition">Contact</a></li>
                            <li><a href="#" class="hover:text-white transition">Shipping</a></li>
                            <li><a href="#" class="hover:text-white transition">Returns</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 class="text-white font-barlow font-semibold mb-4 text-sm tracking-wider">LEGAL</h3>
                        <ul class="space-y-2 text-[rgba(255,255,255,0.65)] text-sm">
                            <li><a href="#" class="hover:text-white transition">Privacy</a></li>
                            <li><a href="#" class="hover:text-white transition">Terms</a></li>
                            <li><a href="#" class="hover:text-white transition">Cookies</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 class="text-white font-barlow font-semibold mb-4 text-sm tracking-wider">FOLLOW US</h3>
                        <div class="flex gap-4">
                            <a href="#" class="text-[rgba(255,255,255,0.65)] hover:text-white transition">Instagram</a>
                            <a href="#" class="text-[rgba(255,255,255,0.65)] hover:text-white transition">Twitter</a>
                            <a href="#" class="text-[rgba(255,255,255,0.65)] hover:text-white transition">Facebook</a>
                        </div>
                    </div>
                </div>
                <div class="mt-8 pt-8 border-t border-[rgba(255,255,255,0.06)] text-center text-[rgba(255,255,255,0.65)] text-sm">
                    <p>&copy; 2024 Premium Sneakers. All rights reserved.</p>
                </div>
            </div>
        </footer>
    `;
}

// Initialize shared components
function initComponents() {
    const navPlaceholder = document.getElementById('navigation');
    if (navPlaceholder) {
        navPlaceholder.innerHTML = createNavigation();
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
