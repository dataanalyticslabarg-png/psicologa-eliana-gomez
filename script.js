const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('#nav-menu');
const backToTop = document.querySelector('.back-to-top');
const fadeElements = document.querySelectorAll('.fade-in');

// Menú mobile accesible: sincroniza clase visual y estado aria-expanded.
navToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

// Cierra el menú después de elegir una sección en pantallas chicas.
navMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// El botón aparece solo cuando ya tiene sentido volver al inicio.
const showBackToTop = () => {
  backToTop.classList.toggle('is-visible', window.scrollY > 500);
};

window.addEventListener('scroll', showBackToTop, { passive: true });

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Revela secciones al entrar en pantalla sin bloquear la carga inicial.
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  fadeElements.forEach((element) => observer.observe(element));
} else {
  fadeElements.forEach((element) => element.classList.add('is-visible'));
}

showBackToTop();
