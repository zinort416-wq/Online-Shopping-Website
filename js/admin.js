// AUTH CHECK
const admin = JSON.parse(localStorage.getItem("currentUser"));
if (!admin || admin.role !== "admin") {
  alert("Access denied!");
  window.location.href = "login.html";
}

// LOGOUT
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
}

// ===== PRODUCT MANAGEMENT =====
let products = JSON.parse(localStorage.getItem("products")) || [];

const productList = document.getElementById("productList");

function renderProducts() {
  productList.innerHTML = "";
  products.forEach((p, index) => {
    productList.innerHTML += `
      <li>
        ${p.name} - $${p.price}
        <button onclick="deleteProduct(${index})">Delete</button>
      </li>
    `;
  });
}

function addProduct() {
  const name = productName.value;
  const price = productPrice.value;

  if (!name || !price) return alert("Fill all fields");

  products.push({
    id: Date.now(),
    name,
    price: Number(price)
  });

  localStorage.setItem("products", JSON.stringify(products));
  productName.value = "";
  productPrice.value = "";
  renderProducts();
}

function deleteProduct(index) {
  products.splice(index, 1);
  localStorage.setItem("products", JSON.stringify(products));
  renderProducts();
}

// ===== ORDER VIEW =====
const orderList = document.getElementById("orderList");
let orders = JSON.parse(localStorage.getItem("orders")) || [];

function renderOrders() {
  orderList.innerHTML = "";
  orders.forEach((order, i) => {
    orderList.innerHTML += `
      <div style="border:1px solid #ccc; padding:10px; margin:10px 0;">
        <p><strong>Order #${i + 1}</strong></p>
        <p>Name: ${order.customer.name}</p>
        <p>Email: ${order.customer.email}</p>
        <p>Total: $${order.total}</p>
        <p>Date: ${order.date}</p>
      </div>
    `;
  });
}

renderProducts();
renderOrders();
let users = JSON.parse(localStorage.getItem("users")) || [];
users.push({
  username: "admin",
  email: "admin@gmail.com",
  password: "1234",
  role: "admin"
});
localStorage.setItem("users", JSON.stringify(users));
