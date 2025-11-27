// Cart management functionality for Tirana Sports Club

// Get cart from localStorage
function getCart() {
    try {
        const cart = localStorage.getItem('tiranaSportsCart');
        return cart ? JSON.parse(cart) : [];
    } catch (error) {
        console.error('Error reading cart from localStorage:', error);
        return [];
    }
}

// Save cart to localStorage
function saveCart(cart) {
    try {
        localStorage.setItem('tiranaSportsCart', JSON.stringify(cart));
    } catch (error) {
        console.error('Error saving cart to localStorage:', error);
    }
}

// Add product to cart
function addToCart(productId) {
    try {
        const cart = getCart();
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: productId,
                quantity: 1
            });
        }
        
        saveCart(cart);
        updateCartCount();
        
        // Show success message
        showNotification('Item added to cart!');
    } catch (error) {
        console.error('Error adding to cart:', error);
        showNotification('Error adding item to cart', true);
    }
}

// Remove product from cart
function removeFromCart(productId) {
    try {
        let cart = getCart();
        cart = cart.filter(item => item.id !== productId);
        saveCart(cart);
        updateCartCount();
        
        if (typeof updateCartDisplay === 'function') {
            updateCartDisplay();
        }
        
        showNotification('Item removed from cart');
    } catch (error) {
        console.error('Error removing from cart:', error);
        showNotification('Error removing item from cart', true);
    }
}

// Update cart item quantity
function updateCartItemQuantity(productId, quantity) {
    try {
        const cart = getCart();
        const item = cart.find(item => item.id === productId);
        
        if (item) {
            item.quantity = Math.max(0, quantity); // Ensure quantity is not negative
            if (item.quantity === 0) {
                removeFromCart(productId);
            } else {
                saveCart(cart);
                updateCartCount();
            }
        }
    } catch (error) {
        console.error('Error updating cart quantity:', error);
        showNotification('Error updating quantity', true);
    }
}

// Update cart count in header
function updateCartCount() {
    try {
        const cart = getCart();
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        
        const cartCountElements = document.querySelectorAll('#cart-count');
        cartCountElements.forEach(element => {
            element.textContent = totalItems;
        });
    } catch (error) {
        console.error('Error updating cart count:', error);
    }
}

// Calculate cart total
function calculateCartTotal() {
    try {
        const cart = getCart();
        let subtotal = 0;
        
        cart.forEach(item => {
            const product = getProductById(item.id);
            if (product) {
                subtotal += product.price * item.quantity;
            }
        });
        
        const shipping = 500;
        const total = subtotal + shipping;
        
        return {
            subtotal: subtotal,
            shipping: shipping,
            total: total
        };
    } catch (error) {
        console.error('Error calculating cart total:', error);
        return {
            subtotal: 0,
            shipping: 0,
            total: 0
        };
    }
}

// Show notification
function showNotification(message, isError = false) {
    try {
        // Create notification element
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${isError ? '#e74c3c' : 'var(--accent-color)'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: var(--border-radius);
            box-shadow: var(--shadow-hover);
            z-index: 10000;
            transform: translateX(400px);
            transition: transform 0.3s ease;
            font-weight: 600;
            max-width: 300px;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    } catch (error) {
        console.error('Error showing notification:', error);
    }
}

// Clear cart (for after successful purchase)
function clearCart() {
    try {
        localStorage.removeItem('tiranaSportsCart');
        updateCartCount();
    } catch (error) {
        console.error('Error clearing cart:', error);
    }
}

// Check if cart is empty
function isCartEmpty() {
    const cart = getCart();
    return cart.length === 0;
}