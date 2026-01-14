// Header and Footer Management with SONY Theme

document.addEventListener('DOMContentLoaded', function() {
  // Only create header if it doesn't already exist
  const headerContainer = document.getElementById('headerContainer');
  
  if (headerContainer && !document.querySelector('.modern-navbar')) {
    const headerHTML = `
      <nav class="modern-navbar navbar navbar-expand-lg">
        <div class="container-fluid">
          <a class="navbar-brand brand-logo" href="index.html">
            <span class="brand-icon">�️</span>
            <span class="brand-text">Online Shopping</span>
          </a>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarNav">
            <ul class="navbar-nav nav-menu ms-auto">
              <li class="nav-item">
                <a class="nav-link nav-item-link" href="index.html">HOME</a>
              </li>
              <li class="nav-item">
                <a class="nav-link nav-item-link" href="about.html">ABOUT</a>
              </li>
              <li class="nav-item">
                <a class="nav-link nav-item-link" href="products.html">PRODUCT</a>
              </li>
              <li class="nav-item">
                <a class="nav-link nav-item-link" href="gallery.html">GALLERY</a>
              </li>
              <li class="nav-item">
                <a class="nav-link nav-item-link" href="contact.html">CONTACT</a>
              </li>
            </ul>
            <div class="navbar-icons ms-3">
              <a href="cart.html" class="nav-icon cart-icon" title="Shopping Cart">
                🛒
                <span class="cart-count">0</span>
              </a>
              <a href="login.html" class="nav-icon" title="Login">👤</a>
            </div>
          </div>
        </div>
      </nav>
    `;
    headerContainer.innerHTML = headerHTML;
    
    // Add active link indicator
    updateActiveLink();
    window.addEventListener('hashchange', updateActiveLink);
  }

  // Only create footer if it doesn't already exist
  const footerContainer = document.getElementById('footerContainer');
  
  if (footerContainer && !document.querySelector('footer')) {
    const footerHTML = `
      <footer>
        <div class="footer-content">
          <div class="footer-section">
            <h3>Online Shopping</h3>
            <p>Discover quality products at great prices. Your trusted online shopping destination.</p>
            <div class="social-links">
              <a href="https://instagram.com" target="_blank" title="Instagram">📷</a>
              <a href="https://facebook.com" target="_blank" title="Facebook">f</a>
              <a href="https://tiktok.com" target="_blank" title="TikTok">🎵</a>
              <a href="https://youtube.com" target="_blank" title="YouTube">▶️</a>
              <a href="https://twitter.com" target="_blank" title="Twitter">𝕏</a>
            </div>
          </div>
          
          <div class="footer-section">
            <h3>Quick Links</h3>
            <a href="index.html">Home</a>
            <a href="about.html">About</a>
            <a href="products.html">Products</a>
            <a href="gallery.html">Gallery</a>
            <a href="contact.html">Contact</a>
          </div>
          
          <div class="footer-section">
            <h3>Support</h3>
            <a href="contact.html">Contact Us</a>
            <a href="#">FAQs</a>
            <a href="#">Returns</a>
            <a href="#">Shipping Info</a>
          </div>
          
          <div class="footer-section">
            <h3>Services</h3>
            <a href="#">Camera Sales</a>
            <a href="#">Maintenance</a>
            <a href="#">Workshops</a>
            <a href="#">Trade-In Program</a>
          </div>
        </div>
        
        <div class="footer-bottom">
          <p>© 2025 Online Shopping — All Rights Reserved.</p>
        </div>
      </footer>
    `;
    footerContainer.innerHTML = footerHTML;
  }

  // Handle scroll effects on navbar
  window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.modern-navbar');
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  });

  // Update cart count
  updateCartCount();
});

function updateActiveLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-item-link');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

function updateCartCount() {
  const cartItems = JSON.parse(localStorage.getItem('cart')) || [];
  const cartCount = document.querySelector('.cart-count');
  if (cartCount) {
    cartCount.textContent = cartItems.length;
  }
}

// Listen for cart updates
window.addEventListener('cartUpdated', updateCartCount);
window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.modern-navbar');
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  
  if (navbar) {
    if (scrollTop > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  
  lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// Add ripple effect to nav links and initialize header on page load
document.addEventListener('DOMContentLoaded', function() {
  // Only create header if not already in container (prevents duplication)
  const headerContainer = document.getElementById('headerContainer');
  if (headerContainer && headerContainer.children.length === 0) {
    const header = createHeader();
    headerContainer.appendChild(header);
  }
  
  // Create footer if footer container exists
  const footerContainer = document.getElementById('footerContainer');
  if (footerContainer && footerContainer.children.length === 0 && typeof createFooter === 'function') {
    const footer = createFooter();
    footerContainer.appendChild(footer);
  }
  
  // Nav link animations
  const navLinks = document.querySelectorAll('.nav-item-link');
  navLinks.forEach(link => {
    link.addEventListener('mouseenter', function() {
      this.classList.add('active-glow');
    });
    link.addEventListener('mouseleave', function() {
      this.classList.remove('active-glow');
    });
  });
  
  // Cart badge update on cart changes
  window.addEventListener('storage', function(e) {
    if (e.key === 'cart') {
      updateCartBadge();
    }
  });
});

