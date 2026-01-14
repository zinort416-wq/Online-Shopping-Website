const cartItems = document.getElementById("cartItems");
const grandTotalEl = document.getElementById("grandTotal");
const cartContent = document.getElementById("cartContent");
const emptyCart = document.getElementById("emptyCart");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart() {
  cartItems.innerHTML = "";
  let grandTotal = 0;

  if (cart.length === 0) {
    emptyCart.style.display = "block";
    cartContent.style.display = "none";
    return;
  }

  emptyCart.style.display = "none";
  cartContent.style.display = "block";

  cart.forEach((item, index) => {
    const total = item.price * item.qty;
    grandTotal += total;

    cartItems.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td>$${item.price.toFixed(2)}</td>
        <td>
          <button class="btn btn-sm btn-outline-secondary" onclick="changeQty(${index}, -1)">-</button>
          <span class="mx-2">${item.qty}</span>
          <button class="btn btn-sm btn-outline-secondary" onclick="changeQty(${index}, 1)">+</button>
        </td>
        <td>$${total.toFixed(2)}</td>
        <td>
          <button class="btn btn-sm btn-danger" onclick="removeItem(${index})">Remove</button>
        </td>
      </tr>
    `;
  });

  grandTotalEl.textContent = "Grand Total: $" + grandTotal.toFixed(2);
}

function changeQty(index, amount) {
  cart[index].qty += amount;

  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }

  updateCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

function updateCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// Initialize cart on page load
document.addEventListener("DOMContentLoaded", function() {
  renderCart();
});

  renderCart();


renderCart();
