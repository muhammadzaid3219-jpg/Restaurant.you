// Responsive Navbar Toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Smooth Scroll for Anchor Links (for browsers that don't support CSS scroll-behavior)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    // Only smooth scroll if on-page link
    if (this.hash && document.querySelector(this.hash)) {
      e.preventDefault();
      document.querySelector(this.hash).scrollIntoView({
        behavior: 'smooth'
      });
      // Close mobile nav after click
      navLinks.classList.remove('open');
    }
  });
});

// Gallery Lightbox
const galleryGrid = document.getElementById('galleryGrid');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

galleryGrid.addEventListener('click', function(e) {
  if (e.target.tagName === 'IMG') {
    lightboxImg.src = e.target.src.replace('w=400', 'w=1000');
    lightbox.classList.add('active');
  }
});

lightboxClose.addEventListener('click', function() {
  lightbox.classList.remove('active');
});

lightbox.addEventListener('click', function(e) {
  if (e.target === lightbox) {
    lightbox.classList.remove('active');
  }
});

// Contact Form Submission (Demo Only)
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', function(e) {
  e.preventDefault();
  formMessage.textContent = "Thank you for contacting us! We'll get back to you soon.";
  contactForm.reset();
  setTimeout(() => {
    formMessage.textContent = "";
  }, 5000);
});

// Parallax Effect for Hero Section (JS fallback for mobile)
window.addEventListener('scroll', function() {
  const hero = document.querySelector('.hero');
  if (window.innerWidth > 1024) {
    const scrolled = window.pageYOffset;
    hero.style.backgroundPositionY = -(scrolled * 0.3) + 'px';
  }
});
