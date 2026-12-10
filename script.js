
// ==========================================
// VELORA - PRODUCT DISPLAY
// ==========================================

// Get the product grid from HTML
const productGrid = document.getElementById("productGrid");

// Create an empty wishlist
let wishlist = JSON.parse(localStorage.getItem("veloraWishlist")) || [];

// Create an empty shopping cart
let cart = JSON.parse(localStorage.getItem("veloraCart")) || [];


// ==========================================
// DISPLAY PRODUCTS
// ==========================================

function displayProducts(productList) {

    // Clear existing products
    productGrid.innerHTML = "";

    // Loop through every product
    productList.forEach(function(product) {

        // Check whether product is in wishlist
        const isWishlisted = wishlist.some(function(item) {
            return item.id === product.id;
        });

        // Create product card
        const productCard = document.createElement("div");

        productCard.classList.add("product-card");

        // Add product information
        productCard.innerHTML = `
            <div class="product-image">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >

                <button
                    class="wishlist-button"
                    data-id="${product.id}"
                    aria-label="Add ${product.name} to wishlist">

                    ${isWishlisted ? "&#9829;" : "&#9825;"}

                </button>

            </div>

            <div class="product-info">

                <p class="product-category">
                    ${product.category}
                </p>

                <h3>${product.name}</h3>

                <p class="product-description">
                    ${product.description}
                </p>

                <p class="product-price">
                    &#8377;${product.price.toLocaleString("en-IN")}
                </p>

                <button
                    class="add-to-cart"
                    data-id="${product.id}">

                    Add to Cart

                </button>

            </div>
        `;

        // Add card to product grid
        productGrid.appendChild(productCard);

    });

}


// Display all products initially
displayProducts(products);


// ==========================================
// PRODUCT SEARCH AND CATEGORY FILTERING
// ==========================================

const searchInput = document.getElementById("productSearch");

const filterButtons = document.querySelectorAll(".filter-btn");

const noProductsMessage = document.getElementById("noProductsMessage");

// Currently selected category
let selectedCategory = "All";


// Filter products
function filterProducts() {

    const searchText = searchInput.value.toLowerCase().trim();

    const filteredProducts = products.filter(function(product) {

        const matchesSearch =
            product.name.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    // Display matching products
    displayProducts(filteredProducts);

    // Show message if no products match
    noProductsMessage.hidden = filteredProducts.length !== 0;

}


// Search when user types
searchInput.addEventListener("input", filterProducts);


// Category button clicks
filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedCategory = button.dataset.category;

        // Update active button
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        filterProducts();

    });

});


// ==========================================
// WISHLIST FUNCTIONALITY
// ==========================================

// Detect heart button clicks
productGrid.addEventListener("click", function(event) {

    const wishlistButton = event.target.closest(".wishlist-button");

    if (!wishlistButton) {
        return;
    }

    // Get product ID
    const productId = Number(wishlistButton.dataset.id);

    // Check whether product is already in wishlist
    const existingProduct = wishlist.find(function(item) {
        return item.id === productId;
    });

    if (existingProduct) {

        // Remove product from wishlist
        wishlist = wishlist.filter(function(item) {
            return item.id !== productId;
        });

    } else {

        // Find selected product
        const selectedProduct = products.find(function(item) {
            return item.id === productId;
        });

        // Add product to wishlist
        if (selectedProduct) {
            wishlist.push(selectedProduct);
        }

    }

    // Refresh product hearts
    filterProducts();

    // Refresh wishlist display
    displayWishlist();

});


// ==========================================
// DISPLAY WISHLIST PRODUCTS
// ==========================================

function displayWishlist() {
    document.getElementById("wishlistCount").textContent = wishlist.length;
    // Save wishlist in browser
localStorage.setItem("veloraWishlist", JSON.stringify(wishlist));
    const wishlistGrid = document.getElementById("wishlistGrid");

    const emptyWishlist = document.getElementById("emptyWishlist");

    // Clear existing wishlist products
    wishlistGrid.innerHTML = "";

    // Check whether wishlist is empty
    if (wishlist.length === 0) {

        emptyWishlist.hidden = false;
        return;

    }

    emptyWishlist.hidden = true;

    // Display each wishlist product
    wishlist.forEach(function(product) {

        const wishlistCard = document.createElement("div");

        wishlistCard.classList.add("product-card");

        wishlistCard.innerHTML = `

            <div class="product-image">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

            </div>

            <div class="product-info">

                <p class="product-category">
                    ${product.category}
                </p>

                <h3>${product.name}</h3>

                <p class="product-description">
                    ${product.description}
                </p>

                <p class="product-price">
                    ₹${product.price.toLocaleString("en-IN")}
                </p>

                <button
                    class="add-to-cart"
                    data-id="${product.id}">

                    Add to Cart

                </button>

                <button
                    class="remove-wishlist"
                    data-id="${product.id}">

                    Remove from Wishlist

                </button>

            </div>

        `;

        wishlistGrid.appendChild(wishlistCard);

    });

}


// ==========================================
// REMOVE PRODUCTS FROM WISHLIST
// ==========================================

document.getElementById("wishlistGrid").addEventListener("click", function(event) {

    const removeButton = event.target.closest(".remove-wishlist");

    if (!removeButton) {
        return;
    }

    const productId = Number(removeButton.dataset.id);

    // Remove selected product
    wishlist = wishlist.filter(function(item) {
        return item.id !== productId;
    });

    // Refresh wishlist
    displayWishlist();

    // Refresh product hearts
    filterProducts();

});


// Initial wishlist display
displayWishlist();


// ==========================================
// SHOPPING CART FUNCTIONALITY
// ==========================================


// ADD PRODUCTS TO CART

function addToCart(productId) {

    // Find selected product
    const selectedProduct = products.find(function(product) {
        return product.id === productId;
    });

    if (!selectedProduct) {
        return;
    }

    // Check whether product is already in cart
    const existingProduct = cart.find(function(item) {
        return item.id === productId;
    });

    if (existingProduct) {

        // Increase quantity
        existingProduct.quantity++;

    } else {

        // Add new product to cart
        cart.push({
            ...selectedProduct,
            quantity: 1
        });

    }

    // Update cart display
    updateCart();

}


// ==========================================
// DETECT ADD TO CART BUTTON CLICKS
// ==========================================

function handleAddToCart(event) {

    const addButton = event.target.closest(".add-to-cart");

    if (!addButton) {
        return;
    }

    const productId = Number(addButton.dataset.id);

    addToCart(productId);

}


// Product grid
productGrid.addEventListener("click", handleAddToCart);

// Wishlist grid
document.getElementById("wishlistGrid").addEventListener("click", handleAddToCart);


// ==========================================
// DISPLAY CART PRODUCTS
// ==========================================

function displayCart() {

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Your shopping cart is empty.
            </p>
        `;

        return;

    }

    cart.forEach(function(item) {

        const cartProduct = document.createElement("div");

        cartProduct.classList.add("cart-product");

        cartProduct.innerHTML = `

            <img src="${item.image}" alt="${item.name}">

            <div class="cart-product-info">

                <h3>${item.name}</h3>

                <p>
                    ₹${item.price.toLocaleString("en-IN")}
                </p>

                <div class="quantity-controls">

                    <button
                        class="quantity-btn decrease-btn"
                        data-id="${item.id}">

                        −

                    </button>

                    <span>${item.quantity}</span>

                    <button
                        class="quantity-btn increase-btn"
                        data-id="${item.id}">

                        +

                    </button>

                </div>

                <button
                    class="remove-btn"
                    data-id="${item.id}">

                    Remove

                </button>

            </div>

        `;

        cartItems.appendChild(cartProduct);

    });

}


// ==========================================
// QUANTITY AND REMOVE BUTTONS
// ==========================================

document.getElementById("cartItems").addEventListener("click", function(event) {

    const clickedButton = event.target.closest("button");

    if (!clickedButton) {
        return;
    }

    const productId = Number(clickedButton.dataset.id);

    // INCREASE QUANTITY
    if (clickedButton.classList.contains("increase-btn")) {

        const item = cart.find(function(product) {
            return product.id === productId;
        });

        if (item) {
            item.quantity++;
        }

    }

    // DECREASE QUANTITY
    if (clickedButton.classList.contains("decrease-btn")) {

        const item = cart.find(function(product) {
            return product.id === productId;
        });

        if (item) {

            if (item.quantity > 1) {

                item.quantity--;

            } else {

                cart = cart.filter(function(product) {
                    return product.id !== productId;
                });

            }

        }

    }

    // REMOVE PRODUCT
    if (clickedButton.classList.contains("remove-btn")) {

        cart = cart.filter(function(product) {
            return product.id !== productId;
        });

    }

// Refresh cart
    updateCart();

});


// ==========================================
// UPDATE CART
// ==========================================

function updateCart() {
// Save cart in browser
    localStorage.setItem("veloraCart", JSON.stringify(cart));
    // Calculate total quantity
    const totalQuantity = cart.reduce(function(total, item) {
        return total + item.quantity;
    }, 0);

    // Update cart icon count
    document.getElementById("cartCount").textContent = totalQuantity;

    // Calculate subtotal
    const subtotal = cart.reduce(function(total, item) {
        return total + (item.price * item.quantity);
    }, 0);

    // Delivery charge
    const delivery = subtotal === 0 ? 0 : 99;

    // Calculate total
    const total = subtotal + delivery;

    // Display amounts
    document.getElementById("cartSubtotal").textContent =
        "₹" + subtotal.toLocaleString("en-IN");

    document.getElementById("deliveryCharge").textContent =
        "₹" + delivery.toLocaleString("en-IN");

    document.getElementById("cartTotal").textContent =
        "₹" + total.toLocaleString("en-IN");

    // Display cart products
    displayCart();

}


// Initial cart display
updateCart();

