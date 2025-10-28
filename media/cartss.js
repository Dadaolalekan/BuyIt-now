// ====== script.js ======

// Handle product click on landing page
document.addEventListener('DOMContentLoaded', () => {
  const productCards = document.querySelectorAll('[data-name]');
  productCards.forEach(card => {
    card.addEventListener('click', () => {
      const product = {
        name: card.dataset.name,
        price: card.dataset.price,
        image: card.dataset.image,
        description: card.dataset.description
      };
      localStorage.setItem('selectedProduct', JSON.stringify(product));
      window.location.href = 'cart.html';
    });
  });

  // If on the cart page, load the selected product
  const cartContainer = document.getElementById('cart-container');
  if (cartContainer) {
    const product = JSON.parse(localStorage.getItem('selectedProduct'));
    if (product) {
      renderCart(product, cartContainer);
    }
  }
});

// Function to render product in cart
function renderCart(product, container) {
  container.innerHTML = `
    <div class="grid md:grid-cols-3 gap-6 items-center">
      <img src="${product.image}" alt="${product.name}" class="w-full h-[250px] object-cover rounded-xl border">

      <div class="md:col-span-2 flex flex-col justify-between h-full space-y-3">
        <div>
          <h3 class="text-xl font-semibold">${product.name}</h3>
          <p class="text-gray-500">${product.description}</p>
        </div>

        <div class="flex justify-between items-center mt-3">
          <div class="flex items-center space-x-2">
            <button id="decrease" class="border rounded-full w-8 h-8 flex items-center justify-center hover:bg-gray-100">-</button>
            <span id="quantity" class="font-medium">1</span>
            <button id="increase" class="border rounded-full w-8 h-8 flex items-center justify-center hover:bg-gray-100">+</button>
          </div>
          <p class="text-lg font-semibold">$<span id="price">${product.price}</span></p>
        </div>

        <div class="flex justify-between items-center border-t pt-4 mt-4">
          <p class="text-gray-700">Subtotal:</p>
          <p class="text-xl font-bold">$<span id="subtotal">${product.price}</span></p>
        </div>

        <div class="flex space-x-3 mt-4">
          <button id="remove" class="text-red-500 hover:underline">Remove</button>
          <button class="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition">Checkout</button>
        </div>
      </div>
    </div>
  `;

  // Quantity logic
//   const quantityEl = document.getElementById('quantity');
//   const subtotalEl = document.getElementById('subtotal');
//   let quantity = 1;
//   const basePrice = parseFloat(product.price);

//   document.getElementById('increase').addEventListener('click', () => {
//     quantity++;
//     quantityEl.textContent = quantity;
//     subtotalEl.textContent = (basePrice * quantity).toFixed(2);
//   });

//   document.getElementById('decrease').addEventListener('click', () => {
//     if (quantity > 1) {
//       quantity--;
//       quantityEl.textContent = quantity;
//       subtotalEl.textContent = (basePrice * quantity).toFixed(2);
//     }
//   });

//   document.getElementById('remove').addEventListener('click', () => {
//     localStorage.removeItem('selectedProduct');
//     container.innerHTML = `<p class="text-gray-500 text-center py-10">Your cart is empty.</p>`;
//   });
// }
