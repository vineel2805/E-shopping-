/* ============================================
   CART PAGE FUNCTIONALITY
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    renderCart();
    
    // Checkout button
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.items.length > 0) {
                // In production, redirect to checkout page
                alert('Checkout functionality would redirect to payment page in production.');
                // window.location.href = './checkout.html';
            }
        });
    }
    
    // Continue shopping link
    const continueLink = document.getElementById('continue-shopping-link');
    if (continueLink) {
        continueLink.href = './products.html';
    }
    
    // Promo code
    const applyPromo = document.getElementById('apply-promo');
    const promoCode = document.getElementById('promo-code');
    if (applyPromo && promoCode) {
        applyPromo.addEventListener('click', () => {
            const code = promoCode.value.toUpperCase();
            if (code === 'NIKE10' || code === 'SAVE10') {
                // Apply 10% discount
                alert('Promo code applied! 10% discount added.');
                promoCode.style.borderColor = 'rgba(34, 197, 94, 0.5)';
            } else if (code) {
                alert('Invalid promo code');
                promoCode.style.borderColor = 'rgba(220, 38, 38, 0.5)';
            }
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
    
    // Update totals
    const subtotal = cart.getTotal();
    const shipping = subtotal >= 100 ? 0 : 10;
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + shipping + tax;
    
    if (cartSubtotal) cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    if (cartTotal) cartTotal.textContent = `$${total.toFixed(2)}`;
    
    const shippingCost = document.getElementById('shipping-cost');
    if (shippingCost) {
        shippingCost.textContent = shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`;
    }
    
    const taxCost = document.getElementById('tax-cost');
    if (taxCost) {
        taxCost.textContent = `$${tax.toFixed(2)}`;
    }
    
    if (checkoutBtn) checkoutBtn.disabled = false;
    
    // Attach event listeners
    document.querySelectorAll('.quantity-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(btn.getAttribute('data-product-id'));
            const action = btn.getAttribute('data-action');
            const item = cart.items.find(i => i.id === productId);
            
            if (item) {
                if (action === 'increase') {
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
            cart.removeItem(productId);
            renderCart();
        });
    });
}
