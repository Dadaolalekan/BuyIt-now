

document.addEventListener('DOMContentLoaded', () => {
    // ... (Your total display logic remains the same) ...

    const finalTotalElement = document.getElementById('final-total');
    const finalTotal = localStorage.getItem('finalOrderTotal');

    const SHIPPING_FEE = 5.00; 

    if (finalTotal) {
        const finalTotalValue = parseFloat(finalTotal);
        const subtotalValue = finalTotalValue - SHIPPING_FEE;

        if (finalTotalElement) {
            finalTotalElement.textContent = `$${finalTotalValue.toFixed(2)}`;
        }
        
        const summarySubtotal = document.getElementById('summary-subtotal');
        if (summarySubtotal) {
            summarySubtotal.textContent = `$${subtotalValue.toFixed(2)}`;
        }

    } else if (finalTotalElement) {
        finalTotalElement.textContent = '$0.00';
        document.getElementById('summary-subtotal').textContent = '$0.00';
  
    }


    // --- Pay Now Button Logic ---
    document.getElementById('pay-now-btn').addEventListener('click', (event) => {
        event.preventDefault();

    
        
        const total = parseFloat(localStorage.getItem('finalOrderTotal'));

        if (total > 0) {
            // Show payment processing feedback
            event.target.textContent = 'Processing...';
            event.target.disabled = true;

            setTimeout(() => {
                alert(`Payment of $${total.toFixed(2)} successful! Thank you for your order.`);
                
                // Clear cart and redirect after successful payment
                localStorage.removeItem('cartItems'); 
                localStorage.removeItem('finalOrderTotal');
                window.location.href = 'index.html';
            }, 1500);

        } else {
            alert('Cannot proceed with payment. The order total is zero.');
        }
    });
});