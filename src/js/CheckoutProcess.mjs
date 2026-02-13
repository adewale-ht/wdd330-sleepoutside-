import { getLocalStorage } from './utils.mjs';
import ExternalServices from './ExternalServices.mjs';

class CheckoutProcess {
  constructor() {
    this.externalServices = new ExternalServices('tents');
    this.itemsInCart = [];
    this.subtotal = 0;
    this.tax = 0;
    this.shipping = 0;
    this.orderTotal = 0;
  }

  async init() {
    this.itemsInCart = getLocalStorage('so-cart') || [];
    this.calculateSubtotal();
  }

  calculateSubtotal() {
    this.subtotal = this.itemsInCart.reduce(
      (sum, item) => sum + (item.FinalPrice || item.price || 0),
      0
    );
    this.displaySubtotal();
  }

  displaySubtotal() {
    const subtotalElement = document.querySelector('[data-subtotal]');
    if (subtotalElement) {
      subtotalElement.textContent = `$${this.subtotal.toFixed(2)}`;
    }
  }

  calculateOrderSummary() {
    // Tax: 6% of subtotal
    this.tax = this.subtotal * 0.06;
    
    // Shipping: $10 for first item + $2 for each additional item
    this.shipping = this.itemsInCart.length > 0
      ? 10 + (this.itemsInCart.length - 1) * 2
      : 0;
    
    // Order total
    this.orderTotal = this.subtotal + this.tax + this.shipping;
    
    this.displayOrderSummary();
  }

  displayOrderSummary() {
    const taxElement = document.querySelector('[data-tax]');
    const shippingElement = document.querySelector('[data-shipping]');
    const totalElement = document.querySelector('[data-order-total]');
    
    if (taxElement) {
      taxElement.textContent = `$${this.tax.toFixed(2)}`;
    }
    if (shippingElement) {
      shippingElement.textContent = `$${this.shipping.toFixed(2)}`;
    }
    if (totalElement) {
      totalElement.textContent = `$${this.orderTotal.toFixed(2)}`;
    }
  }

  packageItems(items) {
    return items.map((item) => ({
      id: item.Id,
      name: item.Name,
      price: item.FinalPrice,
      quantity: 1,
    }));
  }

  formDataToJSON(formElement) {
    const formData = new FormData(formElement);
    const data = {
      orderDate: new Date().toISOString(),
      items: this.packageItems(this.itemsInCart),
      orderTotal: this.orderTotal.toFixed(2),
      shipping: this.shipping,
      tax: this.tax.toFixed(2),
    };

    for (let [key, value] of formData.entries()) {
      data[key] = value;
    }

    return data;
  }

  async checkout(formElement) {
    try {
      const orderData = this.formDataToJSON(formElement);
      const response = await ExternalServices.checkout(orderData);
      return response;
    } catch (error) {
      console.error('Error during checkout:', error);
      throw error;
    }
  }
}

export default CheckoutProcess;
