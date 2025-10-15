// Load cart items
function loadCart() {
    const cart = Storage.getCart();
    const cartItems = document.getElementById('cart-items');
    const cartEmpty = document.getElementById('cart-empty');
    const cartContent = document.getElementById('cart-content');
    
    if (cart.length === 0) {
        cartEmpty.style.display = 'block';
        cartContent.style.display = 'none';
        return;
    }
    
    cartEmpty.style.display = 'none';
    cartContent.style.display = 'grid';
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.product.image}" alt="${item.product.name}" class="cart-item-image" onerror="this.src='https://via.placeholder.com/100x100?text=Product'">
            <div class="cart-item-info">
                <h3>${item.product.name}</h3>
                <div class="product-category">${item.product.category}</div>
                <div class="cart-item-price">$${item.product.price.toFixed(2)}</div>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${item.productId}, ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.productId}, ${item.quantity + 1})">+</button>
                </div>
                <button class="btn btn-danger btn-small" onclick="removeFromCart(${item.productId})">Remove</button>
            </div>
        </div>
    `).join('');
    
    updateCartSummary();
}

// Update quantity
function updateQuantity(productId, newQuantity) {
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }
    
    Storage.updateCartQuantity(productId, newQuantity);
    updateCartCount();
    loadCart();
}

// Remove from cart
function removeFromCart(productId) {
    if (confirm('Remove this item from cart?')) {
        Storage.removeFromCart(productId);
        updateCartCount();
        loadCart();
    }
}

// Update cart summary
function updateCartSummary() {
    const cart = Storage.getCart();
    const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const shipping = 5.00;
    const total = subtotal + shipping;
    
    document.getElementById('cart-subtotal').textContent = `${subtotal.toFixed(2)}`;
    document.getElementById('cart-total').textContent = `${total.toFixed(2)}`;
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    loadCart();
});