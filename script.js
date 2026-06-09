// Safar-e-Pakistan client-side interactions

document.addEventListener('DOMContentLoaded', () => {
  // Navigation elements
  const header = document.getElementById('header');
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  
  // Tab elements for Travel Guide widget
  const tabTriggers = document.querySelectorAll('.tab-trigger');
  const tabPanes = document.querySelectorAll('.tab-pane');
  
  // Form and Modal elements
  const enquiryForm = document.getElementById('enquiry-form');
  const modal = document.getElementById('modal');
  const modalClose = document.getElementById('modal-close');
  
  // Scroll elements
  const scrollTopBtn = document.getElementById('scroll-top');
  const sections = document.querySelectorAll('section, article.narrative');

  // Toggle mobile navigation menu drawer
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.contains('open');
      hamburger.classList.toggle('open');
      navMenu.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', !isOpen);
    });

    // Close menu when a navigation item is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Handle sticky nav compression, top button reveal, and scroll spy
  const onScroll = () => {
    const scrollY = window.scrollY;

    // Sticky nav compression on scrolling
    if (scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Toggle scroll to top button visibility
    if (scrollY > 300) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }

    // Highlight active link based on scroll position
    let activeSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        activeSectionId = section.getAttribute('id');
      }
    });

    if (activeSectionId) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${activeSectionId}`) {
          link.classList.add('active');
        }
      });
    }
  };

  window.addEventListener('scroll', onScroll);

  // Smooth back to top action
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // Interactive sidebar tab switching
  tabTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      // Deactivate all tab links
      tabTriggers.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });

      // Hide all panels
      tabPanes.forEach(pane => {
        pane.classList.remove('active');
      });

      // Activate selected tab trigger
      trigger.classList.add('active');
      trigger.setAttribute('aria-selected', 'true');

      // Expose target panel content
      const targetId = trigger.getAttribute('aria-controls');
      const targetPane = document.getElementById(targetId);
      if (targetPane) {
        targetPane.classList.add('active');
      }
    });
  });

  // Handle trip enquiry form submission
  if (enquiryForm && modal) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Print data to console (simulating server call)
      const data = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        destination: document.getElementById('destination').value,
        notes: document.getElementById('notes').value
      };
      console.log('Enquiry Form Data Submitted:', data);

      // Open success modal overlay
      modal.classList.add('open');
      
      // Reset all inputs
      enquiryForm.reset();
    });

    // Close success modal button action
    if (modalClose) {
      modalClose.addEventListener('click', () => {
        modal.classList.remove('open');
      });
    }

    // Close modal when clicking outside of modal content card
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('open');
      }
    });

    // Close modal via Escape key press
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        modal.classList.remove('open');
      }
    });
  }
});
