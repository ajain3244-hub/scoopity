let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price, quantity) {
  quantity = parseInt(quantity);
  let item = cart.find(product => product.name === name);

  if (item) {
    item.quantity += quantity;
  } else {
    cart.push({ name, price, quantity });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(quantity + " " + name + " added to cart!");
}

function updateCartCount() {
  let count = cart.reduce((total, item) => total + item.quantity, 0);
  document.getElementById("cart-count").textContent = count;
}

window.onload = updateCartCount;