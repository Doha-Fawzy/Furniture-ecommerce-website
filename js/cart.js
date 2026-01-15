// cart.js - Cart management functionality
// Save this file as: js/cart.js

/**
 * Get cart from localStorage
 * @returns {Array} Array of cart items
 */
function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

/**
 * Save cart to localStorage
 * @param {Array} cart - Cart items array
 */
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

/**
 * Get all products from localStorage
 * @returns {Array} Array of products
 */
function getProducts() {
    const products = localStorage.getItem('products');
    return products ? JSON.parse(products) : [];
}

/**
 * Find product by ID
 * @param {number} productId - Product ID
 * @returns {Object|null} Product object or null
 */
function findProduct(productId) {
    const products = getProducts();
    return products.find(p => p.id === parseInt(productId));
}

/**
 * Add item to cart
 * @param {number} productId - Product ID to add
 * @param {number} quantity - Quantity to add (default: 1)
 */
function addToCart(productId, quantity = 1) {
    const product = findProduct(productId);
    
    if (!product) {
        console.error('Product not found');
        return;
    }
    
    const cart = getCart();
    const existingItem = cart.find(item => item.id === parseInt(productId));
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image, // Make sure image is included
            quantity: quantity
        });
    }
    
    saveCart(cart);
    showNotification('Item added to cart!');
}

/**
 * Remove item from cart
 * @param {number} productId - Product ID to remove
 */
function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== parseInt(productId));
    saveCart(cart);
    showNotification('Item removed from cart');
}

/**
 * Update item quantity in cart
 * @param {number} productId - Product ID
 * @param {number} quantity - New quantity
 */
function updateQuantity(productId, quantity) {
    const cart = getCart();
    const item = cart.find(item => item.id === parseInt(productId));
    
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = quantity;
            saveCart(cart);
        }
    }
}

/**
 * Calculate cart total
 * @returns {number} Total price
 */
function getCartTotal() {
    const cart = getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

/**
 * Get total number of items in cart
 * @returns {number} Total items count
 */
function getCartItemCount() {
    const cart = getCart();
    return cart.reduce((count, item) => count + item.quantity, 0);
}

/**
 * Update cart count badge in navigation
 */
function updateCartCount() {
    const cartBadge = document.getElementById('cart-count');
    if (cartBadge) {
        const count = getCartItemCount();
        if (count > 0) {
            cartBadge.textContent = count;
            cartBadge.classList.remove('hidden');
        } else {
            cartBadge.classList.add('hidden');
        }
    }
}

/**
 * Clear entire cart
 */
function clearCart() {
    localStorage.removeItem('cart');
    updateCartCount();
}

/**
 * Show notification message
 * @param {string} message - Message to display
 */
function showNotification(message) {
    // Remove existing notification if any
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification fixed top-20 right-4 bg-peach-400 text-white px-6 py-3 rounded-full shadow-lg z-50 transition-all';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Fade in
    setTimeout(() => {
        notification.style.opacity = '1';
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

/**
 * Format price to currency
 * @param {number} price - Price to format
 * @returns {string} Formatted price
 */
function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

/**
 * Save order to localStorage for confirmation page
 * @param {Object} orderData - Order information
 */
function saveOrder(orderData) {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const order = {
        id: Date.now(),
        date: new Date().toISOString(),
        items: getCart(),
        total: getCartTotal(),
        customer: orderData
    };
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    localStorage.setItem('lastOrder', JSON.stringify(order));
    return order;
}

/**
 * Get last order from localStorage
 * @returns {Object|null} Last order or null
 */
function getLastOrder() {
    const order = localStorage.getItem('lastOrder');
    return order ? JSON.parse(order) : null;
}

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
});