// Sample Products Data
const products = [
    {
        id: 1,
        name: 'Smart Watch',
        price: 199.99,
        description: 'Advanced fitness tracking and notifications',
        emoji: '⌚'
    },
    {
        id: 2,
        name: 'Wireless Headphones',
        price: 149.99,
        description: 'Premium sound quality with active noise cancellation',
        emoji: '🎧'
    },
    {
        id: 3,
        name: 'USB-C Cable',
        price: 19.99,
        description: 'Fast charging and data transfer',
        emoji: '🔌'
    },
    {
        id: 4,
        name: 'Phone Case',
        price: 29.99,
        description: 'Durable protection with stylish design',
        emoji: '📱'
    },
    {
        id: 5,
        name: 'Power Bank',
        price: 79.99,
        description: '20000mAh capacity, perfect for travel',
        emoji: '🔋'
    },
    {
        id: 6,
        name: 'Screen Protector',
        price: 14.99,
        description: 'Tempered glass protection for your screen',
        emoji: '🛡️'
    },
    {
        id: 7,
        name: 'Laptop Stand',
        price: 39.99,
        description: 'Ergonomic aluminum stand for better posture',
        emoji: '💻'
    },
    {
        id: 8,
        name: 'Mouse Pad',
        price: 24.99,
        description: 'Non-slip base with smooth surface',
        emoji: '🖱️'
    }
];

// Cart Array
let cart = [];

// Load products on page load
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    loadCart();
});

// Load Products from Data
function loadProducts() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        const isInCart = cart.some(item => item.id === product.id);
        const buttonClass = isInCart ? 'in-cart' : '';
        const buttonText = isInCart ? 'In Cart ✓' : 'Add to Cart';

        productCard.innerHTML = `
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-description">${product.description}</div>
                <button class="product-button ${buttonClass}" onclick="addToCart(${product.id})" id="btn-${product.id}">
                    ${buttonText}
                </button>
            </div>
        `;

        productsGrid.appendChild(productCard);
    });
}

// Add to Cart Function
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    loadCart();
    loadProducts();
    showNotification(`${product.name} added to cart!`);
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    loadCart();
    loadProducts();
}

// Update Quantity
function updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }

    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) {
        cartItem.quantity = newQuantity;
        saveCart();
        loadCart();
    }
}

// Load Cart
function loadCart() {
    const cartItemsDiv = document.getElementById('cartItems');
    const cartCountSpan = document.getElementById('cartCount');

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        cartCountSpan.textContent = '0';
        updateCartTotal();
        return;
    }

    cartItemsDiv.innerHTML = '';
    let totalItems = 0;

    cart.forEach(item => {
        totalItems += item.quantity;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)} each</div>
                <div class="cart-item-qty">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">−</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
                <div style="margin-top: 0.5rem; font-weight: bold;">
                    Subtotal: $${(item.price * item.quantity).toFixed(2)}
                </div>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
        `;

        cartItemsDiv.appendChild(cartItem);
    });

    cartCountSpan.textContent = totalItems;
    updateCartTotal();
}

// Update Cart Total
function updateCartTotal() {
    const cartTotal = document.getElementById('cartTotal');
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = '$' + total.toFixed(2);
}

// Toggle Cart Sidebar
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');

    cartSidebar.classList.toggle('active');
    cartOverlay.classList.toggle('active');
}

// Save Cart to Local Storage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Load Cart from Local Storage
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// Initialize cart from storage on load
loadCartFromStorage();

// Checkout Function
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const orderSummary = cart.map(item => 
        `${item.name} x${item.quantity} = $${(item.price * item.quantity).toFixed(2)}`
    ).join('\n');

    const message = `Order Summary:\n${orderSummary}\n\nTotal: $${total.toFixed(2)}\n\nThank you for your purchase!`;

    alert(message);
    
    // Clear cart after successful checkout
    cart = [];
    saveCart();
    loadCart();
    loadProducts();
    toggleCart();
    showNotification('Order placed successfully! 🎉');
}

// Handle Contact Form
function handleContact(event) {
    event.preventDefault();
    
    const form = event.target;
    const name = form.elements[0].value;
    const email = form.elements[1].value;
    const message = form.elements[2].value;

    // Simple validation
    if (!name || !email || !message) {
        alert('Please fill in all fields');
        return;
    }

    alert(`Thank you ${name}! We will contact you at ${email} soon.`);
    form.reset();
}

// Notification Function
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #28a745;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;

    // Add animation
    const style = document.createElement('style');
    if (!document.getElementById('notification-styles')) {
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Search/Filter Products (Optional Enhancement)
function filterProducts(searchTerm) {
    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    if (filtered.length === 0) {
        productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">No products found</p>';
        return;
    }

    filtered.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        const isInCart = cart.some(item => item.id === product.id);
        const buttonClass = isInCart ? 'in-cart' : '';
        const buttonText = isInCart ? 'In Cart ✓' : 'Add to Cart';

        productCard.innerHTML = `
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-description">${product.description}</div>
                <button class="product-button ${buttonClass}" onclick="addToCart(${product.id})">
                    ${buttonText}
                </button>
            </div>
        `;

        productsGrid.appendChild(productCard);
    });
}
