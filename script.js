document.addEventListener('DOMContentLoaded', () => {

  // Year update

  document.getElementById('year').textContent = new Date().getFullYear();

  // Reveal animation

  const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) entry.target.classList.add('in');

    });

  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Mobile menu toggle

  const btn = document.querySelector('.hamburger');

  const nav = document.querySelector('nav');

  btn.addEventListener('click', () => {

    nav.style.display = nav.style.display === 'block' ? '' : 'block';

  });

  // Contact form handling

  const form = document.getElementById('contactForm');

  const formMsg = document.getElementById('formMsg');

  form.addEventListener('submit', e => {

    e.preventDefault();

    const name = document.getElementById('name').value.trim();

    const email = document.getElementById('email').value.trim();

    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {

      formMsg.textContent = 'Please fill all fields.';

      return;

    }

    formMsg.textContent = 'Sending...';

    setTimeout(() => {

      formMsg.textContent = 'Thanks — I will get back to you shortly.';

      form.reset();

    }, 800);

  });

});