
// ==========================================
// VELORA - CHECKOUT FUNCTIONALITY
// ==========================================


// Retrieve shopping cart from localStorage
const cart = JSON.parse(localStorage.getItem("veloraCart")) || [];


// Get checkout elements
const checkoutItems = document.getElementById("checkoutItems");

const checkoutSubtotal = document.getElementById("checkoutSubtotal");

const checkoutDelivery = document.getElementById("checkoutDelivery");

const checkoutTotal = document.getElementById("checkoutTotal");


// ==========================================
// DISPLAY CHECKOUT PRODUCTS
// ==========================================

function displayCheckoutItems() {

    // Clear existing products
    checkoutItems.innerHTML = "";

    // Check whether cart is empty
    if (cart.length === 0) {

        checkoutItems.innerHTML = `
            <p>Your shopping cart is empty.</p>
        `;

        document.getElementById("placeOrderButton").disabled = true;

        return;

    }

    // Display each product
    cart.forEach(function(item) {

        const checkoutItem = document.createElement("div");

        checkoutItem.classList.add("checkout-item");

        checkoutItem.innerHTML = `

            <img
                src="${item.image}"
                alt="${item.name}"
            >

            <div class="checkout-item-info">

                <h3>${item.name}</h3>

                <p>
                    Quantity: ${item.quantity}
                </p>

                <p>
                    ₹${(item.price * item.quantity).toLocaleString("en-IN")}
                </p>

            </div>

        `;

        checkoutItems.appendChild(checkoutItem);

    });

}


// ==========================================
// CALCULATE ORDER TOTAL
// ==========================================

function calculateCheckoutTotal() {

    // Calculate subtotal
    const subtotal = cart.reduce(function(total, item) {

        return total + (item.price * item.quantity);

    }, 0);


    // Calculate delivery charge
    const delivery = subtotal === 0 ? 0 : 99;


    // Calculate final total
    const total = subtotal + delivery;


    // Display amounts
    checkoutSubtotal.textContent =
        "₹" + subtotal.toLocaleString("en-IN");

    checkoutDelivery.textContent =
        "₹" + delivery.toLocaleString("en-IN");

    checkoutTotal.textContent =
        "₹" + total.toLocaleString("en-IN");

}

// INITIALIZE CHECKOUT PAGE

displayCheckoutItems();

calculateCheckoutTotal();

// ==========================================
// PLACE ORDER FUNCTIONALITY
// ==========================================

const checkoutForm = document.getElementById("checkoutForm");

checkoutForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Do not allow empty cart orders
    if (cart.length === 0) {
        alert("Your shopping cart is empty.");
        return;
    }

    // Collect customer information
    const customer = {
        name: document.getElementById("customerName").value.trim(),
        email: document.getElementById("customerEmail").value.trim(),
        phone: document.getElementById("customerPhone").value.trim(),
        address: document.getElementById("customerAddress").value.trim(),
        city: document.getElementById("customerCity").value.trim(),
        pincode: document.getElementById("customerPincode").value.trim()
    };

    // Generate order number
    const orderNumber = "VELORA" + Date.now();

    // Calculate order total
    const subtotal = cart.reduce(function(total, item) {
        return total + (item.price * item.quantity);
    }, 0);

    const delivery = 99;

    const total = subtotal + delivery;

    // Create order details
    const order = {
        orderNumber: orderNumber,
        customer: customer,
        items: cart,
        subtotal: subtotal,
        delivery: delivery,
        total: total,
        orderDate: new Date().toLocaleString()
    };

    // Get previously saved orders
    let orders = JSON.parse(localStorage.getItem("veloraOrders")) || [];

    // Add the new order at the beginning
    orders.unshift(order);

    // Save all orders
    localStorage.setItem("veloraOrders", JSON.stringify(orders));

    // Also save the latest order separately
    localStorage.setItem("veloraLastOrder", JSON.stringify(order));
    // Clear shopping cart
    localStorage.removeItem("veloraCart");

    // Hide checkout form and summary
    document.querySelector(".checkout-container").hidden = true;

    // Show confirmation section
    const confirmation = document.getElementById("orderConfirmation");

    confirmation.hidden = false;

    // Display order number
    document.getElementById("orderNumber").textContent = orderNumber;

});
