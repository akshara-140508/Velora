
// VELORA - ORDER HISTORY

// Get the order history from localStorage
const orders = JSON.parse(localStorage.getItem("veloraOrders")) || [];

// Get the HTML elements
const ordersContainer = document.getElementById("ordersContainer");
const emptyOrders = document.getElementById("emptyOrders");

// Function to display all orders
function displayOrders() {

    // Check whether any orders exist
    if (orders.length === 0) {
        emptyOrders.hidden = false;
        return;
    }

    emptyOrders.hidden = true;

    // Display each order
    orders.forEach(function(order) {

        const orderCard = document.createElement("div");
        orderCard.classList.add("order-card");

        let itemsHTML = "";

        // Display products in this order
        order.items.forEach(function(item) {

            itemsHTML += `
                <div class="order-history-item">

                    <img src="${item.image}" alt="${item.name}">

                    <div>
                        <h3>${item.name}</h3>
                        <p>Quantity: ${item.quantity}</p>
                        <p>Price: ₹${(item.price * item.quantity).toLocaleString("en-IN")}</p>
                    </div>

                </div>
            `;
        });

        // Create the order card
        orderCard.innerHTML = `
            <div class="order-card-header">

                <div>
                    <h2>${order.orderNumber}</h2>
                    <p>${order.orderDate}</p>
                </div>

                <span class="order-status">Order Placed</span>

            </div>

            <div class="order-products">
                ${itemsHTML}
            </div>

            <div class="order-history-total">
                <strong>Total: ₹${order.total.toLocaleString("en-IN")}</strong>
            </div>
        `;

        ordersContainer.appendChild(orderCard);

    });
}

// Run the function
displayOrders();
