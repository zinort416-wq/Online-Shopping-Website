// Search and Filter Functionality
let filteredProducts = [...products];

function filterByCategory(category) {
  if (category === "All") {
    filteredProducts = [...products];
  } else {
    filteredProducts = products.filter(p => p.category === category);
  }
  renderFilteredProducts();
}

function searchProducts(query) {
  query = query.toLowerCase();
  filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(query) || 
    p.category.toLowerCase().includes(query)
  );
  renderFilteredProducts();
}

function sortProducts(sortBy) {
  if (sortBy === "price-low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === "name") {
    filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
  }
  renderFilteredProducts();
}

function renderFilteredProducts() {
  const productList = document.getElementById("productList");
  productList.innerHTML = "";

  if (filteredProducts.length === 0) {
    productList.innerHTML = `
      <div class="col-12 text-center mt-5">
        <h4>No products found</h4>
        <p>Try adjusting your search or filter</p>
      </div>
    `;
    return;
  }

  filteredProducts.forEach(product => {
    productList.innerHTML += `
      <div class="col-md-4 mb-4" data-aos="zoom-in">
        <div class="card product-card glass h-100 text-center p-3">
          <img src="${product.image}" class="card-img-top product-image" style="height:200px;object-fit:cover;cursor:pointer;" onclick="openImageModal('${product.image}', '${product.name}')">
          <div class="card-body">
            <h5>${product.name}</h5>
            <p class="text-muted">${product.category}</p>
            <p class="fw-bold">$${product.price}</p>
            <button class="btn btn-primary" onclick="addToCart(${product.id})">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    `;
  });

  // Reinitialize AOS for new elements
  if (typeof AOS !== 'undefined') {
    AOS.refresh();
  }
}

// Get unique categories
function getCategories() {
  return [...new Set(products.map(p => p.category))];
}

// Create filter UI
function createFilterUI() {
  const filterContainer = document.getElementById("filterContainer");
  if (!filterContainer) return;

  const categories = getCategories();
  let html = `
    <div class="row mb-4">
      <div class="col-md-4">
        <div class="input-group">
          <input type="text" class="form-control" id="searchInput" placeholder="Search products...">
          <button class="btn btn-primary" onclick="searchProducts(document.getElementById('searchInput').value)">Search</button>
        </div>
      </div>
      <div class="col-md-4">
        <select class="form-select" id="categoryFilter" onchange="filterByCategory(this.value)">
          <option value="All">All Categories</option>
  `;

  categories.forEach(cat => {
    html += `<option value="${cat}">${cat}</option>`;
  });

  html += `
        </select>
      </div>
      <div class="col-md-4">
        <select class="form-select" onchange="sortProducts(this.value)">
          <option value="">Sort By</option>
          <option value="name">Name (A-Z)</option>
          <option value="price-low">Price (Low to High)</option>
          <option value="price-high">Price (High to Low)</option>
        </select>
      </div>
    </div>
  `;

  filterContainer.innerHTML = html;
}

// Search on Enter key
document.addEventListener("DOMContentLoaded", function() {
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("keypress", function(e) {
      if (e.key === "Enter") {
        searchProducts(this.value);
      }
    });
  }
});
