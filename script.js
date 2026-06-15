// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
 
navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});
 
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});
 
// Rotating tagline word
const tagEl = document.querySelector('.tagword');
if (tagEl) {
  const words = JSON.parse(tagEl.dataset.words);
  let i = 0;
  setInterval(() => {
    i = (i + 1) % words.length;
    tagEl.style.opacity = 0;
    setTimeout(() => {
      tagEl.textContent = words[i];
      tagEl.style.opacity = 1;
    }, 200);
  }, 2400);
  tagEl.style.transition = 'opacity 0.2s ease';
}
 
// Reveal sections on scroll
const sections = document.querySelectorAll('.section');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.12 });
 
sections.forEach(sec => {
  sec.style.opacity = '0';
  sec.style.transform = 'translateY(24px)';
  sec.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(sec);
});