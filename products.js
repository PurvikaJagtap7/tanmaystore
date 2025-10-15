let currentCategory = 'all';
let searchQuery = '';

// Load all products with filters
function loadProducts() {
    let products = Storage.getProducts();
    
    // Filter by category
    if (currentCategory !== 'all') {
        products = products.filter(p => p.category === currentCategory);
    }
    
    // Filter by search query
    if (searchQuery) {
        products = products.filter(p => 
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }
    
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;

    if (products.length === 0) {
        productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">No products found</p>';
        return;
    }

    productsGrid.innerHTML = products.map(product => createProductCard(product)).join('');
}

// Create product card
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

// Load category filter options
function loadCategoryFilter() {
    const products = Storage.getProducts();
    const categories = [...new Set(products.map(p => p.category))];
    
    const categoryFilter = document.getElementById('category-filter');
    if (!categoryFilter) return;

    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
    });

    // Set filter from URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    if (categoryParam) {
        currentCategory = categoryParam;
        categoryFilter.value = categoryParam;
    }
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
    loadProducts();
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    loadCategoryFilter();
    loadProducts();

    // Category filter
    const categoryFilter = document.getElementById('category-filter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', function() {
            currentCategory = this.value;
            loadProducts();
        });
    }

    // Search input
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            searchQuery = this.value;
            loadProducts();
        });
    }
});