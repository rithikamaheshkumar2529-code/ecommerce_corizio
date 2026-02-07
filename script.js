// Products Data
const products = [
    { id: 1, name: 'Wireless Headphones', category: 'electronics', price: 89.99, emoji: '🎧' },
    { id: 2, name: 'Smart Watch', category: 'electronics', price: 199.99, emoji: '⌚' },
    { id: 3, name: 'Laptop Stand', category: 'electronics', price: 49.99, emoji: '💻' },
    { id: 4, name: 'Mechanical Keyboard', category: 'electronics', price: 129.99, emoji: '⌨️' },
    { id: 5, name: 'Denim Jacket', category: 'fashion', price: 79.99, emoji: '🧥' },
    { id: 6, name: 'Running Shoes', category: 'fashion', price: 119.99, emoji: '👟' },
    { id: 7, name: 'Sunglasses', category: 'fashion', price: 59.99, emoji: '🕶️' },
    { id: 8, name: 'Backpack', category: 'fashion', price: 69.99, emoji: '🎒' },
    { id: 9, name: 'Coffee Maker', category: 'home', price: 89.99, emoji: '☕' },
    { id: 10, name: 'Table Lamp', category: 'home', price: 39.99, emoji: '💡' },
    { id: 11, name: 'Plant Pot', category: 'home', price: 24.99, emoji: '🪴' },
    { id: 12, name: 'Wall Clock', category: 'home', price: 34.99, emoji: '🕐' }
];

// State
let cart = [];
let currentUser = null;
let isSignUp = false;
let currentCategory = 'all';

// DOM Elements
let authPage;
let shopPage;
let authForm;
let authTitle;
let authSubmitBtn;
let authToggleText;
let authToggleLink;
let productsGrid;
let cartIcon;
let cartSidebar;
let closeCart;
let overlay;
let cartItems;
let cartCount;
let cartTotal;
let checkoutBtn;
let userInfo;
let userEmail;
let logoutBtn;
let filterBtns;

// Initialize DOM elements after page loads
function initializeDOM() {
    authPage = document.getElementById('authPage');
    shopPage = document.getElementById('shopPage');
    authForm = document.getElementById('authForm');
    authTitle = document.getElementById('authTitle');
    authSubmitBtn = document.getElementById('authSubmitBtn');
    authToggleText = document.getElementById('authToggleText');
    authToggleLink = document.getElementById('authToggleLink');
    productsGrid = document.getElementById('productsGrid');
    cartIcon = document.getElementById('cartIcon');
    cartSidebar = document.getElementById('cartSidebar');
    closeCart = document.getElementById('closeCart');
    overlay = document.getElementById('overlay');
    cartItems = document.getElementById('cartItems');
    cartCount = document.getElementById('cartCount');
    cartTotal = document.getElementById('cartTotal');
    checkoutBtn = document.getElementById('checkoutBtn');
    userInfo = document.getElementById('userInfo');
    userEmail = document.getElementById('userEmail');
    logoutBtn = document.getElementById('logoutBtn');
    filterBtns = document.querySelectorAll('.filter-btn');
}

// Initialize
function init() {
    initializeDOM();
    
    // Check if user is logged in
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showShop();
    }

    // Load cart from localStorage
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }

    renderProducts();
    attachEventListeners();
}

// Attach Event Listeners
function attachEventListeners() {
    // Auth Toggle
    authToggleLink.addEventListener('click', toggleAuthMode);

    // Auth Form Submit
    authForm.addEventListener('submit', handleAuthSubmit);

    // Logout
    logoutBtn.addEventListener('click', handleLogout);

    // Filter Products
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => handleFilter(btn));
    });

    // Cart Controls
    cartIcon.addEventListener('click', openCart);
    closeCart.addEventListener('click', closeCartSidebar);
    overlay.addEventListener('click', closeCartSidebar);
    checkoutBtn.addEventListener('click', handleCheckout);
}

// Auth Toggle
function toggleAuthMode() {
    isSignUp = !isSignUp;
    if (isSignUp) {
        authTitle.textContent = 'Sign Up';
        authSubmitBtn.textContent = 'Sign Up';
        authToggleText.textContent = 'Already have an account? ';
        authToggleLink.textContent = 'Sign In';
    } else {
        authTitle.textContent = 'Sign In';
        authSubmitBtn.textContent = 'Sign In';
        authToggleText.textContent = "Don't have an account? ";
        authToggleLink.textContent = 'Sign Up';
    }
}

// Auth Form Submit
function handleAuthSubmit(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (isSignUp) {
        // Sign Up
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        if (users.find(u => u.email === email)) {
            alert('Email already exists!');
            return;
        }
        users.push({ email, password });
        localStorage.setItem('users', JSON.stringify(users));
        alert('Account created successfully! Please sign in.');
        toggleAuthMode();
    } else {
        // Sign In
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);
        if (user || email === 'demo@shop.com') {
            currentUser = { email };
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            showShop();
        } else {
            alert('Invalid credentials! Try demo@shop.com with any password.');
        }
    }
}

// Show Shop
function showShop() {
    authPage.classList.add('hidden');
    shopPage.classList.remove('hidden');
    userInfo.classList.remove('hidden');
    userEmail.textContent = currentUser.email;
}

// Logout
function handleLogout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    authPage.classList.remove('hidden');
    shopPage.classList.add('hidden');
    userInfo.classList.add('hidden');
    authForm.reset();
}

// Render Products
function renderProducts() {
    const filteredProducts = currentCategory === 'all' 
        ? products 
        : products.filter(p => p.category === currentCategory);

    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// Filter Products
function handleFilter(btn) {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCategory = btn.dataset.category;
    renderProducts();
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartUI();
    
    // Show cart briefly
    openCart();
}

// Update Cart UI
function updateCartUI() {
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <p>Your cart is empty</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">${item.emoji}</div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="cart-item-quantity">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                    <button class="remove-item" onclick="removeItem(${item.id})">Remove</button>
                </div>
            </div>
        `).join('');
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `$${total.toFixed(2)}`;
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeItem(productId);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

// Remove Item
function removeItem(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

// Save Cart
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Open Cart
function openCart() {
    cartSidebar.classList.add('open');
    overlay.classList.add('active');
}

// Close Cart
function closeCartSidebar() {
    cartSidebar.classList.remove('open');
    overlay.classList.remove('active');
}

// Checkout
function handleCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Thank you for your purchase!\nTotal: $${total.toFixed(2)}\n\nThis is a demo - no actual payment processed.`);
    cart = [];
    saveCart();
    updateCartUI();
    closeCartSidebar();
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
