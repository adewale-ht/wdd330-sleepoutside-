// wrapper for querySelector...returns matching element
export function qs(selector, parent = document) {
  return parent.querySelector(selector);
}
// or a more concise version if you are into that sort of thing:
// export const qs = (selector, parent = document) => parent.querySelector(selector);

// retrieve data from localstorage
export function getLocalStorage(key) {
  return JSON.parse(localStorage.getItem(key));
}
// save data to local storage
export function setLocalStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}
// set a listener for both touchend and click
export function setClick(selector, callback) {
  qs(selector).addEventListener("touchend", (event) => {
    event.preventDefault();
    callback();
  });
  qs(selector).addEventListener("click", callback);
}

// render a list of items using a template function
export function renderListWithTemplate(
  templateFn,
  parentElement,
  list,
  position = "afterbegin",
  clear = false,
) {
  if (clear) {
    parentElement.innerHTML = "";
  }
  const htmlStrings = list.map(templateFn);
  parentElement.insertAdjacentHTML(position, htmlStrings.join(""));
}

// get a parameter from the URL
export function getParam(param) {
  const params = new URLSearchParams(window.location.search);
  return params.get(param);
}

// load the header and footer HTML
export function loadHeaderFooter() {
  const header = document.querySelector("header");
  const footer = document.querySelector("footer");
  // In a real app, these would be loaded from external files
  // For now, they're already in the HTML
}

// get cart count for header display
export function getCartCount() {
  const cart = getLocalStorage('so-cart') || [];
  return cart.length;
}

// update cart count in header badge
export function updateCartCount() {
  const count = getCartCount();
  let badge = document.querySelector('.cart-count');
  if (!badge) {
    const cartLink = document.querySelector('.cart a');
    if (cartLink) {
      badge = document.createElement('span');
      badge.className = 'cart-count';
      cartLink.appendChild(badge);
    }
  }
  if (badge) {
    badge.textContent = count > 0 ? count : '';
  }
}
