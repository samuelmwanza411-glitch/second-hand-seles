// Sample product data
const sampleProducts = [
    {
        id: 1,
        title: "iPhone 12 Pro Max",
        price: 45000,
        category: "phones",
        location: "Nairobi, Kenya",
        date: "2024-01-15",
        image: "https://images.unsplash.com/photo-1605236453806-b25a6db63531?w=300",
        description: "Excellent condition iPhone 12 Pro Max, 256GB storage, all accessories included.",
        seller: "John Doe",
        phone: "+254 700 123 456"
    },
    {
        id: 2,
        title: "Samsung 55 inch Smart TV",
        price: 35000,
        category: "electronics",
        location: "Mombasa, Kenya",
        date: "2024-01-14",
        image: "https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?w=300",
        description: "Samsung 55 inch 4K Smart TV, excellent condition with remote and stand.",
        seller: "Jane Smith",
        phone: "+254 712 345 678"
    },
    {
        id: 3,
        title: "Office Desk Chair",
        price: 8000,
        category: "furniture",
        location: "Kisumu, Kenya",
        date: "2024-01-13",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300",
        description: "Comfortable office chair, adjustable height, excellent for home office.",
        seller: "Mike Johnson",
        phone: "+254 734 567 890"
    },
    {
        id: 4,
        title: "Nike Air Max 270",
        price: 5500,
        category: "clothing",
        location: "Nakuru, Kenya",
        date: "2024-01-12",
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300",
        description: "Brand new Nike Air Max 270, size 42, original packaging.",
        seller: "Sarah Wilson",
        phone: "+254 745 678 901"
    },
    {
        id: 5,
        title: "MacBook Pro 2019",
        price: 85000,
        category: "electronics",
        location: "Nairobi, Kenya",
        date: "2024-01-11",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300",
        description: "MacBook Pro 13 inch, 256GB SSD, 8GB RAM, excellent condition.",
        seller: "David Brown",
        phone: "+254 756 789 012"
    },
    {
        id: 6,
        title: "Toyota Corolla 2018",
        price: 950000,
        category: "vehicles",
        location: "Eldoret, Kenya",
        date: "2024-01-10",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=300",
        description: "Toyota Corolla 2018, automatic transmission, well maintained, all documents available.",
        seller: "Peter Kimani",
        phone: "+254 767 890 123"
    },
    {
        id: 7,
        title: "Programming Books Collection",
        price: 3500,
        category: "books",
        location: "Thika, Kenya",
        date: "2024-01-09",
        image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300",
        description: "Collection of 15 programming books including JavaScript, Python, and Java.",
        seller: "Alice Mwangi",
        phone: "+254 778 901 234"
    },
    {
        id: 8,
        title: "Sony PlayStation 5",
        price: 45000,
        category: "electronics",
        location: "Nairobi, Kenya",
        date: "2024-01-08",
        image: "https://images.unsplash.com/photo-1606857521018-01b2d6720acb?w=300",
        description: "Sony PlayStation 5 with one controller and 3 games, barely used.",
        seller: "Tom Ochieng",
        phone: "+254 789 012 345"
    },
    {
        id: 9,
        title: "Dining Table Set",
        price: 25000,
        category: "furniture",
        location: "Mombasa, Kenya",
        date: "2024-01-07",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300",
        description: "6-seater dining table with chairs, modern design, excellent condition.",
        seller: "Grace Wanjiru",
        phone: "+254 790 123 456"
    }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    initializeEventListeners();
    checkUserSession();
});

// Load products on the homepage
function loadProducts() {
    const productGrid = document.getElementById('productGrid');
    if (!productGrid) return;
    
    // Get products from localStorage or use sample data
    let products = localStorage.getItem('products');
    if (products) {
        products = JSON.parse(products);
    } else {
        products = sampleProducts;
        localStorage.setItem('products', JSON.stringify(products));
    }
    
    productGrid.innerHTML = '';
    
    products.slice(0, 6).forEach(product => {
        const productCard = createProductCard(product);
        productGrid.appendChild(productCard);
    });
}

// Create a product card element
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.onclick = () => viewProduct(product.id);
    
    card.innerHTML = `
        <img src="${product.image}" alt="${product.title}" class="product-image">
        <div class="product-info">
            <h3 class="product-title">${product.title}</h3>
            <p class="product-price">KES ${product.price.toLocaleString()}</p>
            <span class="product-category">${product.category}</span>
            <p class="product-location"><i class="fas fa-map-marker-alt"></i> ${product.location}</p>
            <p class="product-date"><i class="fas fa-calendar"></i> ${formatDate(product.date)}</p>
        </div>
    `;
    
    return card;
}

// View product details
function viewProduct(productId) {
    // Store the product ID in localStorage
    localStorage.setItem('currentProductId', productId);
    // Navigate to product detail page
    window.location.href = 'product-detail.html';
}

// Search products
function searchProducts() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const categoryFilter = document.getElementById('categoryFilter').value;
    const productGrid = document.getElementById('productGrid');
    
    let products = JSON.parse(localStorage.getItem('products')) || sampleProducts;
    
    // Filter products based on search and category
    let filteredProducts = products.filter(product => {
        const matchesSearch = product.title.toLowerCase().includes(searchInput) || 
                             product.description.toLowerCase().includes(searchInput);
        const matchesCategory = !categoryFilter || product.category === categoryFilter;
        return matchesSearch && matchesCategory;
    });
    
    // Display filtered products
    productGrid.innerHTML = '';
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productGrid.appendChild(productCard);
    });
    
    if (filteredProducts.length === 0) {
        productGrid.innerHTML = '<p style="text-align: center; grid-column: 1/-1;">No products found matching your search.</p>';
    }
}

// Filter by category
function filterByCategory(category) {
    document.getElementById('categoryFilter').value = category;
    searchProducts();
    // Scroll to products section
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// Load more products
function loadMoreProducts() {
    const productGrid = document.getElementById('productGrid');
    const currentProducts = productGrid.children.length;
    let products = JSON.parse(localStorage.getItem('products')) || sampleProducts;
    
    // Add next 3 products
    const nextProducts = products.slice(currentProducts, currentProducts + 3);
    nextProducts.forEach(product => {
        const productCard = createProductCard(product);
        productGrid.appendChild(productCard);
    });
    
    // Hide load more button if all products are displayed
    if (currentProducts + 3 >= products.length) {
        document.querySelector('.load-more').style.display = 'none';
    }
}

// Initialize event listeners
function initializeEventListeners() {
    // Mobile menu toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navUl = document.querySelector('.nav ul');
    
    if (mobileMenuToggle && navUl) {
        mobileMenuToggle.addEventListener('click', function() {
            navUl.classList.toggle('active');
        });
    }
    
    // Search on Enter key
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchProducts();
            }
        });
    }
}

// Check user session
function checkUserSession() {
    const user = localStorage.getItem('currentUser');
    const loginLink = document.getElementById('loginLink');
    const signupLink = document.getElementById('signupLink');
    
    if (user) {
        // User is logged in
        if (loginLink) loginLink.textContent = 'Logout';
        if (loginLink) loginLink.href = '#';
        if (signupLink) signupLink.style.display = 'none';
        
        // Add logout functionality
        if (loginLink) {
            loginLink.addEventListener('click', function(e) {
                e.preventDefault();
                localStorage.removeItem('currentUser');
                window.location.reload();
            });
        }
    }
}

// Format date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

// User registration
function registerUser(userData) {
    let users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Check if user already exists
    if (users.find(user => user.email === userData.email)) {
        return { success: false, message: 'User already exists with this email' };
    }
    
    // Add new user
    users.push(userData);
    localStorage.setItem('users', JSON.stringify(users));
    
    return { success: true, message: 'Registration successful!' };
}

// User login
function loginUser(email, password) {
    let users = JSON.parse(localStorage.getItem('users')) || [];
    
    const user = users.find(user => user.email === email && user.password === password);
    
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        return { success: true, message: 'Login successful!' };
    } else {
        return { success: false, message: 'Invalid email or password' };
    }
}

// Add new product
function addProduct(productData) {
    let products = JSON.parse(localStorage.getItem('products')) || [];
    
    const newProduct = {
        id: products.length + 1,
        ...productData,
        date: new Date().toISOString().split('T')[0]
    };
    
    products.push(newProduct);
    localStorage.setItem('products', JSON.stringify(products));
    
    return { success: true, message: 'Product added successfully!' };
}

// Get product by ID
function getProductById(productId) {
    let products = JSON.parse(localStorage.getItem('products')) || sampleProducts;
    return products.find(product => product.id == productId);
}

// Contact seller
function contactSeller(productId) {
    const product = getProductById(productId);
    if (product) {
        // In a real application, this would open a contact form or messaging system
        alert(`Contact ${product.seller}\nPhone: ${product.phone}\n\nPayment Instructions:\nBank Account: 082000038456\nPaybill: 222111\nAmount: KES 150 (Listing Fee)\n\nPlease pay KES 150 to complete your purchase.`);
    }
}

// Export functions for use in other files
window.viewProduct = viewProduct;
window.searchProducts = searchProducts;
window.filterByCategory = filterByCategory;
window.loadMoreProducts = loadMoreProducts;
window.registerUser = registerUser;
window.loginUser = loginUser;
window.addProduct = addProduct;
window.contactSeller = contactSeller;