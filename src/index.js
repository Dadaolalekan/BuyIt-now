
document.addEventListener('DOMContentLoaded', () => {

    const addToCartButtons = document.querySelectorAll('.bg-\\[\\#111827\\].text-white');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            
            
            const productCard = event.target.closest('.bg-white.rounded-\\[16px\\].border');
            
            if (!productCard) {
                console.error("Error: Could not find the parent product card ('.bg-white.rounded-\\[16px\\].border'). Check your HTML structure.");
                return;
            }

            const nameElement = productCard.querySelector('.text-\\[15px\\].text-\\[\\#111827\\].font-semibold');
            
           
            const priceTextElement = productCard.querySelector('.flex.justify-between.items-center .text-\\[15px\\].font-semibold');
            
            
            const imageElement = productCard.querySelector('img');

         
            const name = nameElement ? nameElement.textContent.trim() : 'Unknown Product';
            let price = 0;

            if (priceTextElement) {
            
                const priceMatch = priceTextElement.textContent.match(/\$?([0-9\.]+)/);
                if (priceMatch && priceMatch[1]) {
                    price = parseFloat(priceMatch[1]);
                }
            }
            
            const imageUrl = imageElement ? imageElement.getAttribute('src') : 'placeholder.jpg';
            
           
            const productId = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-*|-*$/g, '');

            const product = {
                id: productId,
                name: name,
                price: price,
                imageUrl: imageUrl,
                quantity: 1 
            };
            
            console.log('Product to add:', product);

            
            addToCart(product);

           
            button.textContent = 'Added!';
            setTimeout(() => {
                button.textContent = 'Add to Cart';
            }, 1000); 
        });
    });
});

/**
 
 * @param {Object} product - The product object to add/update.
 */
function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem('cartItems')) || [];
    const existingProduct = cart.find(item => item.id === product.id);

    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push(product);
    }

    localStorage.setItem('cartItems', JSON.stringify(cart));
    console.log('Updated Cart in Storage:', cart);
}