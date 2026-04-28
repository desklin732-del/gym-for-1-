// This function reads the saved cart and updates the cart number in the header.
function updateCartCount() {
    var cart = localStorage.getItem("pulsefitCart");
    var total = 0;
    var i;

    // If there is no saved cart, start with an empty array.
    if (cart == null) {
        cart = [];
    } else {
        cart = JSON.parse(cart);
    }

    // Add up the quantities of all cart items.
    for (i = 0; i < cart.length; i++) {
        total = total + cart[i].qty;
    }

    document.getElementById("cart-count").innerHTML = total;
}

// This function checks the contact form and shows a message when it is filled in.
function sendMessage() {
    var name = document.getElementById("full-name").value;
    var email = document.getElementById("email-address").value;
    var message = document.getElementById("your-message").value;

    // If any field is empty, ask the user to complete all inputs.
    if (name == "" || email == "" || message == "") {
        document.getElementById("message-status").innerHTML = "Please fill in all fields.";
        return;
    }

    // If everything is filled in, show success text and clear the form.
    document.getElementById("message-status").innerHTML = "Message sent successfully!";
    document.getElementById("full-name").value = "";
    document.getElementById("email-address").value = "";
    document.getElementById("your-message").value = "";
}

// These variables connect the mobile menu button with the navigation list.
var hb = document.getElementById("hb-menu");
var nav = document.getElementById("nav-links");

// This click event opens and closes the mobile navigation menu.
hb.addEventListener("click", function () {
    nav.classList.toggle("active");
});

// Run this when the page opens so the cart number is always up to date.
updateCartCount();