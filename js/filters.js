/* ============================================
   ADVANCED FILTERING SYSTEM
   ============================================ */

class ProductFilters {
    constructor() {
        this.filters = {
            category: null,
            priceRange: null,
            rating: null,
            inStock: true,
            search: null
        };
        this.allProducts = [];
        this.filteredProducts = [];
    }

    init(products) {
        this.allProducts = products;
        this.filteredProducts = products;
        this.renderFilters();
        this.attachFilterListeners();
    }

    renderFilters() {
        const filterContainer = document.getElementById('filter-sidebar');
        if (!filterContainer) return;

        // Get unique categories
        const categories = [...new Set(this.allProducts.map(p => p.category))].filter(Boolean);
        
        // Get price ranges
        const prices = this.allProducts.map(p => p.price);
        const minPrice = Math.min(...prices);
        const maxPrice = Math.max(...prices);

        filterContainer.innerHTML = `
            <div class="space-y-6">
                <!-- Category Filter -->
                <div>
                    <h3 class="text-white font-barlow font-semibold text-sm mb-4 tracking-wider">CATEGORY</h3>
                    <div class="space-y-2">
                        <label class="filter-option flex items-center gap-2 cursor-pointer">
                            <input type="radio" name="category" value="" class="category-filter" checked>
                            <span class="text-[rgba(255,255,255,0.65)] text-sm">All Categories</span>
                        </label>
                        ${categories.map(cat => `
                            <label class="filter-option flex items-center gap-2 cursor-pointer">
                                <input type="radio" name="category" value="${cat}" class="category-filter">
                                <span class="text-[rgba(255,255,255,0.65)] text-sm capitalize">${cat}</span>
                            </label>
                        `).join('')}
                    </div>
                </div>

                <!-- Price Range Filter -->
                <div>
                    <h3 class="text-white font-barlow font-semibold text-sm mb-4 tracking-wider">PRICE RANGE</h3>
                    <div class="space-y-2">
                        <label class="filter-option flex items-center gap-2 cursor-pointer">
                            <input type="radio" name="priceRange" value="" class="price-filter" checked>
                            <span class="text-[rgba(255,255,255,0.65)] text-sm">All Prices</span>
                        </label>
                        <label class="filter-option flex items-center gap-2 cursor-pointer">
                            <input type="radio" name="priceRange" value="0-50" class="price-filter">
                            <span class="text-[rgba(255,255,255,0.65)] text-sm">$0 - $50</span>
                        </label>
                        <label class="filter-option flex items-center gap-2 cursor-pointer">
                            <input type="radio" name="priceRange" value="50-100" class="price-filter">
                            <span class="text-[rgba(255,255,255,0.65)] text-sm">$50 - $100</span>
                        </label>
                        <label class="filter-option flex items-center gap-2 cursor-pointer">
                            <input type="radio" name="priceRange" value="100-150" class="price-filter">
                            <span class="text-[rgba(255,255,255,0.65)] text-sm">$100 - $150</span>
                        </label>
                        <label class="filter-option flex items-center gap-2 cursor-pointer">
                            <input type="radio" name="priceRange" value="150+" class="price-filter">
                            <span class="text-[rgba(255,255,255,0.65)] text-sm">$150+</span>
                        </label>
                    </div>
                </div>

                <!-- Rating Filter -->
                <div>
                    <h3 class="text-white font-barlow font-semibold text-sm mb-4 tracking-wider">RATING</h3>
                    <div class="space-y-2">
                        <label class="filter-option flex items-center gap-2 cursor-pointer">
                            <input type="radio" name="rating" value="" class="rating-filter" checked>
                            <span class="text-[rgba(255,255,255,0.65)] text-sm">All Ratings</span>
                        </label>
                        ${[5, 4, 3].map(rating => `
                            <label class="filter-option flex items-center gap-2 cursor-pointer">
                                <input type="radio" name="rating" value="${rating}" class="rating-filter">
                                <span class="text-[rgba(255,255,255,0.65)] text-sm flex items-center gap-1">
                                    ${'★'.repeat(rating)} ${rating}+ Stars
                                </span>
                            </label>
                        `).join('')}
                    </div>
                </div>

                <!-- Stock Filter -->
                <div>
                    <label class="filter-option flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" id="in-stock-filter" checked class="stock-filter">
                        <span class="text-[rgba(255,255,255,0.65)] text-sm">In Stock Only</span>
                    </label>
                </div>

                <!-- Clear Filters -->
                <button id="clear-filters" class="w-full btn-secondary text-sm py-2">
                    CLEAR FILTERS
                </button>
            </div>
        `;
    }

    attachFilterListeners() {
        // Category filter
        document.querySelectorAll('.category-filter').forEach(radio => {
            radio.addEventListener('change', () => {
                this.filters.category = radio.value || null;
                this.applyFilters();
            });
        });

        // Price filter
        document.querySelectorAll('.price-filter').forEach(radio => {
            radio.addEventListener('change', () => {
                this.filters.priceRange = radio.value || null;
                this.applyFilters();
            });
        });

        // Rating filter
        document.querySelectorAll('.rating-filter').forEach(radio => {
            radio.addEventListener('change', () => {
                this.filters.rating = radio.value ? parseInt(radio.value) : null;
                this.applyFilters();
            });
        });

        // Stock filter
        const stockFilter = document.getElementById('in-stock-filter');
        if (stockFilter) {
            stockFilter.addEventListener('change', () => {
                this.filters.inStock = stockFilter.checked;
                this.applyFilters();
            });
        }

        // Clear filters
        const clearBtn = document.getElementById('clear-filters');
        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                this.clearFilters();
            });
        }
    }

    applyFilters() {
        let filtered = [...this.allProducts];

        // Category filter
        if (this.filters.category) {
            filtered = filtered.filter(p => p.category === this.filters.category);
        }

        // Price range filter
        if (this.filters.priceRange) {
            const [min, max] = this.filters.priceRange.split('-').map(v => v === '+' ? Infinity : parseInt(v));
            filtered = filtered.filter(p => {
                if (this.filters.priceRange === '150+') {
                    return p.price >= 150;
                }
                return p.price >= min && p.price <= max;
            });
        }

        // Rating filter
        if (this.filters.rating) {
            filtered = filtered.filter(p => p.rating >= this.filters.rating);
        }

        // Stock filter
        if (this.filters.inStock) {
            filtered = filtered.filter(p => p.inStock !== false);
        }

        // Search filter
        if (this.filters.search) {
            const searchLower = this.filters.search.toLowerCase();
            filtered = filtered.filter(p => 
                p.name.toLowerCase().includes(searchLower) ||
                p.description?.toLowerCase().includes(searchLower) ||
                p.category?.toLowerCase().includes(searchLower)
            );
        }

        this.filteredProducts = filtered;
        this.onFilterChange();
    }

    setSearch(query) {
        this.filters.search = query;
        this.applyFilters();
    }

    clearFilters() {
        this.filters = {
            category: null,
            priceRange: null,
            rating: null,
            inStock: true,
            search: null
        };

        // Reset UI
        document.querySelectorAll('.category-filter, .price-filter, .rating-filter').forEach(radio => {
            if (radio.value === '') radio.checked = true;
            else radio.checked = false;
        });
        const stockFilter = document.getElementById('in-stock-filter');
        if (stockFilter) stockFilter.checked = true;

        this.applyFilters();
    }

    onFilterChange() {
        // Dispatch custom event
        const event = new CustomEvent('productsFiltered', {
            detail: { products: this.filteredProducts }
        });
        document.dispatchEvent(event);
    }

    getFilteredProducts() {
        return this.filteredProducts;
    }

    getActiveFilterCount() {
        let count = 0;
        if (this.filters.category) count++;
        if (this.filters.priceRange) count++;
        if (this.filters.rating) count++;
        if (this.filters.search) count++;
        if (!this.filters.inStock) count++;
        return count;
    }
}

// Export
window.ProductFilters = ProductFilters;
