/* ============================================
   ADVANCED SEARCH FUNCTIONALITY
   ============================================ */

class SearchManager {
    constructor() {
        this.searchResults = [];
        this.searchHistory = this.loadSearchHistory();
        this.init();
    }

    init() {
        const searchInput = document.getElementById('search-input');
        if (!searchInput) return;

        let searchTimeout;
        
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.trim();
            
            clearTimeout(searchTimeout);
            
            if (query.length > 0) {
                searchTimeout = setTimeout(() => {
                    this.performSearch(query);
                }, 300);
            } else {
                this.hideSuggestions();
            }
        });

        searchInput.addEventListener('focus', () => {
            if (searchInput.value.trim().length > 0) {
                this.showSuggestions();
            }
        });

        // Close suggestions on outside click
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.search-container')) {
                this.hideSuggestions();
            }
        });
    }

    async performSearch(query) {
        try {
            const path = window.location.pathname;
            const dataPath = (path.includes('/pages/') || path.includes('\\pages\\')) ? '../data/products.json' : './data/products.json';
            
            const response = await fetch(dataPath);
            const products = await response.json();
            
            const results = products.filter(p => 
                p.name.toLowerCase().includes(query.toLowerCase()) ||
                p.description?.toLowerCase().includes(query.toLowerCase()) ||
                p.category?.toLowerCase().includes(query.toLowerCase())
            ).slice(0, 5);

            this.searchResults = results;
            this.showSuggestions();
            this.saveToHistory(query);
        } catch (error) {
            console.error('Search error:', error);
        }
    }

    showSuggestions() {
        const searchInput = document.getElementById('search-input');
        if (!searchInput || this.searchResults.length === 0) return;

        // Use global path utility
        const paths = window.getPaths ? window.getPaths() : { product: './pages/product.html', products: './pages/products.html' };

        let suggestionsContainer = document.getElementById('search-suggestions');
        if (!suggestionsContainer) {
            suggestionsContainer = document.createElement('div');
            suggestionsContainer.id = 'search-suggestions';
            suggestionsContainer.className = 'search-suggestions';
            suggestionsContainer.setAttribute('role', 'listbox');
            suggestionsContainer.setAttribute('aria-label', 'Search suggestions');
            searchInput.parentElement.appendChild(suggestionsContainer);
        }

        suggestionsContainer.innerHTML = `
            <div class="search-suggestions-header">
                <span class="text-[rgba(255,255,255,0.75)] text-xs">${this.searchResults.length} result${this.searchResults.length !== 1 ? 's' : ''} found</span>
            </div>
            ${this.searchResults.map(product => `
                <a href="${paths.product}?id=${product.id}" class="search-suggestion-item" role="option">
                    <img src="${product.image}" alt="" class="w-12 h-12 object-cover rounded" aria-hidden="true">
                    <div class="flex-1">
                        <h4 class="text-white text-sm font-semibold">${product.name}</h4>
                        <p class="text-[rgba(255,255,255,0.75)] text-xs">$${product.price}</p>
                    </div>
                </a>
            `).join('')}
            <div class="search-suggestions-footer">
                <a href="${paths.products}?search=${encodeURIComponent(searchInput.value)}" class="text-white text-sm font-semibold hover:underline">
                    View All Results →
                </a>
            </div>
        `;

        suggestionsContainer.classList.remove('hidden');
    }

    hideSuggestions() {
        const suggestions = document.getElementById('search-suggestions');
        if (suggestions) {
            suggestions.classList.add('hidden');
        }
    }

    saveToHistory(query) {
        if (!this.searchHistory.includes(query)) {
            this.searchHistory.unshift(query);
            this.searchHistory = this.searchHistory.slice(0, 5);
            localStorage.setItem('searchHistory', JSON.stringify(this.searchHistory));
        }
    }

    loadSearchHistory() {
        try {
            return JSON.parse(localStorage.getItem('searchHistory') || '[]');
        } catch {
            return [];
        }
    }
}

// Initialize search
document.addEventListener('DOMContentLoaded', () => {
    window.searchManager = new SearchManager();
});
