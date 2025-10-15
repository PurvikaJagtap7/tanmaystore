// Load categories
function loadCategories() {
    const products = Storage.getProducts();
    const categories = [...new Set(products.map(p => p.category))];
    
    const categoryGrid = document.getElementById('category-grid');
    if (!categoryGrid) return;

    categoryGrid.innerHTML = categories.map(category => `
        <a href="products.html?category=${encodeURIComponent(category)}" class="category-card">
            <h3>${category}</h3>
            <p>${products.filter(p => p.category === category).length} products</p>
        </a>
    `).join('');
}

// Load featured products (first 6)
function loadFeaturedProducts() {
    const products = Storage.getProducts();
    const featuredProducts = products.slice(0, 6);
    
    const featuredGrid = document.getElementById('featured-products');
    if (!featuredGrid) return;

    featuredGrid.innerHTML = featuredProducts.map(product => createProductCard(product)).join('');
}

// Create product card HTML
function createProductCard(product) {
    const isInWishlist = Storage.isInWishlist(product.id);
    return `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/500x500?text=Product+Image'">
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3>${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-actions">
                    <button class="btn btn-secondary" onclick="toggleWishlist(${product.id})">
                        ${isInWishlist ? '❤️ Remove' : '🤍 Wishlist'}
                    </button>
                    <button class="btn btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        </div>
    `;
}

// Add to cart
function addToCart(productId) {
    if (Storage.addToCart(productId)) {
        updateCartCount();
        alert('Product added to cart!');
    }
}

// Toggle wishlist
function toggleWishlist(productId) {
    if (Storage.isInWishlist(productId)) {
        Storage.removeFromWishlist(productId);
        alert('Removed from wishlist');
    } else {
        Storage.addToWishlist(productId);
        alert('Added to wishlist!');
    }
    updateWishlistCount();
    
    // Reload if on homepage
    if (document.getElementById('featured-products')) {
        loadFeaturedProducts();
    }
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    loadCategories();
    loadFeaturedProducts();
});