// Collapsible functionality
const coll = document.getElementsByClassName("collapsible");

for (let i = 0; i < coll.length; i++) {
    coll[i].addEventListener("click", function() {
        this.classList.toggle("active");
        var content = this.nextElementSibling;
        if (content.classList.contains("show")) {
            content.classList.remove("show");
            content.style.display = "none";
        } else {
            content.classList.add("show");
            content.style.display = "block";
        }
    });
}

// Add to Cart functionality
const addToCartBtn = document.getElementById('add-to-cart-btn');
const btnText = document.getElementById('btn-text');
const cartIcon = document.querySelector('.cart-icon');

addToCartBtn.addEventListener('click', function() {
    if (!this.classList.contains('added')) {
        // Change to "Added" state
        this.classList.add('added');
        btnText.textContent = 'Added';

        // Replace cart icon with check icon
        cartIcon.innerHTML = '<path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>';

        // Optional: Reset after a few seconds
        setTimeout(() => {
            this.classList.remove('added');
            btnText.textContent = 'Add to Cart';
            cartIcon.innerHTML = '<path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12L8.1 13h7.45c.75 0 1.41-.41 1.75-1.03L21.7 4H5.21l-.94-2H1zm16 16c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>';
        }, 3000);
    }
});

