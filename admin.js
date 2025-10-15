// Check admin login status
function checkAdminAuth() {
    const loginSection = document.getElementById('login-section');
    const adminDashboard = document.getElementById('admin-dashboard');
    
    if (Storage.isAdminLoggedIn()) {
        loginSection.style.display = 'none';
        adminDashboard.style.display = 'block';
        loadProducts();
        loadOrders();
    } else {
        loginSection.style.display = 'flex';
        adminDashboard.style.display = 'none';
    }
}

// Handle login
document.addEventListener('DOMContentLoaded', function() {
    checkAdminAuth();
    
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value.trim();
            const password = document.getElementById('password').value.trim();
            
            console.log('Login attempt - Username:', username, 'Password:', password);
            
            if (Storage.loginAdmin(username, password)) {
                alert('Login successful!');
                checkAdminAuth();
            } else {
                alert('Invalid credentials! Please use:\nUsername: admin\nPassword: 123');
            }
        });
    }
    
    // Logout
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            Storage.logoutAdmin();
            checkAdminAuth();
        });
    }
    
    // Navigation
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const section = this.dataset.section;
            
            // Update active nav button
            navBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding section
            document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));
            document.getElementById(section + '-section').classList.add('active');
            
            if (section === 'orders') {
                loadOrders();
            }
        });
    });
    
    // Add product button
    const addProductBtn = document.getElementById('add-product-btn');
    if (addProductBtn) {
        addProductBtn.addEventListener('click', function() {
            showProductForm();
        });
    }
    
    // Cancel form button
    const cancelFormBtn = document.getElementById('cancel-form-btn');
    if (cancelFormBtn) {
        cancelFormBtn.addEventListener('click', function() {
            hideProductForm();
        });
    }
    
    // Product form submission
    const productForm = document.getElementById('product-form');
    if (productForm) {
        productForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const productId = document.getElementById('edit-product-id').value;
            const imageUrl = document.getElementById('product-image').value;
            
            if (!imageUrl) {
                alert('Please upload an image or provide an image URL');
                return;
            }
            
            const productData = {
                name: document.getElementById('product-name').value,
                description: document.getElementById('product-description').value,
                price: parseFloat(document.getElementById('product-price').value),
                category: document.getElementById('product-category').value,
                image: imageUrl
            };
            
            if (productId) {
                // Update existing product
                Storage.updateProduct(parseInt(productId), productData);
                alert('Product updated successfully!');
            } else {
                // Add new product
                Storage.addProduct(productData);
                alert('Product added successfully!');
            }
            
            hideProductForm();
            loadProducts();
        });
    }
    
    // Image file upload handler
    const imageFileInput = document.getElementById('product-image-file');
    if (imageFileInput) {
        imageFileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                // Check file size (max 2MB)
                if (file.size > 2 * 1024 * 1024) {
                    alert('Image size should be less than 2MB');
                    this.value = '';
                    return;
                }
                
                // Check file type
                if (!file.type.startsWith('image/')) {
                    alert('Please select an image file');
                    this.value = '';
                    return;
                }
                
                const reader = new FileReader();
                reader.onload = function(event) {
                    const base64Image = event.target.result;
                    document.getElementById('product-image').value = base64Image;
                    
                    // Show preview
                    const preview = document.getElementById('image-preview');
                    const previewImg = document.getElementById('preview-img');
                    previewImg.src = base64Image;
                    preview.style.display = 'block';
                };
                reader.readAsDataURL(file);
            }
        });
    }
    
    // Image URL input handler (for preview)
    const imageUrlInput = document.getElementById('product-image');
    if (imageUrlInput) {
        imageUrlInput.addEventListener('input', function() {
            if (this.value && this.value.startsWith('http')) {
                const preview = document.getElementById('image-preview');
                const previewImg = document.getElementById('preview-img');
                previewImg.src = this.value;
                preview.style.display = 'block';
            }
        });
    }
});

// Show product form
function showProductForm(productId = null) {
    const formContainer = document.getElementById('product-form-container');
    const form = document.getElementById('product-form');
    const formTitle = document.getElementById('form-title');
    const imagePreview = document.getElementById('image-preview');
    const imageFileInput = document.getElementById('product-image-file');
    
    form.reset();
    imagePreview.style.display = 'none';
    if (imageFileInput) imageFileInput.value = '';
    
    if (productId) {
        const product = Storage.getProductById(productId);
        if (product) {
            formTitle.textContent = 'Edit Product';
            document.getElementById('edit-product-id').value = product.id;
            document.getElementById('product-name').value = product.name;
            document.getElementById('product-description').value = product.description;
            document.getElementById('product-price').value = product.price;
            document.getElementById('product-category').value = product.category;
            document.getElementById('product-image').value = product.image;
            
            // Show preview if image exists
            if (product.image) {
                const previewImg = document.getElementById('preview-img');
                previewImg.src = product.image;
                imagePreview.style.display = 'block';
            }
        }
    } else {
        formTitle.textContent = 'Add New Product';
        document.getElementById('edit-product-id').value = '';
    }
    
    formContainer.style.display = 'block';
    formContainer.scrollIntoView({ behavior: 'smooth' });
}

// Hide product form
function hideProductForm() {
    const formContainer = document.getElementById('product-form-container');
    formContainer.style.display = 'none';
}

// Load products table
function loadProducts() {
    const products = Storage.getProducts();
    const tableBody = document.getElementById('products-table-body');
    
    if (!tableBody) return;
    
    if (products.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="5" style="text-align: center;">No products available</td></tr>';
        return;
    }
    
    tableBody.innerHTML = products.map(product => `
        <tr>
            <td><img src="${product.image}" alt="${product.name}" class="product-table-image" onerror="this.src='https://via.placeholder.com/60x60?text=Product'"></td>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>$${product.price.toFixed(2)}</td>
            <td class="table-actions">
                <button class="btn btn-secondary btn-small" onclick="showProductForm(${product.id})">Edit</button>
                <button class="btn btn-danger btn-small" onclick="deleteProduct(${product.id})">Delete</button>
            </td>
        </tr>
    `).join('');
}

// Delete product
function deleteProduct(productId) {
    if (confirm('Are you sure you want to delete this product?')) {
        Storage.deleteProduct(productId);
        loadProducts();
        alert('Product deleted successfully!');
    }
}

// Load orders
function loadOrders() {
    const orders = Storage.getOrders();
    const ordersList = document.getElementById('orders-list');
    
    if (!ordersList) return;
    
    if (orders.length === 0) {
        ordersList.innerHTML = '<div class="empty-orders"><p>No orders yet</p></div>';
        return;
    }
    
    ordersList.innerHTML = orders.map(order => {
        const orderDate = new Date(order.date).toLocaleString();
        return `
            <div class="order-card">
                <div class="order-header">
                    <div>
                        <div class="order-id">Order #${order.id}</div>
                        <div class="order-date">${orderDate}</div>
                    </div>
                    <div class="order-status status-${order.status.toLowerCase()}">
                        ${order.status}
                    </div>
                </div>
                
                <div class="customer-info">
                    <h4>Customer Information</h4>
                    <div class="info-grid">
                        <div class="info-item">
                            <span class="info-label">Name:</span>
                            <span class="info-value">${order.customer.fullName}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Email:</span>
                            <span class="info-value">${order.customer.email}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Phone:</span>
                            <span class="info-value">${order.customer.phone}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">City:</span>
                            <span class="info-value">${order.customer.city}</span>
                        </div>
                    </div>
                    <div class="info-item" style="margin-top: 1rem;">
                        <span class="info-label">Address:</span>
                        <span class="info-value">${order.customer.address}, ${order.customer.city}, ${order.customer.zip}</span>
                    </div>
                </div>
                
                <div class="order-items-list">
                    <h4>Order Items</h4>
                    ${order.items.map(item => `
                        <div class="order-item-row">
                            <span>${item.productName} (x${item.quantity})</span>
                            <span>$${item.total.toFixed(2)}</span>
                        </div>
                    `).join('')}
                    <div class="order-total">
                        <span>Total Amount:</span>
                        <span>$${order.total.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}