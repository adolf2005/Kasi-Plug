// --- PRODUCT DATA ---
const products = [
    // T-Shirts
    { id: 1, name: "Oversized Graphic Tee", price: 299, category: "tshirt", image: "https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=600", sizes: ["S","M","L","XL"], colors: ["Black","White","Grey"] },
    { id: 2, name: "Custom Print Tee", price: 349, category: "tshirt", image: "https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=600", sizes: ["S","M","L","XL"], colors: ["White","Navy","Red"] },
    { id: 3, name: "Vintage Wash Tee", price: 329, category: "tshirt", image: "https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=600", sizes: ["S","M","L","XL"], colors: ["Washed Black","Olive"] },
    // Hoodies
    { id: 4, name: "Heavyweight Hoodie", price: 699, category: "hoodie", image: "https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg?auto=compress&cs=tinysrgb&w=600", sizes: ["S","M","L","XL","XXL"], colors: ["Black","Grey","Navy"] },
    { id: 5, name: "Zip-Up Street Hoodie", price: 749, category: "hoodie", image: "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600", sizes: ["S","M","L","XL"], colors: ["Charcoal","Burgundy"] },
    // Jeans/Pants
    { id: 6, name: "Baggy Denim Jeans", price: 649, category: "jeans", image: "https://images.pexels.com/photos/1082529/pexels-photo-1082529.jpeg?auto=compress&cs=tinysrgb&w=600", sizes: ["28","30","32","34","36"], colors: ["Light Blue","Dark Blue","Black"] },
    { id: 7, name: "Cargo Pants", price: 599, category: "jeans", image: "https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=600", sizes: ["S","M","L","XL"], colors: ["Olive","Black","Khaki"] },
    { id: 8, name: "Slim Fit Jeans", price: 579, category: "jeans", image: "https://images.pexels.com/photos/52518/jeans-pants-blue-shop-52518.jpeg?auto=compress&cs=tinysrgb&w=600", sizes: ["28","30","32","34"], colors: ["Indigo","Washed Black"] },
    // Shoes
    { id: 9, name: "High-Top Sneakers", price: 899, category: "shoes", image: "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600", sizes: ["6","7","8","9","10","11"], colors: ["White","Black","Red"] },
    { id: 10, name: "Chunky Street Shoes", price: 999, category: "shoes", image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=600", sizes: ["6","7","8","9","10"], colors: ["Grey","White","Black"] },
    { id: 11, name: "Canvas Low-Tops", price: 499, category: "shoes", image: "https://images.pexels.com/photos/1280064/pexels-photo-1280064.jpeg?auto=compress&cs=tinysrgb&w=600", sizes: ["6","7","8","9","10","11"], colors: ["Black","White","Navy"] },
    // Jackets
    { id: 12, name: "Puffer Jacket", price: 1199, category: "jacket", image: "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600", sizes: ["S","M","L","XL"], colors: ["Black","Olive"] },
    { id: 13, name: "Denim Jacket", price: 899, category: "jacket", image: "https://images.pexels.com/photos/1124465/pexels-photo-1124465.jpeg?auto=compress&cs=tinysrgb&w=600", sizes: ["S","M","L","XL"], colors: ["Blue","Black"] }
];

// --- CART STATE ---
let cart = JSON.parse(localStorage.getItem('chekiCart')) || [];

// --- DOM ELEMENTS ---
const cartDrawer = document.getElementById('cartDrawer');
const cartBtn = document.getElementById('cartBtn');
const closeCart = document.getElementById('closeCart');
const cartItemsEl = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');
const cartCountEl = document.getElementById('cartCount');
const checkoutBtn = document.getElementById('checkoutBtn');

// --- RENDER PRODUCTS ---
function renderProducts(containerId, filter = 'all') {
    const container = document.getElementById(containerId);
    if (!container) return;
    const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
    container.innerHTML = filtered.map(p => `
        <div class="product-card" data-id="${p.id}">
            <img src="${p.image}" alt="${p.name}" loading="lazy">
            <div class="product-info">
                <h3>${p.name}</h3>
                <div class="price">R${p.price}</div>
                <div class="options">
                    <select class="size-select">${p.sizes.map(s => `<option value="${s}">${s}</option>`).join('')}</select>
                    <select class="color-select">${p.colors.map(c => `<option value="${c}">${c}</option>`).join('')}</select>
                </div>
                <button class="add-btn" onclick="addToCart(${p.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

// --- ADD TO CART ---
window.addToCart = function(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    const card = document.querySelector(`.product-card[data-id="${id}"]`);
    const size = card.querySelector('.size-select').value;
    const color = card.querySelector('.color-select').value;
    
    const existing = cart.find(item => item.id === id && item.size === size && item.color === color);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ id, name: product.name, price: product.price, size, color, qty: 1 });
    }
    saveCart();
    updateCartUI();
    openCart();
};

// --- SAVE & UPDATE UI ---
function saveCart() {
    localStorage.setItem('chekiCart', JSON.stringify(cart));
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
    if (cartCountEl) cartCountEl.textContent = totalItems;
    
    if (cartItemsEl) {
        if (cart.length === 0) {
            cartItemsEl.innerHTML = '<p style="color:#888;text-align:center;margin-top:2rem;">Your cart is empty.</p>';
        } else {
            cartItemsEl.innerHTML = cart.map((item, index) => `
                <div class="cart-item">
                    <div class="item-details">
                        <strong>${item.name}</strong>
                        <div class="item-meta">${item.size} / ${item.color} × ${item.qty}</div>
                    </div>
                    <div>R${item.price * item.qty}</div>
                    <button class="remove-item" onclick="removeFromCart(${index})">&times;</button>
                </div>
            `).join('');
        }
    }
    
    const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    if (cartTotalEl) cartTotalEl.textContent = `R${total}`;
}

window.removeFromCart = function(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartUI();
};

// --- CART DRAWER ---
function openCart() {
    if (cartDrawer) cartDrawer.classList.add('open');
}
function closeCartDrawer() {
    if (cartDrawer) cartDrawer.classList.remove('open');
}

if (cartBtn) cartBtn.addEventListener('click', openCart);
if (closeCart) closeCart.addEventListener('click', closeCartDrawer);

// --- WHATSAPP CHECKOUT ---
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Your cart is empty.');
            return;
        }
        const phone = '277429103';
        let message = 'Hi Cheki Plug, I would like to order:%0A%0A';
        cart.forEach(item => {
            message += `• ${item.name} (${item.size}, ${item.color}) x${item.qty} - R${item.price * item.qty}%0A`;
        });
        const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
        message += `%0A*Total: R${total}*%0A%0APlease confirm availability and delivery.`;
        
        const url = `https://wa.me/${phone}?text=${message}`;
        window.open(url, '_blank');
    });
}

// --- FILTERS (Shop Page) ---
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProducts('shopGrid', btn.dataset.filter);
    });
});

// --- SCROLL REVEAL (IntersectionObserver fallback) ---
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// --- INIT ---
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('featuredGrid')) {
        const featured = products.slice(0, 4);
        const grid = document.getElementById('featuredGrid');
        grid.innerHTML = featured.map(p => `
            <div class="product-card" data-id="${p.id}">
                <img src="${p.image}" alt="${p.name}" loading="lazy">
                <div class="product-info">
                    <h3>${p.name}</h3>
                    <div class="price">R${p.price}</div>
                    <div class="options">
                        <select class="size-select">${p.sizes.map(s => `<option value="${s}">${s}</option>`).join('')}</select>
                        <select class="color-select">${p.colors.map(c => `<option value="${c}">${c}</option>`).join('')}</select>
                    </div>
                    <button class="add-btn" onclick="addToCart(${p.id})">Add to Cart</button>
                </div>
            </div>
        `).join('');
    }
    
    if (document.getElementById('shopGrid')) {
        renderProducts('shopGrid', 'all');
    }
    
    updateCartUI();
});
