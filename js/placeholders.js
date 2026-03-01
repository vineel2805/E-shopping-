/* ============================================
   PLACEHOLDER UTILITIES
   ============================================ */

// Placeholder image generator
function getPlaceholderImage(width = 400, height = 400, text = 'Product') {
    return `https://via.placeholder.com/${width}x${height}/1a1a1a/f0f0f0?text=${encodeURIComponent(text)}`;
}

// Create skeleton loader
function createSkeletonLoader(type = 'card') {
    const skeletons = {
        card: `
            <div class="product-card skeleton p-6 flex gap-4 relative">
                <div class="flex-shrink-0">
                    <div class="w-24 h-24 rounded-xl bg-[rgba(255,255,255,0.05)]"></div>
                </div>
                <div class="flex-1 flex flex-col justify-between">
                    <div>
                        <div class="h-4 bg-[rgba(255,255,255,0.1)] rounded mb-2 w-3/4"></div>
                        <div class="h-6 bg-[rgba(255,255,255,0.1)] rounded mb-2 w-1/2"></div>
                        <div class="flex gap-1">
                            <div class="w-4 h-4 bg-[rgba(255,255,255,0.1)] rounded"></div>
                            <div class="w-4 h-4 bg-[rgba(255,255,255,0.1)] rounded"></div>
                            <div class="w-4 h-4 bg-[rgba(255,255,255,0.1)] rounded"></div>
                        </div>
                    </div>
                </div>
            </div>
        `,
        productDetail: `
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div class="skeleton h-[600px] bg-[rgba(255,255,255,0.05)] rounded"></div>
                <div class="space-y-6">
                    <div class="skeleton h-12 bg-[rgba(255,255,255,0.05)] rounded w-3/4"></div>
                    <div class="skeleton h-8 bg-[rgba(255,255,255,0.05)] rounded w-1/4"></div>
                    <div class="skeleton h-4 bg-[rgba(255,255,255,0.05)] rounded w-full"></div>
                    <div class="skeleton h-4 bg-[rgba(255,255,255,0.05)] rounded w-5/6"></div>
                </div>
            </div>
        `,
        cartItem: `
            <div class="bg-[#1a1a1a] p-6 flex gap-6 items-center skeleton">
                <div class="w-24 h-24 bg-[rgba(255,255,255,0.05)] rounded"></div>
                <div class="flex-1">
                    <div class="h-4 bg-[rgba(255,255,255,0.1)] rounded mb-2 w-1/2"></div>
                    <div class="h-6 bg-[rgba(255,255,255,0.1)] rounded w-1/4"></div>
                </div>
            </div>
        `
    };
    return skeletons[type] || skeletons.card;
}

// Empty state placeholders
function createEmptyState(type, message, actionText, actionLink) {
    const emptyStates = {
        cart: `
            <div class="text-center py-16">
                <div class="mb-6">
                    <svg class="w-24 h-24 mx-auto text-[rgba(255,255,255,0.2)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                    </svg>
                </div>
                <h3 class="text-white text-2xl font-barlow font-semibold mb-2">${message || 'Your cart is empty'}</h3>
                <p class="text-[rgba(255,255,255,0.65)] mb-6">Start adding items to your cart</p>
                ${actionLink ? `<a href="${actionLink}" class="btn-primary inline-block">${actionText || 'Continue Shopping'}</a>` : ''}
            </div>
        `,
        products: `
            <div class="text-center py-16">
                <div class="mb-6">
                    <svg class="w-24 h-24 mx-auto text-[rgba(255,255,255,0.2)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
                    </svg>
                </div>
                <h3 class="text-white text-2xl font-barlow font-semibold mb-2">${message || 'No products found'}</h3>
                <p class="text-[rgba(255,255,255,0.65)]">Try adjusting your filters or search terms</p>
            </div>
        `,
        search: `
            <div class="text-center py-16">
                <div class="mb-6">
                    <svg class="w-24 h-24 mx-auto text-[rgba(255,255,255,0.2)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                    </svg>
                </div>
                <h3 class="text-white text-2xl font-barlow font-semibold mb-2">${message || 'No results found'}</h3>
                <p class="text-[rgba(255,255,255,0.65)]">Try a different search term</p>
            </div>
        `
    };
    return emptyStates[type] || emptyStates.products;
}

// Image error handler - fallback to placeholder
function handleImageError(img, placeholderText = 'Product') {
    img.onerror = function() {
        this.src = getPlaceholderImage(400, 400, placeholderText);
        this.onerror = null; // Prevent infinite loop
    };
}

// Add placeholder to all images
function initPlaceholderImages() {
    document.querySelectorAll('img').forEach(img => {
        if (!img.src || img.src.includes('placeholder')) {
            const altText = img.alt || 'Product';
            img.src = getPlaceholderImage(400, 400, altText);
        }
        handleImageError(img, img.alt || 'Product');
    });
}

// Show loading state
function showLoading(containerId, type = 'card', count = 3) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = Array(count).fill(0).map(() => createSkeletonLoader(type)).join('');
}

// Hide loading state
function hideLoading(containerId) {
    const container = document.getElementById(containerId);
    if (container) {
        const skeletons = container.querySelectorAll('.skeleton');
        skeletons.forEach(s => s.remove());
    }
}

// Export functions
window.Placeholders = {
    getPlaceholderImage,
    createSkeletonLoader,
    createEmptyState,
    handleImageError,
    initPlaceholderImages,
    showLoading,
    hideLoading
};
