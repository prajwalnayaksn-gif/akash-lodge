const navbar = document.getElementById('navbar');
const revealElements = document.querySelectorAll('.reveal');
const form = document.getElementById('booking-form');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  revealElements.forEach((element, index) => {
    const elementTop = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    if (elementTop < windowHeight - 80) {
      setTimeout(() => element.classList.add('active'), index * 120);
    }
  });
});

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', navMenu.classList.contains('open'));
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    if (navMenu.classList.contains('open')) {
      navMenu.classList.remove('open');
    }
  });
});

window.addEventListener('load', () => {
  window.dispatchEvent(new Event('scroll'));
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  alert('Thank you! Your message has been noted. We will contact you shortly.');
  form.reset();
});
