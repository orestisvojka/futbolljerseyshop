// Checkout and payment handling for Tirana Sports Club

document.addEventListener('DOMContentLoaded', function() {
    const checkoutForm = document.getElementById('checkout-form');
    const placeOrderBtn = document.getElementById('place-order-btn');
    
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handleCheckoutSubmit);
    }
    
    // Format card number input
    const cardNumberInput = document.getElementById('cardNumber');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', formatCardNumber);
        cardNumberInput.addEventListener('blur', validateCardNumber);
    }
    
    // Format expiry date input
    const expiryDateInput = document.getElementById('expiryDate');
    if (expiryDateInput) {
        expiryDateInput.addEventListener('input', formatExpiryDate);
        expiryDateInput.addEventListener('blur', validateExpiryDate);
    }
    
    // Validate CVV
    const cvvInput = document.getElementById('cvv');
    if (cvvInput) {
        cvvInput.addEventListener('blur', validateCVV);
    }
    
    // Format phone number
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', formatPhoneNumber);
    }
});

// Handle checkout form submission
function handleCheckoutSubmit(event) {
    event.preventDefault();
    
    // Check if cart is empty
    if (isCartEmpty()) {
        showNotification('Your cart is empty', true);
        setTimeout(() => {
            window.location.href = 'cart.html';
        }, 2000);
        return;
    }
    
    // Validate form
    if (!validateCheckoutForm()) {
        showNotification('Please check the form for errors', true);
        return;
    }
    
    // Disable button and show loading state
    const submitBtn = document.getElementById('place-order-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Processing Order...';
    submitBtn.disabled = true;
    
    // Simulate payment processing
    processPayment()
        .then(success => {
            if (success) {
                // Save order data
                saveOrderData();
                // Clear cart
                clearCart();
                // Show success message
                showOrderSuccess();
            } else {
                showNotification('Payment failed. Please try again.', true);
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        })
        .catch(error => {
            console.error('Payment error:', error);
            showNotification('An error occurred. Please try again.', true);
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        });
}

// Validate checkout form
function validateCheckoutForm() {
    const form = document.getElementById('checkout-form');
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;
    
    // Clear previous errors
    clearAllFieldErrors();
    
    // Check all required fields
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            highlightFieldError(field, 'This field is required');
        }
    });
    
    // Validate email format
    const emailField = document.getElementById('email');
    if (emailField.value && !isValidEmail(emailField.value)) {
        isValid = false;
        highlightFieldError(emailField, 'Please enter a valid email address');
    }
    
    // Validate Albanian phone number
    const phoneField = document.getElementById('phone');
    if (phoneField.value && !isValidAlbanianPhone(phoneField.value)) {
        isValid = false;
        highlightFieldError(phoneField, 'Please enter a valid Albanian phone number');
    }
    
    // Validate card number if card payment selected
    const cardPayment = document.querySelector('input[name="payment"]:checked');
    if (cardPayment && cardPayment.value === 'card') {
        const cardNumberField = document.getElementById('cardNumber');
        if (cardNumberField.value && !isValidCardNumber(cardNumberField.value.replace(/\s/g, ''))) {
            isValid = false;
            highlightFieldError(cardNumberField, 'Please enter a valid card number');
        }
        
        // Validate expiry date
        const expiryDateField = document.getElementById('expiryDate');
        if (expiryDateField.value && !isValidExpiryDate(expiryDateField.value)) {
            isValid = false;
            highlightFieldError(expiryDateField, 'Please enter a valid expiry date (MM/YY)');
        }
        
        // Validate CVV
        const cvvField = document.getElementById('cvv');
        if (cvvField.value && !isValidCVV(cvvField.value)) {
            isValid = false;
            highlightFieldError(cvvField, 'Please enter a valid CVV (3-4 digits)');
        }
    }
    
    return isValid;
}

// Process payment (simulated)
function processPayment() {
    return new Promise((resolve) => {
        // Simulate API call to payment processor
        setTimeout(() => {
            // For demo purposes, 90% success rate
            const success = Math.random() < 0.9;
            resolve(success);
        }, 2500);
    });
}

// Save order data to localStorage
function saveOrderData() {
    try {
        const form = document.getElementById('checkout-form');
        const formData = new FormData(form);
        const orderData = {
            customer: {
                firstName: formData.get('firstName'),
                lastName: formData.get('lastName'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                address: formData.get('address'),
                city: formData.get('city'),
                postalCode: formData.get('postalCode')
            },
            paymentMethod: formData.get('payment'),
            items: getCart(),
            total: calculateCartTotal().total,
            orderDate: new Date().toISOString(),
            orderId: generateOrderId()
        };
        
        // Save order to localStorage
        localStorage.setItem('tiranaSportsLastOrder', JSON.stringify(orderData));
    } catch (error) {
        console.error('Error saving order data:', error);
    }
}

// Generate unique order ID
function generateOrderId() {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substr(2, 5).toUpperCase();
    return `TSC-${timestamp}-${random}`;
}

// Show order success
function showOrderSuccess() {
    try {
        const orderData = JSON.parse(localStorage.getItem('tiranaSportsLastOrder'));
        
        // Replace checkout form with success message
        const checkoutContent = document.querySelector('.checkout-content');
        checkoutContent.innerHTML = `
            <div class="success-message">
                <div class="success-icon">⚽</div>
                <h2>Faleminderit! Order Confirmed!</h2>
                <p>Thank you for supporting Tirana Sports Club. Your order has been successfully processed and will be shipped within 24 hours.</p>
                <div class="order-details">
                    <p><strong>Order ID:</strong> ${orderData.orderId}</p>
                    <p><strong>Total:</strong> ${orderData.total} ALL</p>
                    <p><strong>Email:</strong> ${orderData.customer.email}</p>
                    <p><strong>Shipping to:</strong> ${orderData.customer.address}, ${orderData.customer.city}</p>
                </div>
                <p style="margin-top: 1rem; color: var(--text-light);">You will receive a confirmation email shortly.</p>
                <div style="margin-top: 2rem;">
                    <a href="index.html" class="btn btn-primary">Continue Shopping</a>
                </div>
            </div>
        `;
    } catch (error) {
        console.error('Error showing order success:', error);
    }
}

// Utility functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidAlbanianPhone(phone) {
    const phoneRegex = /^\+355\s?\d{2}\s?\d{3}\s?\d{3,4}$/;
    return phoneRegex.test(phone);
}

function isValidCardNumber(cardNumber) {
    // Basic Luhn algorithm check
    if (!/^\d+$/.test(cardNumber)) return false;
    
    let sum = 0;
    let isEven = false;
    
    for (let i = cardNumber.length - 1; i >= 0; i--) {
        let digit = parseInt(cardNumber[i]);
        
        if (isEven) {
            digit *= 2;
            if (digit > 9) {
                digit -= 9;
            }
        }
        
        sum += digit;
        isEven = !isEven;
    }
    
    return sum % 10 === 0;
}

function isValidExpiryDate(expiryDate) {
    const regex = /^(0[1-9]|1[0-2])\/([0-9]{2})$/;
    if (!regex.test(expiryDate)) return false;
    
    const [month, year] = expiryDate.split('/');
    const expiry = new Date(2000 + parseInt(year), parseInt(month));
    const now = new Date();
    
    return expiry > now;
}

function isValidCVV(cvv) {
    return /^\d{3,4}$/.test(cvv);
}

function formatCardNumber(event) {
    let value = event.target.value.replace(/\s/g, '').replace(/\D/g, '');
    let formattedValue = '';
    
    for (let i = 0; i < value.length; i++) {
        if (i > 0 && i % 4 === 0) {
            formattedValue += ' ';
        }
        formattedValue += value[i];
    }
    
    event.target.value = formattedValue.substring(0, 19);
}

function formatExpiryDate(event) {
    let value = event.target.value.replace(/\D/g, '');
    
    if (value.length >= 2) {
        event.target.value = value.substring(0, 2) + '/' + value.substring(2, 4);
    } else {
        event.target.value = value;
    }
}

function formatPhoneNumber(event) {
    let value = event.target.value.replace(/\D/g, '');
    
    if (value.startsWith('355')) {
        value = '+' + value;
    } else if (!value.startsWith('+355') && value.length > 0) {
        value = '+355 ' + value;
    }
    
    // Format: +355 XX XXX XXXX
    if (value.length > 4) value = value.substring(0, 4) + ' ' + value.substring(4);
    if (value.length > 7) value = value.substring(0, 7) + ' ' + value.substring(7);
    if (value.length > 11) value = value.substring(0, 11) + ' ' + value.substring(11);
    
    event.target.value = value.substring(0, 15);
}

function validateCardNumber(event) {
    const field = event.target;
    const value = field.value.replace(/\s/g, '');
    
    if (value && !isValidCardNumber(value)) {
        highlightFieldError(field, 'Please enter a valid card number');
    } else {
        removeFieldError(field);
    }
}

function validateExpiryDate(event) {
    const field = event.target;
    
    if (field.value && !isValidExpiryDate(field.value)) {
        highlightFieldError(field, 'Please enter a valid expiry date (MM/YY)');
    } else {
        removeFieldError(field);
    }
}

function validateCVV(event) {
    const field = event.target;
    
    if (field.value && !isValidCVV(field.value)) {
        highlightFieldError(field, 'Please enter a valid CVV (3-4 digits)');
    } else {
        removeFieldError(field);
    }
}

function highlightFieldError(field, message = 'This field is required') {
    field.style.borderColor = '#e74c3c';
    
    // Remove existing error message
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    
    // Add error message
    const errorElement = document.createElement('div');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    
    field.parentNode.appendChild(errorElement);
}

function removeFieldError(field) {
    field.style.borderColor = '';
    
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
}

function clearAllFieldErrors() {
    const errorElements = document.querySelectorAll('.field-error');
    errorElements.forEach(element => element.remove());
    
    const fields = document.querySelectorAll('.form-group input');
    fields.forEach(field => {
        field.style.borderColor = '';
    });
}