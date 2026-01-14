// ===== LOGIN.HTML - LOGIN PAGE INITIALIZATION =====

document.addEventListener("DOMContentLoaded", function() {
  // Initialize AOS
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 1000,
      once: true
    });
  }

  // Attach password toggle listeners
  const toggleBtns = document.querySelectorAll('.toggle-password');
  toggleBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const fieldId = this.getAttribute('data-target');
      if (fieldId) {
        togglePasswordVisibility(fieldId);
      }
    });
  });
});

// Toggle password visibility
function togglePasswordVisibility(fieldId) {
  const field = document.getElementById(fieldId);
  const toggle = document.querySelector(`.toggle-password[data-target="${fieldId}"]`);

  if (field.type === 'password') {
    field.type = 'text';
    if (toggle) toggle.textContent = '👁️‍🗨️';
  } else {
    field.type = 'password';
    if (toggle) toggle.textContent = '👁️';
  }
}

// Show error message
function showError(message) {
  const errorDiv = document.getElementById('errorMessage');
  if (errorDiv) {
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
    
    // Trigger shake animation
    errorDiv.classList.remove('shake');
    void errorDiv.offsetWidth; // Trigger reflow
    errorDiv.classList.add('shake');
  }
}
