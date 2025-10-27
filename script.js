/* ===== Utils ===== */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

/* ===== Sticky Header ===== */
const header = $('#site-header');
window.addEventListener('scroll', () => {
  if (!header) return;
  header.classList.toggle('sticky', window.scrollY > 10);
});

/* ===== Menu Toggle (mobile) ===== */
const menuToggle = $('#menu-toggle');
const navigation = $('#navigation');

function setMenuAria(open) {
  if (!menuToggle) return;
  menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
}
function toggleMenu() {
  if (!menuToggle || !navigation) return;
  menuToggle.classList.toggle('active');
  navigation.classList.toggle('open');
  setMenuAria(navigation.classList.contains('open'));
}
if (menuToggle) menuToggle.addEventListener('click', toggleMenu);

/* Close mobile nav on link click */
if (navigation) {
  $$( 'a', navigation ).forEach(a => {
    a.addEventListener('click', () => {
      if (navigation.classList.contains('open')) toggleMenu();
    });
  });
}

/* ===== Smooth Scroll with offset (for header) ===== */
$$('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e){
    const href = this.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const headerHeight = header ? header.offsetHeight : 60;
      const top = target.getBoundingClientRect().top + window.scrollY - (headerHeight + 10);
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ===== Reveal on Scroll (custom) ===== */
const revealElements = $$('.reveal');

function revealOnScroll(){
  const threshold = 120;
  const windowH = window.innerHeight;
  revealElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < windowH - threshold) {
      el.classList.add('active');
    } else {
      el.classList.remove('active');
    }
  });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('resize', revealOnScroll);
document.addEventListener('DOMContentLoaded', revealOnScroll);

/* ===== Parallax banner background ===== */
const banner = $('#banner');
window.addEventListener('scroll', () => {
  if (!banner) return;
  const sc = window.scrollY;
  banner.style.backgroundPosition = `center ${sc * 0.45}px`;
});

/* ===== Typing text effect ===== */
const typingEl = $('#typing');
if (typingEl) {
  const original = typingEl.textContent.trim();
  typingEl.textContent = '';
  typingEl.classList.add('caret-blink');
  let i = 0;
  const speed = 70; // ms per char
  function typeChar(){
    if (i <= original.length) {
      typingEl.textContent = original.slice(0, i);
      i++;
      setTimeout(typeChar, speed);
    } else {
      // stop caret blink after finished typing for a calmer feel
      setTimeout(()=> typingEl.classList.remove('caret-blink'), 800);
    }
  }
  setTimeout(typeChar, 300);
}

/* ===== Floating beans subtle randomization (improve feel) ===== */
(function randomizeFloating() {
  const beans = $$('.floating-beans span');
  beans.forEach((b, idx) => {
    const dur = 6 + Math.random() * 3; // 6..9s
    const delay = Math.random() * 4; // 0..4s
    b.style.animationDuration = `${dur}s`;
    b.style.animationDelay = `${delay}s`;
    const size = 8 + Math.random() * 8;
    b.style.width = `${size}px`;
    b.style.height = `${size}px`;
    b.style.left = `${5 + Math.random() * 90}%`;
    b.style.opacity = 0.9 - Math.random() * 0.5;
  });
})();

/* ===== Contact form demo handler (fake submit) ===== */
const contactForm = $('#contact-form');
const formStatus = $('#form-status');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // simple validation
    const name = contactForm.querySelector('input[name="name"]');
    const email = contactForm.querySelector('input[name="email"]');
    const message = contactForm.querySelector('textarea[name="message"]');
    if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
      if (formStatus) formStatus.textContent = 'Please fill all fields.';
      return;
    }
    // mimic sending
    if (formStatus) formStatus.textContent = 'Sending...';
    const submitBtn = contactForm.querySelector('button[type="submit"]') || contactForm.querySelector('input[type="submit"], button.btn');
    if (submitBtn) submitBtn.disabled = true;
    setTimeout(() => {
      if (formStatus) formStatus.textContent = 'Message sent — thanks! ☕';
      contactForm.reset();
      if (submitBtn) submitBtn.disabled = false;
    }, 1100);
  });
}

/* ===== Year in footer ===== */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ===== AOS is initialized in HTML after script load (keeps things simple) ===== */
/* ===== Accessibility: close nav on Escape ===== */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navigation && navigation.classList.contains('open')) {
    toggleMenu();
  }
});
