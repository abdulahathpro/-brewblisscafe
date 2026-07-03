// script.js
// This file adds interactive behavior for the Brew Bliss Cafe website.

// Wait for the page to load before using DOM elements.
document.addEventListener('DOMContentLoaded', function () {
  var orderButton = document.getElementById('orderBtn');
  var contactForm = document.getElementById('contactForm');
  var fadeSections = document.querySelectorAll('.fade-section');

  // Show an alert when the Order Now button is clicked.
  orderButton.addEventListener('click', function () {
    alert('Thank you for your order! ☕');
  });

  // Prevent the form from reloading the page on submit.
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    alert('Thank you for contacting Brew Bliss Cafe!');
    contactForm.reset();
  });

  // Add fade-in animation when sections scroll into view.
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.2,
  });

  fadeSections.forEach(function (section) {
    observer.observe(section);
  });
});
