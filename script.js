// Product Data
const products = [
    {
        id: 1,
        name: "Rose Water Facial Mist",
        category: "skincare",
        price: 850,
        image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=800"
    },
    {
        id: 2,
        name: "Silk Matte Lip Tint",
        category: "makeup",
        price: 1200,
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800"
    },
    {
        id: 3,
        name: "Argan Oil Hair Serum",
        category: "haircare",
        price: 1500,
        image: "https://images.unsplash.com/photo-1527799822344-42ad8c5827d0?q=80&w=800"
    },
    {
        id: 4,
        name: "Midnight Jasmine Perfume",
        category: "fragrance",
        price: 3500,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800"
    },
    {
        id: 5,
        name: "Radiance Face Oil",
        category: "skincare",
        price: 1800,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800"
    },
    {
        id: 6,
        name: "Velvet Eye Palette",
        category: "makeup",
        price: 2200,
        image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=800"
    }
];

// State
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// DOM Elements
const navbar = document.getElementById('navbar');
const productList = document.getElementById('product-list');
const filterBtns = document.querySelectorAll('.filter-btn');
const cartToggle = document.getElementById('cart-toggle');
const cartClose = document.getElementById('cart-close');
const cartSidebar = document.getElementById('cart-sidebar');
const overlay = document.getElementById('overlay');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartTotalPrice = document.getElementById('cart-total-price');
const cartCount = document.getElementById('cart-count');

// Initialize
window.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    updateCartUI();
});

// Scroll Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Render Products
function renderProducts(productsToRender) {
    productList.innerHTML = productsToRender.map(product => `
        <div class="product-card fade-in">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <span class="price">₹${product.price.toLocaleString()}</span>
                <button class="btn btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

// Filtering
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const category = btn.getAttribute('data-category');
        const filtered = category === 'all' 
            ? products 
            : products.filter(p => p.category === category);
        
        renderProducts(filtered);
    });
});

// Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);
    
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    updateCartUI();
    openCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartUI() {
    // Total Count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.innerText = totalItems;
    
    // Items List
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-msg">Your bag is empty.</p>';
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>₹${item.price.toLocaleString()} x ${item.quantity}</p>
                    <button onclick="removeFromCart(${item.id})" style="color: red; border: none; background: none; cursor: pointer; font-size: 0.8rem;">Remove</button>
                </div>
            </div>
        `).join('');
    }
    
    // Total Price
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalPrice.innerText = `₹${total.toLocaleString()}`;
}

// Sidebar Controls
function openCart() {
    cartSidebar.classList.add('open');
    overlay.classList.add('active');
}

function closeCart() {
    cartSidebar.classList.remove('open');
    overlay.classList.remove('active');
}

cartToggle.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);

// Contact Form Simulation
const contactForm = document.getElementById('store-contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your message! Our team will get back to you shortly.');
        contactForm.reset();
    });
}
