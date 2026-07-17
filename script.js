/**
 * Creative Portfolio Interaction Engine
 * Features: Custom Cursor, Theme Switcher, Mobile Navigation, Magnetic Buttons,
 *           Scroll Spy, Project Filtering, Scroll Reveal, Form Validation.
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initCustomCursor();
  initMobileMenu();
  initScrollEffects();
  initProjectFiltering();
  initContactForm();
  initMagneticButtons();
});

/* ==========================================================================
   THEME TOGGLER (Light / Dark Theme)
   ========================================================================== */
function initTheme() {
  const themeToggle = document.getElementById('themeToggle');
  if (!themeToggle) return;

  // Check user preference in localStorage, fallback to system preferred dark theme
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'light' || (!savedTheme && !prefersDark)) {
    document.body.classList.remove('dark-theme');
    document.body.classList.add('light-theme');
  } else {
    document.body.classList.remove('light-theme');
    document.body.classList.add('dark-theme');
  }

  // Handle toggle click
  themeToggle.addEventListener('click', () => {
    if (document.body.classList.contains('light-theme')) {
      document.body.classList.replace('light-theme', 'dark-theme');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.replace('dark-theme', 'light-theme');
      localStorage.setItem('theme', 'light');
    }
  });
}

/* ==========================================================================
   CUSTOM INTERACTIVE CURSOR
   ========================================================================== */
function initCustomCursor() {
  const cursor = document.getElementById('customCursor');
  const cursorDot = document.getElementById('customCursorDot');
  if (!cursor || !cursorDot) return;

  let mouseX = 0, mouseY = 0; // Mouse coords
  let cursorX = 0, cursorY = 0; // Cursor coords (buffered)

  // Track mouse coordinates
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Dot moves instantly
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;

    if (!document.body.classList.contains('custom-cursor-active')) {
      document.body.classList.add('custom-cursor-active');
    }
  });

  // Smooth trailing cursor animation loop
  function animateCursor() {
    // Linear interpolation for smooth delay
    const dx = mouseX - cursorX;
    const dy = mouseY - cursorY;
    cursorX += dx * 0.15;
    cursorY += dy * 0.15;

    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;

    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hide/Show cursor when mouse leaves/enters window viewport
  document.addEventListener('mouseleave', () => {
    document.body.classList.remove('custom-cursor-active');
  });
  document.addEventListener('mouseenter', () => {
    document.body.classList.add('custom-cursor-active');
  });

  // Hover states on links, buttons, and form controls
  const hoverElements = document.querySelectorAll('a, button, input, textarea, .project-card, .filter-btn');
  hoverElements.forEach(elem => {
    elem.addEventListener('mouseenter', () => {
      cursor.classList.add('hovered');
      cursorDot.classList.add('hovered');
    });
    elem.addEventListener('mouseleave', () => {
      cursor.classList.remove('hovered');
      cursorDot.classList.remove('hovered');
    });
  });
}

/* ==========================================================================
   MOBILE NAVIGATION MENU
   ========================================================================== */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburgerMenu');
  const navMenu = document.getElementById('navMenu');
  if (!hamburger || !navMenu) return;

  // Toggle open class
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navMenu.classList.toggle('open');
  });

  // Close menu on click of navigation links
  const navLinks = navMenu.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navMenu.classList.remove('open');
    });
  });

  // Close menu if user clicks outside header
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#navbar') && navMenu.classList.contains('open')) {
      hamburger.classList.remove('open');
      navMenu.classList.remove('open');
    }
  });
}

/* ==========================================================================
   SCROLL EFFECTS (Reveal Animations, Navbar Scrolled State, Scroll Spy)
   ========================================================================== */
function initScrollEffects() {
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  
  // Navbar state change on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Intersection Observer for Scroll Spy (Active nav states) and Scroll Reveal Animations
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -40% 0px', // Trigger when section is in viewport focus
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Scroll Spy active navigation highlight
        const activeSectionId = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${activeSectionId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });

        // Add class to run reveal animations
        entry.target.classList.add('revealed');
        
        // Trigger specific sub-animations (e.g. skill bar width fills)
        const subRevealElements = entry.target.querySelectorAll('.scroll-reveal, .skills-category');
        subRevealElements.forEach(elem => elem.classList.add('revealed'));
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    observer.observe(section);
  });
}

/* ==========================================================================
   INTERACTIVE PORTFOLIO PROJECT FILTERING
   ========================================================================== */
function initProjectFiltering() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Toggle active states on filter buttons
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        if (filterVal === 'all' || cardCategory === filterVal) {
          // Show with animate
          card.classList.remove('hide');
          // Smooth fade-in trigger
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 10);
        } else {
          // Hide with animate
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          // Remove from layout after transition completes
          setTimeout(() => {
            card.classList.add('hide');
          }, 400);
        }
      });
    });
  });
}

/* ==========================================================================
   CONTACT FORM VALIDATION & HANDLING
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const notification = document.getElementById('formNotification');
  if (!form || !notification) return;

  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');

  // Input Event Listeners for Live Validation feedback
  nameInput.addEventListener('input', () => validateField(nameInput, validateName));
  emailInput.addEventListener('input', () => validateField(emailInput, validateEmail));
  messageInput.addEventListener('input', () => validateField(messageInput, validateMessage));

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Check all fields
    const isNameValid = validateField(nameInput, validateName);
    const isEmailValid = validateField(emailInput, validateEmail);
    const isMsgValid = validateField(messageInput, validateMessage);

    if (isNameValid && isEmailValid && isMsgValid) {
      // Mock submit visualization
      const submitBtn = document.getElementById('submitBtn');
      const submitText = submitBtn.querySelector('span');
      
      submitBtn.disabled = true;
      submitText.textContent = 'Sending...';

      setTimeout(() => {
        // Show Success Popup Screen
        notification.classList.add('show');
        form.reset();
        
        // Reset submit button state
        submitBtn.disabled = false;
        submitText.textContent = 'Send Message';

        // Automatically hide success modal after a delay
        setTimeout(() => {
          notification.classList.remove('show');
        }, 3000);
      }, 1500);
    }
  });

  // Validation helper routines
  function validateField(input, validationFn) {
    const parent = input.closest('.form-group');
    const isValid = validationFn(input.value.trim());

    if (isValid) {
      parent.classList.remove('invalid');
    } else {
      parent.classList.add('invalid');
    }
    return isValid;
  }

  function validateName(value) {
    return value.length >= 3;
  }

  function validateEmail(value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value);
  }

  function validateMessage(value) {
    return value.length >= 10;
  }
}

/* ==========================================================================
   MAGNETIC INTERACTION EFFECT FOR BUTTONS
   ========================================================================== */
function initMagneticButtons() {
  const magneticItems = document.querySelectorAll('.magnetic');
  
  magneticItems.forEach(item => {
    item.addEventListener('mousemove', (e) => {
      const boundBox = item.getBoundingClientRect();
      
      // Calculate mouse displacement relative to center of button
      const itemCenterX = boundBox.left + boundBox.width / 2;
      const itemCenterY = boundBox.top + boundBox.height / 2;
      
      const mouseX = e.clientX;
      const mouseY = e.clientY;
      
      const moveX = (mouseX - itemCenterX) * 0.35; // Magnet strength divisor
      const moveY = (mouseY - itemCenterY) * 0.35;

      // Apply displacement translation transform
      item.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });

    item.addEventListener('mouseleave', () => {
      // Reset translation transform on exit
      item.style.transform = 'translate(0, 0)';
    });
  });
}
