const productList = document.getElementById("productList");

// Function to render products
function renderProducts(productsToRender = products) {
  productList.innerHTML = '';
  const sortSelect = document.getElementById("sortSelect");
  let sortedProducts = [...productsToRender];
  
  // Apply sorting
  if (sortSelect) {
    const sortValue = sortSelect.value;
    
    switch(sortValue) {
      case 'price-low':
        sortedProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        sortedProducts.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        sortedProducts.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'newest':
        sortedProducts.sort((a, b) => b.id - a.id);
        break;
      case 'featured':
      default:
        sortedProducts = [...productsToRender];
    }
  }
  
  // Render products with new SONY theme structure
  sortedProducts.forEach((product, index) => {
    const delay = (index % 3) * 0.1;
    const specs = product.specs ? product.specs.slice(0, 4).map(spec => `<span>${spec}</span>`).join('') : '';
    
    productList.innerHTML += `
      <div class="product-card" data-aos="zoom-in" style="animation-delay: ${delay}s;">
        <div class="product-image-container">
          <img src="${product.image}" 
               alt="${product.name}"
               style="width:100%;height:100%;object-fit:cover;" 
               onerror="this.src='https://via.placeholder.com/300x225?text=${encodeURIComponent(product.name)}';">
        </div>
        <div class="product-info">
          <div class="product-category">${product.category}</div>
          <h3 class="product-name">${product.name}</h3>
          ${product.description ? `<p class="product-description">${product.description}</p>` : ''}
          ${specs ? `<div class="product-specs">${specs}</div>` : ''}
          <div class="product-price">
            $${product.price}
          </div>
          <div class="product-buttons">
            <button class="btn-add-cart" onclick="addToCart(${product.id})">
              Add to Cart
            </button>
            <button class="btn-buy" onclick="addToCart(${product.id})">
              Buy
            </button>
          </div>
        </div>
      </div>
    `;
  });
  
  // Update product count
  const productCount = document.getElementById("productCount");
  if (productCount) {
    productCount.textContent = sortedProducts.length;
  }
  
  // Reinitialize AOS for new elements
  if (typeof AOS !== 'undefined') {
    AOS.refresh();
  }
}

// Initial render
renderProducts();

// Add sort event listener
document.addEventListener("DOMContentLoaded", function() {
  const sortSelect = document.getElementById("sortSelect");
  if (sortSelect) {
    sortSelect.addEventListener("change", () => renderProducts());
  }
});

// Add to Cart Function
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({
      id: productId,
      name: product.name,
      price: product.price,
      image: product.image,
      qty: 1
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  
  // Show notification
  showNotification(`✅ ${product.name} added to cart!`);
  
  // Update cart badge
  if (typeof updateCartBadge === 'function') {
    updateCartBadge();
  }
}

// Enhanced notification function
function showNotification(message) {
  const notification = document.createElement('div');
  notification.className = 'alert alert-success position-fixed top-0 end-0 m-3';
  notification.style.zIndex = '9998';
  notification.style.minWidth = '300px';
  notification.style.animation = 'slideInRight 0.4s ease';
  notification.textContent = message;
  document.body.appendChild(notification);
  
  // Add animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideInRight {
      from { transform: translateX(400px); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOutRight {
      from { transform: translateX(0); opacity: 1; }
      to { transform: translateX(400px); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
  
  setTimeout(() => {
    notification.style.animation = 'slideOutRight 0.4s ease';
    setTimeout(() => notification.remove(), 400);
  }, 2500);
}
// Image Modal Functions
function openImageModal(imageSrc, productName) {
  const modal = document.getElementById("imageModal");
  const modalImage = document.getElementById("modalImage");
  const imageInfo = document.getElementById("imageInfo");
  
  modalImage.src = imageSrc;
  imageInfo.textContent = productName;
}

// Dark Mode Toggle
function toggleDark() {
  const body = document.body;
  const darkModeIcon = document.getElementById("darkModeIcon");
  
  body.classList.toggle("dark-mode");
  
  // Update icon
  if (body.classList.contains("dark-mode")) {
    darkModeIcon.textContent = "☀️";
    localStorage.setItem("darkMode", "true");
  } else {
    darkModeIcon.textContent = "🌙";
    localStorage.setItem("darkMode", "false");
  }
}

// Load dark mode preference
document.addEventListener("DOMContentLoaded", function() {
  const darkMode = localStorage.getItem("darkMode") === "true";
  if (darkMode) {
    document.body.classList.add("dark-mode");
    const darkModeIcon = document.getElementById("darkModeIcon");
    if (darkModeIcon) {
      darkModeIcon.textContent = "☀️";
    }
  }
});

