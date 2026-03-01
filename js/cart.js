/* ============================================
   CART PAGE FUNCTIONALITY
   ============================================ */

// Store for discount
let appliedDiscount = 0;
let discountCode = '';

document.addEventListener('DOMContentLoaded', () => {
    renderCart();
    
    // Checkout button
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.items.length > 0) {
                // Show checkout message with toast
                if (window.showToast) {
                    window.showToast('Redirecting to secure checkout...', 'success');
                }
                // Simulate checkout redirect
                setTimeout(() => {
                    if (window.showToast) {
                        window.showToast('Checkout demo - In production, this would redirect to payment', 'success', 4000);
                    }
                }, 1000);
            }
        });
    }
    
    // Continue shopping link - use path utility
    const continueLink = document.getElementById('continue-shopping-link');
    if (continueLink) {
        const paths = window.getPaths ? window.getPaths() : { products: './products.html' };
        continueLink.href = paths.products;
    }
    
    // Promo code with improved UX
    const applyPromo = document.getElementById('apply-promo');
    const promoCode = document.getElementById('promo-code');
    if (applyPromo && promoCode) {
        applyPromo.addEventListener('click', () => {
            const code = promoCode.value.trim().toUpperCase();
            
            if (!code) {
                if (window.showToast) {
                    window.showToast('Please enter a promo code', 'error');
                }
                promoCode.classList.add('error');
                promoCode.focus();
                return;
            }
            
            // Valid promo codes
            const validCodes = {
                'NIKE10': 10,
                'SAVE10': 10,
                'WELCOME15': 15,
                'VIP20': 20
            };
            
            if (validCodes[code]) {
                appliedDiscount = validCodes[code];
                discountCode = code;
                promoCode.classList.remove('error');
                promoCode.classList.add('success');
                promoCode.disabled = true;
                applyPromo.textContent = 'APPLIED';
                applyPromo.disabled = true;
                
                if (window.showToast) {
                    window.showToast(`Promo code applied! ${appliedDiscount}% discount`, 'success');
                }
                
                // Re-render cart with discount
                renderCart();
            } else {
                promoCode.classList.add('error');
                promoCode.classList.remove('success');
                if (window.showToast) {
                    window.showToast('Invalid promo code. Try NIKE10, SAVE10, WELCOME15, or VIP20', 'error');
                }
            }
        });
        
        // Handle enter key on promo input
        promoCode.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                applyPromo.click();
            }
        });
        
        // Clear error state on input
        promoCode.addEventListener('input', () => {
            promoCode.classList.remove('error');
        });
    }
});

function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const cartSubtotal = document.getElementById('cart-subtotal');
    const cartTotal = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    if (!cartItems) return;
    
    if (cart.items.length === 0) {
        if (window.Placeholders) {
            cartItems.innerHTML = window.Placeholders.createEmptyState('cart', 'Your cart is empty', 'Continue Shopping', './products.html');
        } else {
            cartItems.innerHTML = `
                <div class="text-center py-12">
                    <p class="text-[rgba(255,255,255,0.65)] mb-4">Your cart is empty</p>
                    <a href="./products.html" class="btn-primary inline-block">Continue Shopping</a>
                </div>
            `;
        }
        if (cartSubtotal) cartSubtotal.textContent = '$0';
        if (cartTotal) cartTotal.textContent = '$0';
        if (checkoutBtn) checkoutBtn.disabled = true;
        return;
    }
    
    cartItems.innerHTML = cart.items.map(item => `
        <div class="product-card p-6 flex flex-col sm:flex-row gap-6 items-start sm:items-center">
            <div class="flex-shrink-0">
                <div class="w-32 h-32 rounded-xl overflow-hidden bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)]">
                    <img src="${item.image || (window.Placeholders ? window.Placeholders.getPlaceholderImage(120, 120, item.name) : '')}" 
                         alt="${item.name}" 
                         class="w-full h-full object-cover"
                         onerror="this.src='${window.Placeholders ? window.Placeholders.getPlaceholderImage(120, 120, item.name) : ''}'">
                </div>
            </div>
            <div class="flex-1 min-w-0">
                <h3 class="text-white font-barlow font-semibold mb-2 text-lg">${item.name}</h3>
                ${item.selectedSize ? `<p class="text-[rgba(255,255,255,0.65)] text-sm mb-1">Size: <span class="text-white font-semibold">${item.selectedSize}</span></p>` : ''}
                ${item.selectedColor ? `<p class="text-[rgba(255,255,255,0.65)] text-sm mb-1">Color: <span class="text-white font-semibold">${item.selectedColor}</span></p>` : ''}
                <p class="text-white font-bold text-xl mt-3">$${item.price}</p>
            </div>
            <div class="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                <div class="flex items-center gap-3 border border-[rgba(255,255,255,0.1)] rounded-lg p-2">
                    <button class="quantity-btn bg-transparent text-white w-8 h-8 flex items-center justify-center rounded hover:bg-[rgba(255,255,255,0.1)] transition" 
                            data-product-id="${item.id}" 
                            data-action="decrease"
                            aria-label="Decrease quantity">-</button>
                    <span class="text-white w-8 text-center font-semibold">${item.quantity}</span>
                    <button class="quantity-btn bg-transparent text-white w-8 h-8 flex items-center justify-center rounded hover:bg-[rgba(255,255,255,0.1)] transition" 
                            data-product-id="${item.id}" 
                            data-action="increase"
                            aria-label="Increase quantity">+</button>
                </div>
                <div class="flex flex-col items-end gap-2">
                    <p class="text-white font-bold text-lg">$${(item.price * item.quantity).toFixed(2)}</p>
                    <button class="remove-btn text-[rgba(255,255,255,0.5)] hover:text-red-400 transition text-sm" 
                            data-product-id="${item.id}"
                            aria-label="Remove item">
                        Remove
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Update totals with discount support
    const subtotal = cart.getTotal();
    const discountAmount = appliedDiscount > 0 ? (subtotal * appliedDiscount / 100) : 0;
    const subtotalAfterDiscount = subtotal - discountAmount;
    const shipping = subtotalAfterDiscount >= 100 ? 0 : 10;
    const tax = subtotalAfterDiscount * 0.08; // 8% tax
    const total = subtotalAfterDiscount + shipping + tax;
    
    if (cartSubtotal) cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    if (cartTotal) cartTotal.textContent = `$${total.toFixed(2)}`;
    
    // Show discount row if applied
    const orderSummary = document.querySelector('.product-card.sticky');
    if (orderSummary && appliedDiscount > 0) {
        const discountRow = orderSummary.querySelector('.discount-row');
        if (!discountRow) {
            const subtotalRow = orderSummary.querySelector('.space-y-4');
            if (subtotalRow) {
                const newDiscountRow = document.createElement('div');
                newDiscountRow.className = 'discount-row flex justify-between text-green-400';
                newDiscountRow.innerHTML = `
                    <span>Discount (${discountCode})</span>
                    <span>-$${discountAmount.toFixed(2)}</span>
                `;
                subtotalRow.insertBefore(newDiscountRow, subtotalRow.children[1]);
            }
        }
    }
    
    const shippingCost = document.getElementById('shipping-cost');
    if (shippingCost) {
        shippingCost.textContent = shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`;
        if (shipping === 0) {
            shippingCost.classList.add('text-green-400');
        }
    }
    
    const taxCost = document.getElementById('tax-cost');
    if (taxCost) {
        taxCost.textContent = `$${tax.toFixed(2)}`;
    }
    
    if (checkoutBtn) checkoutBtn.disabled = false;
    
    // Attach event listeners with quantity limits
    document.querySelectorAll('.quantity-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(btn.getAttribute('data-product-id'));
            const action = btn.getAttribute('data-action');
            const item = cart.items.find(i => i.id === productId);
            
            if (item) {
                if (action === 'increase') {
                    // Max quantity limit
                    if (item.quantity >= 10) {
                        if (window.showToast) {
                            window.showToast('Maximum quantity is 10 per item', 'error');
                        }
                        return;
                    }
                    cart.updateQuantity(productId, item.quantity + 1);
                } else {
                    cart.updateQuantity(productId, item.quantity - 1);
                }
                renderCart();
            }
        });
    });
    
    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(btn.getAttribute('data-product-id'));
            const itemName = cart.items.find(i => i.id === productId)?.name || 'Item';
            cart.removeItem(productId);
            if (window.showToast) {
                window.showToast(`${itemName} removed from cart`, 'success');
            }
            renderCart();
        });
    });
}
