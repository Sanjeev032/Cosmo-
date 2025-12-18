// Change navbar background on scroll
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Simple Cart Logic
let cartCount = 0;
const cartDisplay = document.getElementById('cart-count');
const addToCartButtons = document.querySelectorAll('.add-to-cart');

addToCartButtons.forEach(button => {
    button.addEventListener('click', () => {
        cartCount++;
        cartDisplay.innerText = cartCount;
        
        // Visual feedback
        button.innerText = "Added!";
        button.style.backgroundColor = "#d4a373";
        button.style.color = "white";
        
        setTimeout(() => {
            button.innerText = "Add to Bag";
            button.style.backgroundColor = "transparent";
            button.style.color = "#2d2d2d";
        }, 1000);
    });
});