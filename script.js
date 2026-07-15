document.getElementById('year').textContent = new Date().getFullYear();

const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});
document.querySelectorAll('.mobile-link').forEach((link) => {
  link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

// Nav text color follows the background of whichever section sits under it
const navbar = document.getElementById('navbar');
const navSections = document.querySelectorAll('[data-nav]');
let ticking = false;

function updateNavTheme() {
  const probeY = 60;
  let current = navSections[0];
  navSections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= probeY && rect.bottom > probeY) {
      current = section;
    }
  });
  if (current) {
    navbar.dataset.theme = current.dataset.nav;
  }
  ticking = false;
}

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(updateNavTheme);
    ticking = true;
  }
});
updateNavTheme();

const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealEls.forEach((el) => observer.observe(el));

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.remove('opacity-0');
  toast.classList.add('opacity-100');
  setTimeout(() => {
    toast.classList.remove('opacity-100');
    toast.classList.add('opacity-0');
  }, 1800);
}

document.querySelectorAll('.contact-card').forEach((card) => {
  card.addEventListener('click', () => {
    const value = card.querySelector('.contact-value')?.textContent;
    if (value) showToast(`${value} 확인!`);
  });
});
