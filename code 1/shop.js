// This function gets the saved cart from localStorage.
function getCart() {
    var cart = localStorage.getItem("pulsefitCart");

    // If no cart is saved yet, return an empty array.
    if (cart == null) {
        return [];
    } else {
        return JSON.parse(cart);
    }
}

// This function saves the current cart back into localStorage.
function saveCart(cart) {
    localStorage.setItem("pulsefitCart", JSON.stringify(cart));
}

// This function updates the small cart number shown in the header.
function updateCartCount() {
    var cart = getCart();
    var total = 0;
    var i;

    // Loop through the cart and add up all item quantities.
    for (i = 0; i < cart.length; i++) {
        total = total + cart[i].qty;
    }

    document.getElementById("cart-count").innerHTML = total;
}

// This function adds a product or membership to the cart.
function addToCart(name, price, type) {
    var cart = getCart();
    var found = false;
    var i;

    // If the item is already in the cart, increase its quantity.
    for (i = 0; i < cart.length; i++) {
        if (cart[i].name == name) {
            cart[i].qty = cart[i].qty + 1;
            found = true;
        }
    }

    // If the item was not found, add it as a new object.
    if (found == false) {
        cart.push({
            name: name,
            price: price,
            type: type,
            qty: 1
        });
    }

    saveCart(cart);
    updateCartCount();
    alert(name + " added!");
}

// This function scrolls the user down to the membership section.
function goMembership() {
    var area = document.getElementById("membership-section");
    if (area) {
        area.scrollIntoView();
    }
}

// These variables link the hamburger button to the hidden mobile menu.
var hb = document.getElementById("hb-menu");
var nav = document.getElementById("nav-links");

// Clicking the hamburger button opens or closes the mobile menu.
hb.addEventListener("click", function () {
    nav.classList.toggle("active");
});

// Update the cart count as soon as the page loads.
updateCartCount();

// If the page opens with the membership hash in the URL, scroll to that area.
if (window.location.hash == "#membership-section") {
    goMembership();
}