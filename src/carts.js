

document.addEventListener('DOMContentLoaded', displayCart);

const cartContainer = document.getElementById('cart-container');
const SHIPPING_FEE = 5.00; 



function displayCart() {
    const cart = JSON.parse(localStorage.getItem('cartItems')) || [];
    let mainContentHTML = '';
    let total = 0;

    cartContainer.innerHTML = '';

    if (cart.length === 0) {
        
        cartContainer.innerHTML = `
            <div class="flex flex-col items-center justify-center py-20 text-gray-500">

               
                <p class="text-xl font-medium mb-2">Your Cart is Empty</p>
                <p class="text-base">Looks like you haven't added anything yet. Start shopping!</p>

            </div>
        `;
        return;
    }
    
    
    const itemsListHTML = cart.map(item => {
        const itemSubtotal = item.price * item.quantity;
        total += itemSubtotal;
        
        return `
            <div class="bg-white rounded-[12px] shadow p-4 md:p-6 flex flex-col md:flex-row items-center justify-between gap-6 border border-[#E5E7EB]">
                <div class="flex items-center gap-6 w-full md:w-auto">
                    <img class="w-[120px] h-[120px] object-cover rounded-[10px] border border-gray-200"
                        src="${item.imageUrl || 'placeholder.jpg'}" alt="${item.name}">

                    <div>
                        <h2 class="text-[18px] font-semibold text-[#111827]">${item.name}</h2>
                        <p class="text-[#4B5563] text-[14px] mb-2">Unit Price: $${item.price.toFixed(2)}</p>
                        
                        <button data-product-id="${item.id}" class="remove-btn text-red-500 text-[14px] font-medium hover:text-red-700 transition mt-2">
                             Remove
                        </button>
                    </div>
                </div>

                <div class="flex items-center gap-8 w-full md:w-auto justify-between md:justify-start">
                    <div class="flex items-center border border-gray-300 rounded-full">
                        <button data-product-id="${item.id}" data-action="decrease" class="px-3 py-1 text-[18px] font-semibold text-[#111827] hover:bg-gray-100 transition quantity-btn">-</button>
                        <input id="qty-${item.id}" type="text"
                            class="w-[40px] text-center border-x border-gray-300 text-[16px] font-medium text-[#111827]" 
                            value="${item.quantity}" readonly>
                        <button data-product-id="${item.id}" data-action="increase" class="px-3 py-1 text-[18px] font-semibold text-[#111827] hover:bg-gray-100 transition quantity-btn">+</button>
                    </div>

                    <p id="subtotal-${item.id}" class="text-[18px] font-semibold text-[#111827]">$${itemSubtotal.toFixed(2)}</p>
                </div>
            </div>
            <div class="border-t border-gray-200 my-8"></div> 
        `;
    }).join('');


    // --- Summary Section ---
    const finalTotal = total + SHIPPING_FEE;
    const summaryHTML = `
        <div class="flex flex-col md:flex-row justify-between items-start gap-8">
            <div class="flex-1"></div>

            <div class="bg-white rounded-[12px] shadow p-6 border border-[#E5E7EB] w-full md:w-[350px]">
                <h3 class="text-[18px] font-semibold text-[#111827] mb-4">Order Summary</h3>

                <div class="flex justify-between mb-3 text-[#4B5563]">
                    <span>Subtotal (${cart.length} items)</span>
                    <span id="summary-subtotal">$${total.toFixed(2)}</span>
                </div>
                <div class="flex justify-between mb-3 text-[#4B5563]">
                    <span>Shipping</span>
                    <span>$${SHIPPING_FEE.toFixed(2)}</span>
                </div>
                
                <div class="flex justify-between font-semibold text-[#111827] text-[17px] mt-2 border-t border-gray-200 pt-3">
                    <span>Total</span>
                    <span id="total">$${finalTotal.toFixed(2)}</span>
                </div>

                <button id="checkout-btn"
                    class="w-full mt-6 bg-[#111827] text-white py-3 rounded-full text-[16px] font-medium hover:bg-[#1F2937] transition">
                    Proceed to Checkout
                </button>
            </div>
        </div>
    `;
    
  
    cartContainer.innerHTML = itemsListHTML + summaryHTML;
    attachListeners(finalTotal);
}



/**
 *.
 * @param {number} finalTotal - 
 */
function handleCheckout(finalTotal) {
    if (finalTotal > 0) {
        
        localStorage.setItem('finalOrderTotal', finalTotal.toFixed(2));
        
        
        window.location.href = 'checkout.html'; 
    } else {
        alert("Your cart is empty. Please add items before checking out.");
    }
}



/**

 * @param {number} finalTotal 
 */
function attachListeners(finalTotal) {

    // 1. Checkout Button Listener
    const checkoutButton = document.getElementById('checkout-btn');
    if (checkoutButton) {
        checkoutButton.addEventListener('click', () => {
            handleCheckout(finalTotal);
        });
    }
    
    // 2. Remove Button Listeners
    document.querySelectorAll('.remove-btn').forEach(button => {
        button.addEventListener('click', (event) => {
            const productId = event.target.getAttribute('data-product-id');
            removeItemFromCart(productId);
        });
    });
    
    // 3. Quantity Button Listeners
    document.querySelectorAll('.quantity-btn').forEach(button => {
        button.addEventListener('click', (event) => {
            const productId = event.target.getAttribute('data-product-id');
            const action = event.target.getAttribute('data-action');
            updateQuantity(productId, action);
        });
    });
}



function updateQuantity(productId, action) {
    let cart = JSON.parse(localStorage.getItem('cartItems')) || [];
    const itemIndex = cart.findIndex(item => item.id === productId);

    if (itemIndex > -1) {
        let currentQty = cart[itemIndex].quantity;

        if (action === 'increase') {
            cart[itemIndex].quantity += 1;
        } else if (action === 'decrease' && currentQty > 1) {
            cart[itemIndex].quantity -= 1;
        } else if (action === 'decrease' && currentQty === 1) {
             
             if (confirm(`Do you want to remove "${cart[itemIndex].name}" from your cart?`)) {
                 removeItemFromCart(productId);
                 return;
             }
        }

       
        localStorage.setItem('cartItems', JSON.stringify(cart));
        displayCart();
    }
}


function removeItemFromCart(productId) {
    let cart = JSON.parse(localStorage.getItem('cartItems')) || [];

    const updatedCart = cart.filter(item => item.id !== productId);

    localStorage.setItem('cartItems', JSON.stringify(updatedCart));

    
    displayCart();
}