/* ============================================
   PRODUCT DETAIL PAGE FUNCTIONALITY
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // Get product ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (!productId) {
        const path = window.location.pathname;
        const basePath = (path.includes('/pages/') || path.includes('\\pages\\')) ? './products.html' : './pages/products.html';
        window.location.href = basePath;
        return;
    }
    
    // Load product data
    loadProductDetail(productId);
});

async function loadProductDetail(productId) {
    // Determine correct path to products.json
    const path = window.location.pathname;
    const dataPath = (path.includes('/pages/') || path.includes('\\pages\\')) ? '../data/products.json' : './data/products.json';
    
    try {
        const response = await fetch(dataPath);
        const products = await response.json();
        const product = products.find(p => p.id === parseInt(productId));
        
        if (!product) {
            const path = window.location.pathname;
            const basePath = (path.includes('/pages/') || path.includes('\\pages\\')) ? './products.html' : './pages/products.html';
            window.location.href = basePath;
            return;
        }
        
        renderProductDetail(product);
    } catch (error) {
        console.error('Error loading product:', error);
    }
}

let currentQuantity = 1;

function renderProductDetail(product) {
    // Update page title
    document.title = `${product.name} - Premium Sneakers`;
    
    // Update breadcrumb
    const breadcrumb = document.getElementById('product-breadcrumb');
    if (breadcrumb) {
        breadcrumb.textContent = product.name;
    }
    
    // Update category badge
    const categoryBadge = document.getElementById('product-category-badge');
    if (categoryBadge && product.category) {
        categoryBadge.innerHTML = `<span class="product-category-badge inline-block">${product.category.toUpperCase()}</span>`;
    }
    
    // Update product image
    const productImage = document.getElementById('product-image');
    if (productImage) {
        const imageUrl = product.heroImage || product.image || (window.Placeholders ? window.Placeholders.getPlaceholderImage(520, 520, product.name) : '');
        productImage.src = imageUrl;
        productImage.alt = product.name;
        if (window.Placeholders) {
            window.Placeholders.handleImageError(productImage, product.name);
        }
        
        // Add zoom effect
        productImage.addEventListener('click', () => {
            // Simple zoom - could be enhanced with lightbox
            productImage.style.transform = productImage.style.transform === 'scale(1.5)' ? 'scale(1)' : 'scale(1.5)';
            productImage.style.transition = 'transform 0.3s ease';
        });
    }
    
    // Update product name
    const productName = document.getElementById('product-name');
    if (productName) {
        productName.textContent = product.name;
    }
    
    // Update product price
    const productPrice = document.getElementById('product-price');
    if (productPrice) {
        productPrice.textContent = `$${product.price}`;
    }
    
    // Update rating
    const productRating = document.getElementById('product-rating');
    if (productRating) {
        const stars = '★'.repeat(product.rating || 0);
        productRating.innerHTML = `${stars} <span class="text-[rgba(255,255,255,0.65)] text-sm ml-2">(${product.rating || 0})</span>`;
    }
    
    // Update description
    const productDescription = document.getElementById('product-description');
    if (productDescription) {
        productDescription.textContent = product.description || 'Premium quality product with classic design.';
    }
    
    // Render sizes
    renderSizes(product.sizes || ['7', '8', '9', '10', '11', '12']);
    
    // Render colors
    renderColors(product.colors || ['Default']);
    
    // Render features
    renderFeatures(product);
    
    // Quantity controls
    const decreaseBtn = document.getElementById('decrease-qty');
    const increaseBtn = document.getElementById('increase-qty');
    const quantityDisplay = document.getElementById('quantity');
    
    if (decreaseBtn && increaseBtn && quantityDisplay) {
        decreaseBtn.addEventListener('click', () => {
            if (currentQuantity > 1) {
                currentQuantity--;
                quantityDisplay.textContent = currentQuantity;
            }
        });
        
        increaseBtn.addEventListener('click', () => {
            // Max quantity limit
            if (currentQuantity >= 10) {
                if (window.showToast) {
                    window.showToast('Maximum quantity is 10', 'error');
                }
                return;
            }
            currentQuantity++;
            quantityDisplay.textContent = currentQuantity;
        });
    }
    
    // Add to cart button
    const addToCartBtn = document.getElementById('add-to-cart-detail');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', () => {
            const selectedSize = document.querySelector('.size-option.selected')?.dataset.size;
            const selectedColor = document.querySelector('.color-option.selected')?.dataset.color;
            
            if (!selectedSize && product.sizes && product.sizes.length > 0 && product.sizes[0] !== 'One Size') {
                const sizeError = document.getElementById('size-error');
                if (sizeError) {
                    sizeError.classList.remove('hidden');
                    sizeError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                return;
            }
            
            // Add multiple quantities
            for (let i = 0; i < currentQuantity; i++) {
                cart.addItem({
                    ...product,
                    selectedSize,
                    selectedColor
                });
            }
            
            // Show success feedback
            addToCartBtn.textContent = 'ADDED TO CART ✓';
            addToCartBtn.style.background = 'rgba(34, 197, 94, 0.2)';
            setTimeout(() => {
                addToCartBtn.textContent = 'ADD TO CART';
                addToCartBtn.style.background = '';
            }, 2000);
        });
    }
    
    // Buy now button
    const buyNowBtn = document.getElementById('buy-now-btn');
    if (buyNowBtn) {
        buyNowBtn.addEventListener('click', () => {
            const selectedSize = document.querySelector('.size-option.selected')?.dataset.size;
            const selectedColor = document.querySelector('.color-option.selected')?.dataset.color;
            
            if (!selectedSize && product.sizes && product.sizes.length > 0 && product.sizes[0] !== 'One Size') {
                const sizeError = document.getElementById('size-error');
                if (sizeError) {
                    sizeError.classList.remove('hidden');
                    // Don't auto-hide - let user fix it
                    sizeError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                return;
            }
            
            // Add items to cart (properly handle quantity)
            for (let i = 0; i < currentQuantity; i++) {
                cart.addItem({
                    ...product,
                    selectedSize,
                    selectedColor
                });
            }
            
            // Use path utility and redirect to cart
            const paths = window.getPaths ? window.getPaths() : { cart: './cart.html' };
            window.location.href = paths.cart;
        });
    }
    
    // Load related products
    loadRelatedProducts(product);
}

function renderFeatures(product) {
    const featuresContainer = document.getElementById('product-features');
    if (!featuresContainer) return;
    
    const features = [
        product.description ? 'Premium quality materials' : null,
        'Free shipping on orders over $100',
        '30-day return policy',
        'Authentic Nike product',
        product.category === 'sneakers' ? 'Durable construction' : 'High-quality design'
    ].filter(Boolean);
    
    featuresContainer.innerHTML = features.map(feature => `
        <li class="flex items-start gap-2">
            <svg class="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
            </svg>
            <span>${feature}</span>
        </li>
    `).join('');
}

async function loadRelatedProducts(currentProduct) {
    const relatedContainer = document.getElementById('related-products');
    if (!relatedContainer) return;
    
    try {
        const path = window.location.pathname;
        const dataPath = (path.includes('/pages/') || path.includes('\\pages\\')) ? '../data/products.json' : './data/products.json';
        
        const response = await fetch(dataPath);
        const products = await response.json();
        
        // Get products from same category, excluding current
        const related = products
            .filter(p => p.category === currentProduct.category && p.id !== currentProduct.id)
            .slice(0, 4);
        
        if (related.length > 0) {
            productManager.products = related;
            productManager.renderProducts('related-products');
        } else {
            relatedContainer.innerHTML = '<p class="text-[rgba(255,255,255,0.65)]">No related products found.</p>';
        }
    } catch (error) {
        console.error('Error loading related products:', error);
    }
}

function renderSizes(sizes) {
    const sizeSelector = document.getElementById('size-selector');
    if (!sizeSelector) return;
    
    if (sizes.length === 0 || sizes[0] === 'One Size') {
        sizeSelector.innerHTML = '<p class="text-[rgba(255,255,255,0.65)] text-sm col-span-6">One Size</p>';
        return;
    }
    
    sizeSelector.innerHTML = sizes.map(size => `
        <button class="size-option bg-[#1a1a1a] border border-[rgba(255,255,255,0.1)] text-white px-4 py-2 rounded-lg text-sm hover:border-white hover:bg-[rgba(255,255,255,0.05)] transition ${size === '9' || size === sizes[Math.floor(sizes.length/2)] ? 'selected border-white bg-[rgba(255,255,255,0.1)]' : ''}" 
                data-size="${size}">
            ${size}
        </button>
    `).join('');
    
    // Add click handlers
    document.querySelectorAll('.size-option').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.size-option').forEach(b => {
                b.classList.remove('selected', 'border-white', 'bg-[rgba(255,255,255,0.1)]');
            });
            btn.classList.add('selected', 'border-white', 'bg-[rgba(255,255,255,0.1)]');
            
            // Hide size error if shown
            const sizeError = document.getElementById('size-error');
            if (sizeError) sizeError.classList.add('hidden');
        });
    });
}

function renderColors(colors) {
    const colorSelector = document.getElementById('color-selector');
    if (!colorSelector) return;
    
    if (colors.length === 0) {
        colorSelector.innerHTML = '<p class="text-[rgba(255,255,255,0.65)] text-sm">No color options</p>';
        return;
    }
    
    colorSelector.innerHTML = colors.map((color, index) => `
        <button class="color-option flex items-center gap-3 bg-[#1a1a1a] border border-[rgba(255,255,255,0.1)] text-white px-4 py-2 rounded-lg text-sm hover:border-white hover:bg-[rgba(255,255,255,0.05)] transition ${index === 0 ? 'selected border-white bg-[rgba(255,255,255,0.1)]' : ''}" 
                data-color="${color}"
                aria-label="Select color: ${color}"
                role="radio"
                aria-checked="${index === 0 ? 'true' : 'false'}">
            <span class="color-swatch flex-shrink-0" data-color="${color}"></span>
            <span>${color}</span>
        </button>
    `).join('');
    
    // Add click handlers
    document.querySelectorAll('.color-option').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.color-option').forEach(b => {
                b.classList.remove('selected', 'border-white', 'bg-[rgba(255,255,255,0.1)]');
                b.setAttribute('aria-checked', 'false');
            });
            btn.classList.add('selected', 'border-white', 'bg-[rgba(255,255,255,0.1)]');
            btn.setAttribute('aria-checked', 'true');
        });
    });
}
