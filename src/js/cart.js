import { getLocalStorage } from './utils.mjs';

function renderCartContents() {
  try {
    const cartItems = getLocalStorage('so-cart');
    const cartElement = document.querySelector('.product-list');

    if (!cartItems || cartItems.length === 0) {
      cartElement.innerHTML = '<p>Your cart is empty.</p>';
      return;
    }

    const htmlItems = cartItems.map((item) => cartItemTemplate(item));
    cartElement.innerHTML = htmlItems.join('');
  } catch (error) {
    /* eslint-disable-next-line no-console */
    console.error('Error rendering cart:', error);
    const cartElement = document.querySelector('.product-list');
    cartElement.innerHTML =
      '<p>Error loading cart. Please refresh the page.</p>';
  }
}

function cartItemTemplate(item) {
  const newItem = `<li class="cart-card divider">
  <a href="#" class="cart-card__image">
    <img
      src="${item.Image}"
      alt="${item.Name}"
    />
  </a>
  <a href="#">
    <h2 class="card__name">${item.Name}</h2>
  </a>
  <p class="cart-card__color">${item.Colors[0].ColorName}</p>
  <p class="cart-card__quantity">qty: 1</p>
  <p class="cart-card__price">$${item.FinalPrice}</p>
</li>`;

  return newItem;
}

renderCartContents();
