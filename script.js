document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link, .nav-btn');
  
    if (mobileToggle && navMenu) {
      mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Update aria-expanded if useful for accessibility accessibility
        const isExpanded = navMenu.classList.contains('active');
        mobileToggle.setAttribute('aria-expanded', isExpanded);
      });
    }
  
    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
          mobileToggle.classList.remove('active');
          navMenu.classList.remove('active');
        }
      });
    });
  
    // 2. Form Submission Handling
    const form = document.getElementById('interestForm');
    const formStatus = document.getElementById('formStatus');
  
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simple client-side validation check (HTML5 requires takes care of most of it)
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
  
        if (name && email && message) {
          // Simulate form submission
          form.querySelector('button').textContent = "Sending...";
          form.querySelector('button').disabled = true;
          
          setTimeout(() => {
            // Success response
            formStatus.textContent = "Thank you! Your interest has been registered.";
            formStatus.classList.add('success');
            form.reset();
            
            // Reset button
            form.querySelector('button').textContent = "Register Interest";
            form.querySelector('button').disabled = false;
            
            // Clear message after several seconds
            setTimeout(() => {
              formStatus.textContent = "";
              formStatus.classList.remove('success');
            }, 5000);
            
          }, 1200);
        }
      });
    }
  });