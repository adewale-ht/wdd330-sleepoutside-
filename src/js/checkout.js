import CheckoutProcess from './CheckoutProcess.mjs';
import { qs } from './utils.mjs';

const checkout = new CheckoutProcess();

async function init() {
  try {
    await checkout.init();
    checkout.calculateOrderSummary();
    displayCartItems();
    
    // Add form submit handler
    const form = qs('#checkoutForm');
    if (form) {
      form.addEventListener('submit', handleSubmit);
    }
  } catch (error) {
    /* eslint-disable-next-line no-console */
    console.error('Error initializing checkout:', error);
  }
}

function displayCartItems() {
  const cartItemsContainer = qs('#cart-items');
  if (!cartItemsContainer) return;
  
  cartItemsContainer.innerHTML = '<h4>Items in Order:</h4>';
  const itemsList = document.createElement('ul');
  
  checkout.itemsInCart.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = `${item.Name} - $${item.FinalPrice}`;
    itemsList.appendChild(li);
  });
  
  cartItemsContainer.appendChild(itemsList);
}

async function handleSubmit(e) {
  e.preventDefault();
  
  try {
    const form = qs('#checkoutForm');
    const response = await checkout.checkout(form);
    
    if (response && response.success) {
      alert('Order placed successfully!');
      // Clear cart and redirect
      localStorage.removeItem('so-cart');
      window.location.href = '/index.html';
    } else {
      alert('Order failed. Please try again.');
    }
  } catch (error) {
    /* eslint-disable-next-line no-console */
    console.error('Error submitting order:', error);
    alert('Error placing order. Please try again.');
  }
}

init();
