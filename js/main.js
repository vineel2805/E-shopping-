/* ============================================
   E-COMMERCE APPLICATION - MAIN JAVASCRIPT
   ============================================ */

// ============================================
// CART MANAGEMENT
// ============================================
class Cart {
    constructor() {
        this.items = this.loadCart();
        this.updateCartUI();
    }

    loadCart() {
        const saved = localStorage.getItem('cart');
        return saved ? JSON.parse(saved) : [];
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.items));
        this.updateCartUI();
    }

    addItem(product) {
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({ ...product, quantity: 1 });
        }
        
        this.saveCart();
        this.showNotification('Added to cart');
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCart();
    }

    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            if (quantity <= 0) {
                this.removeItem(productId);
            } else {
                item.quantity = quantity;
                this.saveCart();
            }
        }
    }

    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getItemCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }

    updateCartUI() {
        const cartCount = document.getElementById('cart-count');
        if (cartCount) {
            const count = this.getItemCount();
            cartCount.textContent = count;
            cartCount.style.display = count > 0 ? 'flex' : 'none';
        }
    }

    showNotification(message, type = 'success') {
        // Use the global toast notification system
        if (window.showToast) {
            window.showToast(message, type);
        } else {
            // Fallback for when components.js hasn't loaded yet
            console.log(message);
        }
    }
}

// Initialize cart
const cart = new Cart();

// ============================================
// PRODUCT MANAGEMENT
// ============================================
class ProductManager {
    constructor() {
        this.products = [];
        this.loadProducts();
    }

    async loadProducts() {
        // Show loading state
        if (window.Placeholders) {
            window.Placeholders.showLoading('products-container', 'card', 3);
        }
        
        // Determine correct path to products.json
        const path = window.location.pathname;
        const dataPath = (path.includes('/pages/') || path.includes('\\pages\\')) ? '../data/products.json' : './data/products.json';
        
        try {
            const response = await fetch(dataPath);
            this.products = await response.json();
            this.renderProducts();
        } catch (error) {
            console.error('Error loading products:', error);
            // Fallback to hardcoded products if JSON fails
            this.products = this.getDefaultProducts();
            this.renderProducts();
        }
    }

    getHighResImage(product) {
        const img = product.image || product.heroImage || '';
        if (!img) return window.Placeholders ? window.Placeholders.getPlaceholderImage(600, 600, product.name) : '';
        return img.replace(/w=\d+/i, 'w=600').replace(/h=\d+/i, 'h=600').replace(/q=\d+/i, 'q=95');
    }

    getDefaultProducts() {
        return [
            {
                id: 1,
                name: 'NIKE AIR FORCE 01',
                price: 160,
                image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=120&h=120&fit=crop&q=90',
                rating: 5,
                bgColor: '#2a1f1a',
                category: 'sneakers'
            },
            {
                id: 2,
                name: 'NIKE AIR FORCE 01',
                price: 160,
                image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=120&h=120&fit=crop&q=90',
                rating: 5,
                bgColor: '#161616',
                category: 'sneakers'
            },
            {
                id: 3,
                name: 'NIKE AIR FORCE 01',
                price: 160,
                image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=120&h=120&fit=crop&q=90',
                rating: 5,
                bgColor: '#16202a',
                category: 'sneakers'
            }
        ];
    }

    renderProducts(containerId = 'products-container') {
        const container = document.getElementById(containerId);
        if (!container) return;

        const isHomepage = !window.location.pathname.includes('/pages/') && 
            (window.location.pathname.endsWith('/') || window.location.pathname.endsWith('index.html') || window.location.pathname === '');
        const productsToShow = isHomepage ? this.products.filter(p => p.featured).slice(0, 6) : this.products;
        const displayProducts = productsToShow.length > 0 ? productsToShow : this.products.slice(0, 6);

        if (this.products.length === 0) {
            if (window.Placeholders) {
                container.innerHTML = window.Placeholders.createEmptyState('products', 'No products found', 'Browse All', './products.html');
            } else {
                container.innerHTML = '<div class="text-center py-12"><p class="text-[rgba(255,255,255,0.65)]">No products available</p></div>';
            }
            return;
        }

        container.innerHTML = displayProducts.map(product => this.createProductCard(product)).join('');
        
        // Initialize placeholder images
        if (window.Placeholders) {
            window.Placeholders.initPlaceholderImages();
        }
        
        // Re-attach event listeners
        this.attachProductListeners();
    }

    createProductCard(product) {
        const stars = Array(product.rating || 0).fill(0).map(() => 
            '<svg class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>'
        ).join('');
        
        // Determine card type based on background color
        let cardType = 'neutral';
        if (product.bgColor === '#2a1f1a') cardType = 'warm';
        else if (product.bgColor === '#16202a') cardType = 'blue';
        
        // Category badge
        const categoryBadge = product.category ? `
            <span class="product-category-badge">${product.category.toUpperCase()}</span>
        ` : '';
        
        // Stock status
        const stockStatus = product.inStock !== false ? '' : `
            <span class="product-out-of-stock">OUT OF STOCK</span>
        `;
        
        // Use global path utility
        const paths = window.getPaths ? window.getPaths() : { product: './pages/product.html' };
        const productPath = paths.product;
        
        // Color swatches with actual colors
        const colorSwatches = product.colors && product.colors.length > 0 ? `
            <div class="flex items-center gap-2 mb-3">
                <span class="text-[rgba(255,255,255,0.5)] text-xs">Colors:</span>
                <div class="flex gap-1">
                    ${product.colors.slice(0, 4).map(color => `
                        <div class="color-swatch" data-color="${color}" title="${color}"></div>
                    `).join('')}
                    ${product.colors.length > 4 ? `<span class="text-[rgba(255,255,255,0.5)] text-xs">+${product.colors.length - 4}</span>` : ''}
                </div>
            </div>
        ` : '';
        
        return `
            <article class="product-card-enhanced p-6 flex flex-col relative group" 
                     data-product-id="${product.id}" 
                     data-card-type="${cardType}"
                     data-category="${product.category || ''}"
                     role="article"
                     aria-label="${product.name}, $${product.price}">
                <!-- Product Image -->
                <div class="relative mb-4 overflow-hidden rounded-xl">
                    <a href="${productPath}?id=${product.id}" class="block" aria-label="View ${product.name} details">
                        <div class="aspect-square bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.15)] product-image-container">
                            <img src="${this.getHighResImage(product)}" 
                                 alt="${product.name}" 
                                 class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 product-card-img"
                                 loading="lazy"
                                 onerror="this.src='${window.Placeholders ? window.Placeholders.getPlaceholderImage(600, 600, product.name) : ''}'">
                        </div>
                    </a>
                    ${categoryBadge}
                    ${stockStatus}
                    <!-- Quick Add Button - Inside image container for correct positioning -->
                    <button class="product-quick-add-btn add-to-cart-btn opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${product.inStock === false ? 'hidden' : ''}" 
                            data-product-id="${product.id}" 
                            aria-label="Add ${product.name} to cart"
                            ${product.inStock === false ? 'disabled' : ''}>
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                        </svg>
                    </button>
                </div>
                
                <!-- Product Info -->
                <div class="flex-1 flex flex-col">
                    <a href="${productPath}?id=${product.id}" class="block tooltip-trigger relative">
                        <h3 class="text-white font-barlow font-semibold text-base mb-2 line-clamp-2 min-h-[3rem] hover:text-[rgba(255,255,255,0.8)] transition">${product.name}</h3>
                        <span class="tooltip">${product.name}</span>
                    </a>
                    <div class="flex items-center justify-between mb-2">
                        <p class="text-white font-barlow font-bold text-xl">$${product.price}</p>
                        ${product.rating ? `<div class="flex items-center gap-1" role="img" aria-label="${product.rating} out of 5 stars">${stars}</div>` : ''}
                    </div>
                    ${colorSwatches}
                </div>
            </article>
        `;
    }

    attachProductListeners() {
        document.querySelectorAll('.add-to-cart-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const productId = parseInt(button.getAttribute('data-product-id'));
                const product = this.products.find(p => p.id === productId);
                if (product) {
                    cart.addItem(product);
                }
            });
        });

        // Make product cards clickable
        document.querySelectorAll('.product-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.add-to-cart-btn')) {
                    const productId = parseInt(card.getAttribute('data-product-id'));
                    const path = window.location.pathname;
                    const basePath = (path.includes('/pages/') || path.includes('\\pages\\')) ? './product.html' : './pages/product.html';
                    window.location.href = `${basePath}?id=${productId}`;
                }
            });
        });
    }

    getProductById(id) {
        return this.products.find(p => p.id === parseInt(id));
    }
}

// Initialize product manager
const productManager = new ProductManager();

// ============================================
// SEARCH FUNCTIONALITY
// ============================================
function initSearch() {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        if (query.length > 2) {
            // Implement search logic
            console.log('Searching for:', query);
        }
    });

    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const query = e.target.value;
            const path = window.location.pathname;
            const basePath = (path.includes('/pages/') || path.includes('\\pages\\')) ? './products.html' : './pages/products.html';
            window.location.href = `${basePath}?search=${encodeURIComponent(query)}`;
        }
    });
}

// ============================================
// NAVIGATION
// ============================================
function initNavigation() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Cart button click
    const cartButton = document.getElementById('cart-button');
    if (cartButton) {
        cartButton.addEventListener('click', () => {
            const path = window.location.pathname;
            const basePath = (path.includes('/pages/') || path.includes('\\pages\\')) ? './cart.html' : './pages/cart.html';
            window.location.href = basePath;
        });
    }
}

// ============================================
// KEYBOARD NAVIGATION
// ============================================
function initKeyboardNavigation() {
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });

    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });
}

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initSearch();
    initNavigation();
    initKeyboardNavigation();
    
    // Update cart UI on page load
    cart.updateCartUI();
});

// Export for use in other files
window.Cart = Cart;
window.ProductManager = ProductManager;
window.cart = cart;
window.productManager = productManager;
