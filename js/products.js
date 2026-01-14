// ===== PRODUCTS.HTML - PRODUCTS PAGE INITIALIZATION =====

document.addEventListener("DOMContentLoaded", function() {
  // Create filter UI
  if (typeof createFilterUI === 'function') {
    createFilterUI();
  }

  // Initialize AOS
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 1000,
      once: true
    });
  }
});
