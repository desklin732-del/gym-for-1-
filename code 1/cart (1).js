// This function gets the current cart data from localStorage.
function getCart() {
    var cart = localStorage.getItem("pulsefitCart");

    // If there is no saved cart, return an empty array.
    if (cart == null) {
        return [];
    } else {
        return JSON.parse(cart);
    }
}

// This function saves the updated cart back into localStorage.
function saveCart(cart) {
    localStorage.setItem("pulsefitCart", JSON.stringify(cart));
}

// This function updates the cart number shown in the header.
function updateCartCount() {
    var cart = getCart();
    var total = 0;
    var i;

    for (i = 0; i < cart.length; i++) {
        total = total + cart[i].qty;
    }

    document.getElementById("cart-count").innerHTML = total;
}

// This function formats numbers into a pound price like £12.00.
function formatPrice(price) {
    return "£" + price.toFixed(2);
}

// This function increases or decreases the quantity of an item in the cart.
function updateQuantity(index, change) {
    var cart = getCart();

    cart[index].qty = cart[index].qty + change;

    // If the quantity becomes 0 or less, remove that item from the cart.
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }

    saveCart(cart);
    renderCart();
    updateCartCount();
}

// This function removes one item completely from the cart.
function removeItem(index) {
    var cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    renderCart();
    updateCartCount();
}

// This function simulates a checkout and clears the cart.
function completePurchase() {
    var cart = getCart();

    if (cart.length == 0) {
        document.getElementById("purchase-message").innerHTML = "Your cart is empty.";
        return;
    }

    document.getElementById("purchase-message").innerHTML = "Purchase completed successfully!";
    localStorage.removeItem("pulsefitCart");
    renderCart();
    updateCartCount();
}

// This function builds the cart table and updates the price summary.
function renderCart() {
    var cart = getCart();
    var html = "";
    var subtotal = 0;
    var delivery = 0;
    var discount = 0;
    var total = 0;
    var hasGear = false;
    var i;

    // Work out the subtotal and check if there are any gear items.
    for (i = 0; i < cart.length; i++) {
        subtotal = subtotal + (cart[i].price * cart[i].qty);

        if (cart[i].type == "gear") {
            hasGear = true;
        }
    }

    // Add a delivery charge only if the cart contains gym gear.
    if (hasGear == true) {
        delivery = 3;
    }

    // Apply a discount for larger orders.
    if (subtotal >= 50) {
        discount = 5;
    }

    total = subtotal + delivery - discount;

    document.getElementById("summary-subtotal").innerHTML = formatPrice(subtotal);
    document.getElementById("summary-delivery").innerHTML = formatPrice(delivery);
    document.getElementById("summary-discount").innerHTML = "-" + formatPrice(discount);
    document.getElementById("summary-total").innerHTML = formatPrice(total);

    // If the cart is empty, show a simple message instead of a table.
    if (cart.length == 0) {
        document.getElementById("cart-content").innerHTML = "<p>Your cart is empty.</p>";
        return;
    }

    html = "<table>";
    html = html + "<tr><th>PRODUCT</th><th>PRICE</th><th>QTY</th><th>SUBTOTAL</th></tr>";

    // Build each row of the cart table.
    for (i = 0; i < cart.length; i++) {
        html = html + "<tr>";
        html = html + "<td>" + cart[i].name + "</td>";
        html = html + "<td>" + formatPrice(cart[i].price) + "</td>";
        html = html + "<td><button onclick='updateQuantity(" + i + ",-1)'>-</button> " + cart[i].qty + " <button onclick='updateQuantity(" + i + ",1)'>+</button></td>";
        html = html + "<td>" + formatPrice(cart[i].price * cart[i].qty) + " <button onclick='removeItem(" + i + ")'>X</button></td>";
        html = html + "</tr>";
    }

    html = html + "</table>";

    document.getElementById("cart-content").innerHTML = html;
}

// These variables connect the mobile menu button with the hidden navigation links.
var hb = document.getElementById("hb-menu");
var nav = document.getElementById("nav-links");

// Clicking the hamburger icon opens or closes the mobile nav menu.
hb.addEventListener("click", function () {
    nav.classList.toggle("active");
});

// Run these functions when the page loads.
updateCartCount();
renderCart();