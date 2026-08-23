document.addEventListener('DOMContentLoaded', function () {
  // Initialize Lucide icons
  lucide.createIcons();

  // Set current year in footer
  document.getElementById('current-year').textContent = new Date().getFullYear();

  // Mobile menu toggle
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const mobileMenu = document.querySelector('.mobile-menu');
  const menuIcon = document.querySelector('.menu-icon');

  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      mobileMenu.classList.toggle('open');
      if (mobileMenu.classList.contains('open')) {
        menuIcon.setAttribute('name', 'x');
      } else {
        menuIcon.setAttribute('name', 'menu');
      }
      lucide.createIcons();
    });
  }

  // Close mobile menu when clicking on a link
  const mobileLinks = document.querySelectorAll('.mobile-link');
  mobileLinks.forEach(link => {
    link.addEventListener('click', function () {
      mobileMenu.classList.remove('open');
      menuIcon.setAttribute('name', 'menu');
      lucide.createIcons();
    });
  });

  // Navbar scroll effect
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Theme toggle
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.querySelector('.theme-icon');
  const storedTheme = localStorage.getItem('theme') || 'light';

  // Apply stored theme
  if (storedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeIcon.setAttribute('name', 'sun');
  } else {
    themeIcon.setAttribute('name', 'moon');
  }
  lucide.createIcons();

  // Toggle theme
  themeToggle.addEventListener('click', function () {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');

    if (isDarkMode) {
      themeIcon.setAttribute('name', 'sun');
      localStorage.setItem('theme', 'dark');
    } else {
      themeIcon.setAttribute('name', 'moon');
      localStorage.setItem('theme', 'light');
    }
    lucide.createIcons();
  });

  // Contact form submission
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      // Get form data
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const message = document.getElementById('message').value;

      // Simulate form submission
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;

      setTimeout(() => {
        console.log('Form submitted:', { name, email, message });

        // Show success message
        contactForm.innerHTML = `
            <div class="success-message">
              <h3 style="color: var(--success); margin-bottom: 1rem;">Message sent!</h3>
              <p>Thanks for reaching out, ${name}. I'll get back to you soon.</p>
            </div>
          `;
      }, 1500);
    });
  }

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();

      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 70,
          behavior: 'smooth'
        });
      }
    });
  });

  // Simple animations on scroll
  const animateOnScroll = () => {
    const elements = document.querySelectorAll('.project-card, .skill-group, .education-card, .contact-card');

    elements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;

      if (elementTop < windowHeight - 100) {
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
      }
    });
  };

  // Apply initial styles for animation
  const elementsToAnimate = document.querySelectorAll('.project-card, .skill-group, .education-card, .contact-card');
  elementsToAnimate.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });

  // Run animation on load and scroll
  animateOnScroll();
  window.addEventListener('scroll', animateOnScroll);
});
