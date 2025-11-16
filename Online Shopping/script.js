// Get the cart from localStorage or initialize an empty array
function getCart() {
    const storedCart = localStorage.getItem('cart');
    return storedCart ? JSON.parse(storedCart) : [];
}

// Save the cart back to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Initialize cart
let cart = getCart();

// Add an item to the cart
function addToCart(productName, price) {
    cart.push({ name: productName, price: price });
    alert(productName + " has been added to your cart!");
    saveCart(); // Save the cart to localStorage
    displayCart(); // Update the display after adding the product
}

// Display the cart items with a "Remove" button
function displayCart() {
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = '';

    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty.</p>';
    } else {
        cart.forEach((item, index) => {
            cartItems.innerHTML += `
                <p>${item.name} - ₹${item.price}
                    <button onclick="removeFromCart(${index})">Remove</button>
                </p>`;
        });
    }
}

// Remove a specific item from the cart by index
function removeFromCart(index) {
    cart.splice(index, 1); // Remove the item at the given index
    saveCart(); // Save the updated cart
    displayCart(); // Update the display
}

// Checkout function that clears the cart
function checkout() {
    if (cart.length > 0) {
        alert("Proceeding to checkout...");
        cart = []; // Clear the cart array
        saveCart(); // Clear the cart in localStorage
        displayCart(); // Update the display
    } else {
        alert("Your cart is empty!");
    }
}

// Initialize the cart display on page load
document.addEventListener('DOMContentLoaded', displayCart);
