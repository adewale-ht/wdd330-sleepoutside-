import {
  setLocalStorage,
  getLocalStorage,
  getParam,
  qs,
  updateCartCount,
} from './utils.mjs';
import ExternalServices from './ExternalServices.mjs';

const dataSource = new ExternalServices('tents');

function addProductToCart(product) {
  const cart = getLocalStorage('so-cart') || [];
  cart.push(product);
  setLocalStorage('so-cart', cart);
  updateCartCount();
  showCartNotification();
}

function showCartNotification() {
  const btn = document.getElementById('addToCart');
  const originalText = btn.textContent;
  btn.textContent = 'Added to Cart!';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = originalText;
    btn.disabled = false;
  }, 2000);
}

function productDetailsTemplate(product) {
  return `<div class="product-detail">
    <h3>${product.Brand.Name}</h3>
    <h2 class="divider">${product.NameWithoutBrand}</h2>
    <img class="divider" src="${product.Image}" alt="${product.Name}" />
    <p class="product-card__price">$${product.FinalPrice}</p>
    <p class="product__color">${product.Colors[0].ColorName}</p>
    <p class="product__description">${product.DescriptionHtmlSimple}</p>
    <div class="product-detail__add">
      <button id="addToCart" data-id="${product.Id}">Add to Cart</button>
    </div>
  </div>`;
}

async function addToCartHandler(e) {
  try {
    const product = await dataSource.findProductById(e.target.dataset.id);
    if (product) {
      addProductToCart(product);
    } else {
      // eslint-disable-next-line no-console
      console.error('Product not found');
    }
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error adding to cart:', error);
    alert('Failed to add product to cart');
  }
}

async function init() {
  try {
    const mainEl = qs('main');
    mainEl.innerHTML = '<p>Loading product details...</p>';
    const productId = getParam('id');
    if (!productId) {
      mainEl.innerHTML = '<p>Product not found.</p>';
      return;
    }
    const product = await dataSource.findProductById(productId);
    if (!product) {
      mainEl.innerHTML = '<p>Product not found.</p>';
      return;
    }
    mainEl.innerHTML = productDetailsTemplate(product);
    document
      .getElementById('addToCart')
      .addEventListener('click', addToCartHandler);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error loading product:', error);
    const mainEl = qs('main');
    mainEl.innerHTML = '<p>Error loading product. Please try again later.</p>';
  }
}

init();
