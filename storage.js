// In-memory storage system (replaces localStorage)
const appStorage = {
    products: [],
    cart: [],
    wishlist: [],
    orders: [],
    isAdmin: false
};

// Initialize with sample products
function initializeProducts() {
    if (appStorage.products.length === 0) {
        appStorage.products = [
            {
                id: 1,
                name: "Wireless Headphones",
                description: "Premium noise-cancelling wireless headphones with 30-hour battery life",
                price: 129.99,
                category: "Electronics",
                image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop"
            },
            {
                id: 2,
                name: "Smart Watch",
                description: "Feature-packed smartwatch with health tracking and GPS",
                price: 299.99,
                category: "Electronics",
                image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop"
            },
            {
                id: 3,
                name: "Leather Jacket",
                description: "Classic genuine leather jacket with modern fit",
                price: 199.99,
                category: "Clothing",
                image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=500&fit=crop"
            },
            {
                id: 4,
                name: "Running Shoes",
                description: "Lightweight running shoes with superior cushioning",
                price: 89.99,
                category: "Sports",
                image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop"
            },
            {
                id: 5,
                name: "Coffee Maker",
                description: "Programmable coffee maker with thermal carafe",
                price: 79.99,
                category: "Home",
                image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500&h=500&fit=crop"
            },
            {
                id: 6,
                name: "Bestseller Novel",
                description: "Award-winning fiction novel by renowned author",
                price: 24.99,
                category: "Books",
                image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500&h=500&fit=crop"
            }
        ];
    }
}

// Storage API
const Storage = {
    // Products
    getProducts: function() {
        initializeProducts();
        return appStorage.products;
    },

    getProductById: function(id) {
        return appStorage.products.find(p => p.id === parseInt(id));
    },

    addProduct: function(product) {
        const newProduct = {
            ...product,
            id: Date.now()
        };
        appStorage.products.push(newProduct);
        return newProduct;
    },

    updateProduct: function(id, updatedProduct) {
        const index = appStorage.products.findIndex(p => p.id === parseInt(id));
        if (index !== -1) {
            appStorage.products[index] = { ...appStorage.products[index], ...updatedProduct };
            return true;
        }
        return false;
    },

    deleteProduct: function(id) {
        const index = appStorage.products.findIndex(p => p.id === parseInt(id));
        if (index !== -1) {
            appStorage.products.splice(index, 1);
            return true;
        }
        return false;
    },

    // Cart
    getCart: function() {
        return appStorage.cart;
    },

    addToCart: function(productId, quantity = 1) {
        const product = this.getProductById(productId);
        if (!product) return false;

        const existingItem = appStorage.cart.find(item => item.productId === productId);
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            appStorage.cart.push({
                productId: productId,
                quantity: quantity,
                product: product
            });
        }
        return true;
    },

    updateCartQuantity: function(productId, quantity) {
        const item = appStorage.cart.find(item => item.productId === productId);
        if (item) {
            item.quantity = quantity;
            return true;
        }
        return false;
    },

    removeFromCart: function(productId) {
        const index = appStorage.cart.findIndex(item => item.productId === productId);
        if (index !== -1) {
            appStorage.cart.splice(index, 1);
            return true;
        }
        return false;
    },

    clearCart: function() {
        appStorage.cart = [];
    },

    // Wishlist
    getWishlist: function() {
        return appStorage.wishlist;
    },

    addToWishlist: function(productId) {
        if (!appStorage.wishlist.includes(productId)) {
            appStorage.wishlist.push(productId);
            return true;
        }
        return false;
    },

    removeFromWishlist: function(productId) {
        const index = appStorage.wishlist.indexOf(productId);
        if (index !== -1) {
            appStorage.wishlist.splice(index, 1);
            return true;
        }
        return false;
    },

    isInWishlist: function(productId) {
        return appStorage.wishlist.includes(productId);
    },

    // Orders
    getOrders: function() {
        return appStorage.orders;
    },

    addOrder: function(order) {
        const newOrder = {
            ...order,
            id: 'ORD-' + Date.now(),
            date: new Date().toISOString(),
            status: 'Pending'
        };
        appStorage.orders.push(newOrder);
        return newOrder;
    },

    // Admin
    isAdminLoggedIn: function() {
        return appStorage.isAdmin;
    },

    loginAdmin: function(username, password) {
        if (username === 'admin' && password === '123') {
            appStorage.isAdmin = true;
            return true;
        }
        return false;
    },

    logoutAdmin: function() {
        appStorage.isAdmin = false;
    }
};

// Update cart count in navigation
function updateCartCount() {
    const cartCountElements = document.querySelectorAll('#cart-count');
    const cart = Storage.getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElements.forEach(el => {
        el.textContent = totalItems;
    });
}

// Update wishlist count in navigation
function updateWishlistCount() {
    const wishlistCountElements = document.querySelectorAll('#wishlist-count');
    const wishlist = Storage.getWishlist();
    wishlistCountElements.forEach(el => {
        el.textContent = wishlist.length;
    });
}

// Initialize counts on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    updateWishlistCount();
});