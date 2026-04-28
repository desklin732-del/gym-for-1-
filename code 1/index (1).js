// This function reads the cart from localStorage and updates the number shown in the header.
    function updateCartCount() {
        var cart = localStorage.getItem("pulsefitCart");
        var total = 0;
        var i;
    
        // If there is no saved cart yet, use an empty array.
        if (cart == null) {
            cart = [];
        } else {
            cart = JSON.parse(cart);
        }
    
        // Add up the quantity of all items in the cart.
        for (i = 0; i < cart.length; i++) {
            total = total + cart[i].qty;
        }
    
        // Show the final total in the cart count area.
        document.getElementById("cart-count").innerHTML = total;
    }
    
    // This function sends the user to the About page when a review is clicked.
    function goAbout() {
        window.location.href = "about.html";
    }
    
    // These variables connect the hamburger button with the hidden mobile navigation menu.
    var hb = document.getElementById("hb-menu");
    var nav = document.getElementById("nav-links");
    
    // When the hamburger icon is clicked, this adds or removes the "active" class.
    hb.addEventListener("click", function () {
        nav.classList.toggle("active");
    });
    
    // Run this when the page loads so the cart count is always correct.
    updateCartCount();