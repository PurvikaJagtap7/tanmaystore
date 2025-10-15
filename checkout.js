// Load order summary
function loadOrderSummary() {
    const cart = Storage.getCart();
    
    if (cart.length === 0) {
        alert('Your cart is empty!');
        window.location.href = 'products.html';
        return;
    }
    
    const orderItems = document.getElementById('order-items');
    const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const shipping = 5.00;
    const total = subtotal + shipping;
    
    orderItems.innerHTML = cart.map(item => `
        <div class="order-item">
            <div>
                <strong>${item.product.name}</strong>
                <br>
                <small>Quantity: ${item.quantity}</small>
            </div>
            <div>$${(item.product.price * item.quantity).toFixed(2)}</div>
        </div>
    `).join('');
    
    document.getElementById('order-subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('order-total').textContent = `$${total.toFixed(2)}`;
}

// Format card number
function formatCardNumber(value) {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    
    for (let i = 0, len = match.length; i < len; i += 4) {
        parts.push(match.substring(i, i + 4));
    }
    
    if (parts.length) {
        return parts.join(' ');
    } else {
        return value;
    }
}

// Format expiry date
function formatExpiry(value) {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    
    if (v.length >= 2) {
        return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    
    return v;
}

// Handle checkout form
document.addEventListener('DOMContentLoaded', function() {
    loadOrderSummary();
    
    // Card number formatting
    const cardNumberInput = document.getElementById('card-number');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function(e) {
            this.value = formatCardNumber(this.value);
        });
    }
    
    // Expiry date formatting
    const expiryInput = document.getElementById('expiry');
    if (expiryInput) {
        expiryInput.addEventListener('input', function(e) {
            this.value = formatExpiry(this.value);
        });
    }
    
    // CVV validation
    const cvvInput = document.getElementById('cvv');
    if (cvvInput) {
        cvvInput.addEventListener('input', function(e) {
            this.value = this.value.replace(/[^0-9]/gi, '');
        });
    }
    
    // Form submission
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const cart = Storage.getCart();
            if (cart.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            
            // Get form data
            const formData = new FormData(this);
            const orderData = {
                customer: {
                    fullName: formData.get('fullName'),
                    email: formData.get('email'),
                    phone: formData.get('phone'),
                    address: formData.get('address'),
                    city: formData.get('city'),
                    zip: formData.get('zip')
                },
                payment: {
                    cardName: formData.get('cardName'),
                    cardNumber: formData.get('cardNumber'),
                    expiry: formData.get('expiry'),
                    cvv: formData.get('cvv')
                },
                items: cart.map(item => ({
                    productId: item.productId,
                    productName: item.product.name,
                    quantity: item.quantity,
                    price: item.product.price,
                    total: item.product.price * item.quantity
                })),
                subtotal: cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0),
                shipping: 5.00,
                total: cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) + 5.00
            };
            
            // Save order
            const order = Storage.addOrder(orderData);
            
            // Clear cart
            Storage.clearCart();
            updateCartCount();
            
            // Show success message
            alert(`Order placed successfully! Order ID: ${order.id}`);
            
            // Redirect to home
            window.location.href = 'index.html';
        });
    }
});