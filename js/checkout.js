const orderSummary = document.getElementById("orderSummary");
const orderTotal = document.getElementById("orderTotal");
const form = document.getElementById("checkoutForm");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let total = 0;

// Show order summary
cart.forEach(item => {
  const li = document.createElement("li");
  const itemTotal = item.price * item.qty;
  total += itemTotal;

  li.textContent = `${item.name} x ${item.qty} = $${itemTotal}`;
  orderSummary.appendChild(li);
});

orderTotal.textContent = "Total: $" + total;

// Place order
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const order = {
    customer: {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      address: document.getElementById("address").value
    },
    items: cart,
    total: total,
    date: new Date().toLocaleString()
  };

  // Save orders
  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders.push(order);
  localStorage.setItem("orders", JSON.stringify(orders));

  // Clear cart
  localStorage.removeItem("cart");

  alert("Order placed successfully!");
  window.location.href = "index.html";
});
const user = JSON.parse(localStorage.getItem("currentUser"));
if (!user) {
  alert("Please login first!");
  window.location.href = "login.html";
}
