const products = [
    {
        id: 1,
        name: "Nova Bass Pro",
        category: "headsets",
        price: 18500,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
        rating: 4.8,
        description: "Experience the ultimate sound quality with Nova Bass Pro. Featuring active noise cancellation and 30-hour battery life."
    },
    {
        id: 2,
        name: "AirPods Pro Gen 2",
        category: "airpods",
        price: 8500,
        image: "https://images.unsplash.com/photo-1603351154351-5cf233081e35?auto=format&fit=crop&w=600&q=80",
        rating: 4.9,
        description: "The next generation of active noise cancellation. Transparency mode, personalized spatial audio, and more."
    },
    {
        id: 3,
        name: "PowerMax 20000mAh",
        category: "powerbanks",
        price: 4500,
        image: "https://images.unsplash.com/photo-1609592424398-a5f1a586d0ce?auto=format&fit=crop&w=600&q=80",
        rating: 4.7,
        description: "Never run out of battery again. Fast charging support for multiple devices simultaneously."
    },
    {
        id: 4,
        name: "Transparent Case iPhone 15",
        category: "accessories",
        price: 1200,
        image: "https://images.unsplash.com/photo-1603313012110-67df90558190?auto=format&fit=crop&w=600&q=80",
        rating: 4.5,
        description: "Crystal clear protection for your iPhone 15. Shock-absorbent corners and anti-yellowing technology."
    },
    {
        id: 5,
        name: "Sony XM5 Wireless",
        category: "headsets",
        price: 95000,
        image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=600&q=80",
        rating: 5.0,
        description: "Industry-leading noise cancellation. Exceptional sound quality and crystal-clear hands-free calling."
    },
    {
        id: 6,
        name: "Galaxy Buds 2 Pro",
        category: "airpods",
        price: 32000,
        image: "https://images.unsplash.com/photo-1627989335759-4fef00388d1d?auto=format&fit=crop&w=600&q=80",
        rating: 4.6,
        description: "24-bit Hi-Fi audio for a studio-quality listening experience. Intelligent ANC and ergonomic design."
    },
    {
        id: 7,
        name: "Fast Charger 30W",
        category: "accessories",
        price: 3500,
        image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80",
        rating: 4.8,
        description: "Charge your devices up to 50% in just 30 minutes. Compact and safe."
    },
    {
        id: 8,
        name: "Gaming Headset RGB",
        category: "headsets",
        price: 7500,
        image: "https://images.unsplash.com/photo-1612443315729-ea3c75f22e70?auto=format&fit=crop&w=600&q=80",
        rating: 4.4,
        description: "Immersive 7.1 surround sound with customizable RGB lighting. Comfortable memory foam ear cushions."
    }
];

// Initialize Cart from LocalStorage
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const countElement = document.getElementById('cart-count');
    if (countElement) {
        const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
        countElement.innerText = totalItems;
        // Animation
        countElement.classList.add('animate-bounce');
        setTimeout(() => countElement.classList.remove('animate-bounce'), 1000);
    }
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();

    // Show toast or alert
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-xl z-50 flex items-center gap-2 transform translate-y-20 transition-all duration-300';
    toast.innerHTML = `<ion-icon name="checkmark-circle"></ion-icon> Added to cart!`;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.transform = 'translateY(0)';
    }, 100);

    setTimeout(() => {
        toast.style.transform = 'translateY(150px)';
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}

// Render Products
function renderProducts(containerId, filterCategory = null, limit = null) {
    const container = document.getElementById(containerId);
    if (!container) return;

    let filteredProducts = filterCategory
        ? products.filter(p => p.category === filterCategory)
        : products;

    if (limit) {
        filteredProducts = filteredProducts.slice(0, limit);
    }

    container.innerHTML = filteredProducts.map(product => `
        <div class="glass-card rounded-2xl overflow-hidden group relative flex flex-col h-full">
            <div class="relative h-64 overflow-hidden cursor-pointer" onclick="window.location.href='product.html?id=${product.id}'">
                <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover transition duration-500 group-hover:scale-110">
                <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                    <span class="text-white font-bold text-lg">View Details</span>
                </div>
            </div>
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-2">
                    <span class="text-xs font-semibold text-primary uppercase tracking-wider bg-primary/10 px-2 py-1 rounded">${product.category}</span>
                    <div class="flex items-center text-yellow-400 text-sm">
                        <ion-icon name="star"></ion-icon>
                        <span class="ml-1 text-gray-400">${product.rating}</span>
                    </div>
                </div>
                <h3 class="text-xl font-bold mb-2 group-hover:text-primary transition truncate cursor-pointer" onclick="window.location.href='product.html?id=${product.id}'">${product.name}</h3>
                <div class="flex justify-between items-center mt-auto">
                    <span class="text-2xl font-bold gradient-text">LKR ${product.price.toLocaleString()}</span>
                    <button onclick="addToCart(${product.id})" class="bg-white text-dark w-10 h-10 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition shadow-lg">
                        <ion-icon name="cart-outline" class="text-xl"></ion-icon>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Render Product Details Page
function renderProductDetails() {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));
    const container = document.getElementById('product-details-container');

    if (!container || !id) return;

    const product = products.find(p => p.id === id);

    if (!product) {
        container.innerHTML = `<div class="text-center text-2xl text-gray-400 py-20">Product not found</div>`;
        return;
    }

    container.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div class="relative">
                <div class="aspect-square rounded-3xl overflow-hidden glass-card p-2">
                    <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover rounded-2xl">
                </div>
            </div>
            <div class="flex flex-col justify-center">
                <span class="text-sm text-primary font-bold uppercase tracking-wider mb-2">${product.category}</span>
                <h1 class="text-4xl md:text-5xl font-bold mb-4">${product.name}</h1>
                
                <div class="flex items-center gap-4 mb-6">
                    <div class="flex text-yellow-400 text-lg">
                        <ion-icon name="star"></ion-icon>
                        <ion-icon name="star"></ion-icon>
                        <ion-icon name="star"></ion-icon>
                        <ion-icon name="star"></ion-icon>
                        <ion-icon name="star-half"></ion-icon>
                    </div>
                    <span class="text-gray-400">(${product.rating} Rating)</span>
                </div>
                
                <p class="text-gray-300 text-lg mb-8 leading-relaxed">
                    ${product.description}
                </p>
                
                <div class="text-3xl font-bold gradient-text mb-8">LKR ${product.price.toLocaleString()}</div>
                
                <div class="flex gap-4">
                    <button onclick="addToCart(${product.id})" class="flex-1 bg-gradient-to-r from-primary to-secondary text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-purple-500/30 hover:opacity-90 transition transform hover:scale-[1.02]">
                        Add to Cart
                    </button>
                    <button class="w-14 h-14 border border-gray-600 rounded-xl flex items-center justify-center hover:border-primary hover:text-primary transition">
                         <ion-icon name="heart-outline" class="text-2xl"></ion-icon>
                    </button>
                </div>
                
                <div class="mt-8 pt-8 border-t border-gray-800 grid grid-cols-2 gap-4">
                    <div class="flex items-center gap-3">
                         <ion-icon name="bus-outline" class="text-2xl text-primary"></ion-icon>
                         <span class="text-sm text-gray-400">Free Delivery</span>
                    </div>
                    <div class="flex items-center gap-3">
                         <ion-icon name="shield-checkmark-outline" class="text-2xl text-primary"></ion-icon>
                         <span class="text-sm text-gray-400">1 Year Warranty</span>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Render Related Products (Same category, excluding current)
    const relatedContainer = document.getElementById('related-products');
    if (relatedContainer) {
        const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
        relatedContainer.innerHTML = related.map(item => `
            <div class="glass-card rounded-2xl overflow-hidden group cursor-pointer" onclick="window.location.href='product.html?id=${item.id}'">
                 <div class="relative h-48 overflow-hidden">
                    <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover transition duration-500 group-hover:scale-110">
                </div>
                <div class="p-4">
                     <h3 class="font-bold mb-1 group-hover:text-primary transition truncate">${item.name}</h3>
                     <p class="text-primary font-bold">LKR ${item.price.toLocaleString()}</p>
                </div>
            </div>
        `).join('');
    }
}

// Render Cart specific items
function renderCartItems() {
    const container = document.getElementById('cart-items-container');
    const summaryTotal = document.getElementById('summary-total');
    const summarySubtotal = document.getElementById('summary-subtotal');

    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="text-center py-12">
                <ion-icon name="cart-outline" class="text-6xl text-gray-600 mb-4"></ion-icon>
                <p class="text-xl text-gray-400">Your cart is empty</p>
                <a href="shop.html" class="mt-4 inline-block text-primary hover:underline">Start Shopping</a>
            </div>
        `;
        if (summaryTotal) summaryTotal.innerText = 'LKR 0';
        if (summarySubtotal) summarySubtotal.innerText = 'LKR 0';
        return;
    }

    let total = 0;
    container.innerHTML = cart.map(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        return `
            <div class="flex items-center gap-4 bg-gray-800/50 p-4 rounded-xl mb-4 border border-gray-700">
                <img src="${item.image}" alt="${item.name}" class="w-20 h-20 object-cover rounded-lg">
                <div class="flex-1">
                    <h3 class="font-bold text-lg">${item.name}</h3>
                    <p class="text-primary text-sm">LKR ${item.price.toLocaleString()}</p>
                </div>
                <div class="flex items-center gap-3 bg-gray-900 rounded-lg p-1">
                    <button onclick="updateQuantity(${item.id}, -1)" class="w-8 h-8 flex items-center justify-center hover:bg-gray-700 rounded transition">-</button>
                    <span class="font-bold w-4 text-center">${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)" class="w-8 h-8 flex items-center justify-center hover:bg-gray-700 rounded transition">+</button>
                </div>
                <div class="text-right min-w-[100px]">
                    <p class="font-bold">LKR ${itemTotal.toLocaleString()}</p>
                    <button onclick="removeFromCart(${item.id})" class="text-red-500 text-xs hover:underline mt-1">Remove</button>
                </div>
            </div>
        `;
    }).join('');

    if (summaryTotal) summaryTotal.innerText = `LKR ${total.toLocaleString()}`;
    if (summarySubtotal) summarySubtotal.innerText = `LKR ${total.toLocaleString()}`;
}

function updateQuantity(id, change) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            saveCart();
            renderCartItems();
        }
    }
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    renderCartItems();
}

function clearCart() {
    cart = [];
    saveCart();
    renderCartItems();
}

// Checkout WhatsApp Integration
function proceedToCheckout() {
    const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const modal = document.getElementById('checkout-modal');
    if (modal) modal.classList.remove('hidden');
}

function submitOrder(event) {
    event.preventDefault();
    const name = document.getElementById('customer-name').value;
    const phone = document.getElementById('customer-phone').value;
    const address = document.getElementById('customer-address').value;

    // Construct WhatsApp Message
    let message = `*NEW ORDER - NOVA STORE*\n\n`;
    message += `*Customer Details:*\n`;
    message += `Name: ${name}\n`;
    message += `Phone: ${phone}\n`;
    message += `Address: ${address}\n\n`;
    message += `*Order Items:*\n`;

    let total = 0;
    cart.forEach(item => {
        message += `- ${item.name} (x${item.quantity}): LKR ${(item.price * item.quantity).toLocaleString()}\n`;
        total += item.price * item.quantity;
    });

    message += `\n*TOTAL: LKR ${total.toLocaleString()}*`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/94701234567?text=${encodedMessage}`; // Replace with your number

    window.open(whatsappUrl, '_blank');
    document.getElementById('checkout-modal').classList.add('hidden');
}

// Event Listeners initialization
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();

    const path = window.location.pathname;

    if (path.includes('index.html') || path.endsWith('/')) {
        renderProducts('featured-products', null, 4);
    }
    else if (path.includes('shop.html')) {
        const urlParams = new URLSearchParams(window.location.search);
        const category = urlParams.get('category');
        renderProducts('shop-products', category);
    }
    else if (path.includes('cart.html')) {
        renderCartItems();
    }
    else if (path.includes('product.html')) {
        renderProductDetails();
    }
});
