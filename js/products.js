/* ============================================
   PRODUCTS PAGE FUNCTIONALITY - PRODUCTION READY
   ============================================ */

let productFilters = null;
let allProducts = [];
let currentSort = 'default';

document.addEventListener('DOMContentLoaded', () => {
    // Get category from URL
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    const search = urlParams.get('search');
    
    // Update page title and breadcrumb
    if (category) {
        const pageTitle = document.getElementById('page-title');
        const breadcrumb = document.getElementById('breadcrumb-category');
        if (pageTitle || breadcrumb) {
            const categoryNames = {
                'mens': "MEN'S",
                'womens': "WOMEN'S",
                'kids': "KID'S",
                'sale': 'SALE',
                'sneakers': 'SNEAKERS',
                'apparel': 'APPAREL',
                'accessories': 'ACCESSORIES',
                'equipment': 'EQUIPMENT'
            };
            const categoryName = categoryNames[category] || category.toUpperCase();
            if (pageTitle) pageTitle.textContent = categoryName;
            if (breadcrumb) breadcrumb.textContent = categoryName;
        }
    }
    
    // Initialize filters
    productFilters = new ProductFilters();
    
    // Load products
    loadProducts(category, search);
    
    // Sort functionality
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            sortProducts(e.target.value);
        });
    }
    
    // Listen for filter changes
    document.addEventListener('productsFiltered', (e) => {
        const filtered = e.detail.products;
        productManager.products = filtered;
        productManager.renderProducts('products-container');
        updateProductCount(filtered.length);
        updateFilterCount();
        checkNoResults(filtered.length);
    });
    
    // Clear filters button
    const clearFiltersBtn = document.getElementById('clear-filters-btn');
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', () => {
            if (productFilters) {
                productFilters.clearFilters();
            }
        });
    }
    
    // Mobile filter toggle functionality
    initMobileFilters();
});

function initMobileFilters() {
    const filterToggle = document.getElementById('mobile-filter-toggle');
    const filterAside = document.getElementById('filter-aside');
    const filterOverlay = document.getElementById('filter-overlay');
    const closeFilters = document.getElementById('close-filters');
    
    if (!filterToggle || !filterAside) return;
    
    const openFilters = () => {
        filterAside.classList.add('translate-x-0');
        filterAside.classList.remove('-translate-x-full');
        if (filterOverlay) filterOverlay.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    };
    
    const closeFiltersPanel = () => {
        filterAside.classList.remove('translate-x-0');
        filterAside.classList.add('-translate-x-full');
        if (filterOverlay) filterOverlay.classList.add('hidden');
        document.body.style.overflow = '';
    };
    
    filterToggle.addEventListener('click', openFilters);
    
    if (closeFilters) {
        closeFilters.addEventListener('click', closeFiltersPanel);
    }
    
    if (filterOverlay) {
        filterOverlay.addEventListener('click', closeFiltersPanel);
    }
    
    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !filterAside.classList.contains('-translate-x-full')) {
            closeFiltersPanel();
        }
    });
}

async function loadProducts(category, search) {
    // Show loading state
    const loadingContainer = document.getElementById('products-loading');
    const productsContainer = document.getElementById('products-container');
    const noResults = document.getElementById('no-results');
    
    if (window.Placeholders && loadingContainer) {
        loadingContainer.innerHTML = Array(6).fill(0).map(() => window.Placeholders.createSkeletonLoader('card')).join('');
        loadingContainer.style.display = 'grid';
        if (productsContainer) productsContainer.style.display = 'none';
        if (noResults) noResults.classList.add('hidden');
    }
    
    // Determine correct path to products.json
    const path = window.location.pathname;
    const dataPath = (path.includes('/pages/') || path.includes('\\pages\\')) ? '../data/products.json' : './data/products.json';
    
    try {
        const response = await fetch(dataPath);
        let products = await response.json();
        
        allProducts = products;
        
        // Filter by category
        if (category) {
            if (category === 'sneakers') {
                products = products.filter(p => p.category === 'sneakers');
            } else if (category === 'womens') {
                products = products.filter(p => p.category === 'womens');
            } else if (category === 'kids') {
                products = products.filter(p => p.category === 'kids');
            } else if (category === 'mens') {
                // Men's includes sneakers, apparel, accessories, equipment
                products = products.filter(p => 
                    p.category === 'sneakers' || 
                    p.category === 'apparel' || 
                    p.category === 'accessories' || 
                    p.category === 'equipment' ||
                    !p.category
                );
            } else if (category === 'sale') {
                products = products.filter(p => p.price < 100);
            } else if (category === 'apparel') {
                products = products.filter(p => p.category === 'apparel');
            } else if (category === 'accessories') {
                products = products.filter(p => p.category === 'accessories');
            } else if (category === 'equipment') {
                products = products.filter(p => p.category === 'equipment');
            }
        }
        
        // Filter by search
        if (search) {
            products = products.filter(p => 
                p.name.toLowerCase().includes(search.toLowerCase()) ||
                p.description?.toLowerCase().includes(search.toLowerCase())
            );
            if (productFilters) {
                productFilters.setSearch(search);
            }
        }
        
        // Initialize filters with filtered products
        if (productFilters) {
            productFilters.init(products);
        }
        
        // Store products for sorting
        window.currentProducts = products;
        
        // Hide loading, show products
        if (loadingContainer) {
            loadingContainer.style.display = 'none';
        }
        if (productsContainer) {
            productsContainer.style.display = 'grid';
        }
        
        // Apply initial sort
        sortProducts(currentSort);
        
        // Update counts
        updateProductCount(products.length);
        checkNoResults(products.length);
    } catch (error) {
        console.error('Error loading products:', error);
        if (loadingContainer) loadingContainer.style.display = 'none';
        if (productsContainer) {
            productsContainer.style.display = 'grid';
            if (window.Placeholders) {
                productsContainer.innerHTML = window.Placeholders.createEmptyState('products', 'Failed to load products', 'Try Again', './products.html');
            }
        }
    }
}

function updateProductCount(count) {
    const countElement = document.getElementById('product-count');
    if (countElement) {
        countElement.textContent = `${count} ${count === 1 ? 'product' : 'products'} found`;
    }
}

function updateFilterCount() {
    const filterCount = document.getElementById('filter-count');
    if (filterCount && productFilters) {
        const count = productFilters.getActiveFilterCount();
        filterCount.textContent = count > 0 ? `(${count})` : '';
    }
}

function checkNoResults(count) {
    const noResults = document.getElementById('no-results');
    const productsContainer = document.getElementById('products-container');
    
    if (noResults && productsContainer) {
        if (count === 0) {
            noResults.classList.remove('hidden');
            productsContainer.style.display = 'none';
        } else {
            noResults.classList.add('hidden');
            productsContainer.style.display = 'grid';
        }
    }
}

function sortProducts(sortBy) {
    let productsToSort = [];
    
    // Use filtered products if filters are active
    if (productFilters && productFilters.getFilteredProducts().length > 0) {
        productsToSort = [...productFilters.getFilteredProducts()];
    } else if (window.currentProducts) {
        productsToSort = [...window.currentProducts];
    } else {
        return;
    }
    
    let sorted = [...productsToSort];
    
    switch (sortBy) {
        case 'price-low':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            sorted.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'rating':
            sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
            break;
        case 'newest':
            sorted.sort((a, b) => b.id - a.id);
            break;
        default:
            // Featured first, then by ID
            sorted.sort((a, b) => {
                if (a.featured && !b.featured) return -1;
                if (!a.featured && b.featured) return 1;
                return b.id - a.id;
            });
            break;
    }
    
    productManager.products = sorted;
    productManager.renderProducts('products-container');
    updateProductCount(sorted.length);
}
