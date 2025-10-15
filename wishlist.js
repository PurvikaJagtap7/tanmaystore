// Load wishlist items
function loadWishlist() {
    const wishlist = Storage.getWishlist();
    const wishlistGrid = document.getElementById('wishlist-grid');
    const wishlistEmpty = document.getElementById('wishlist-empty');
    
    if (wishlist.length === 0) {
        wishlistEmpty.style.display = 'block';
        wishlistGrid.innerHTML = '';
        return;
    }
    
    wishlistEmpty.style.display = 'none';
    
    const products = wishlist.map(id => Storage.getProductById(id)).filter(p => p);
    
    wishlistGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/500x500?text=Product+Image'">
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3>${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-actions">
                    <button class="btn btn-secondary" onclick="removeFromWishlist(${product.id})">
                        ❤️ Remove
                    </button>
                    <button class="btn btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Add to cart from wishlist
function addToCart(productId) {
    if (Storage.addToCart(productId)) {
        updateCartCount();
        alert('Product added to cart!');
    }
}

// Remove from wishlist
function removeFromWishlist(productId) {
    if (confirm('Remove this item from wishlist?')) {
        Storage.removeFromWishlist(productId);
        updateWishlistCount();
        loadWishlist();
    }
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    loadWishlist();
});