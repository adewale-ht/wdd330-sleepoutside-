import ExternalServices from "./ExternalServices.mjs";
import ProductList from "./ProductList.mjs";
import { updateCartCount } from "./utils.mjs";

// create an instance of the ExternalServices class
const dataSource = new ExternalServices("tents");

// get the element where the product list should render
const listElement = document.querySelector(".product-list");

// create an instance of ProductList and initialize it
const myList = new ProductList("tents", dataSource, listElement);

myList.init();

// update cart count on page load
updateCartCount();
