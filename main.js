/* ============================================================
   AUSHITA SEWA — Main JavaScript
   ============================================================ */

// ─── CONFIG ───────────────────────────────────────────────
// Change this to your actual email address
const CONTACT_EMAIL = 'contact@aushitasewa.com';

// ─── AOS INIT ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
    });
  }

  initNavbar();
  initHamburger();
  initScrollTop();
  initFAQ();
  initContactForm();
  initYearFooter();
  initSmoothScroll();
});

// ─── NAVBAR ───────────────────────────────────────────────
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// ─── HAMBURGER ────────────────────────────────────────────
function initHamburger() {
  const btn = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');
  if (!btn || !links) return;

  btn.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    btn.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on link click
  links.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      links.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (!links.contains(e.target) && !btn.contains(e.target)) {
      links.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

// ─── SCROLL TO TOP ────────────────────────────────────────
function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ─── FAQ ACCORDION ────────────────────────────────────────
function initFAQ() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach(item => {
    const btn = item.querySelector('.faq-q');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // Close all
      items.forEach(i => i.classList.remove('open'));
      // Open clicked (unless it was already open)
      if (!isOpen) item.classList.add('open');
    });
  });
}

// ─── CONTACT FORM ─────────────────────────────────────────
function initContactForm() {
  const form = document.getElementById('contactForm');
  const successEl = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    // Validate
    if (!validateForm(form)) return;

    // Loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

    // Collect data
    const data = {
      fullName: form.fullName.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      service: form.service.value,
      details: form.details.value.trim(),
    };

    // Build mailto link as fallback (since no backend)
    const subject = encodeURIComponent(`[Aushita Sewa] New Inquiry: ${data.service}`);
    const body = encodeURIComponent(
      `New inquiry from Aushita Sewa website:\n\n` +
      `Name: ${data.fullName}\n` +
      `Email: ${data.email}\n` +
      `Phone: ${data.phone || 'Not provided'}\n` +
      `Service: ${data.service}\n\n` +
      `Project Details:\n${data.details || 'Not provided'}`
    );

    // Open mailto (works without backend; replace with fetch to API if you have one)
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    // Simulate brief delay then show success
    await wait(800);
    form.style.display = 'none';
    if (successEl) successEl.style.display = 'block';

    submitBtn.disabled = false;
    submitBtn.innerHTML = originalText;
  });
}

function validateForm(form) {
  let valid = true;
  const required = form.querySelectorAll('[required]');
  required.forEach(field => {
    field.style.borderColor = '';
    if (!field.value.trim()) {
      field.style.borderColor = '#ef4444';
      valid = false;
    }
  });

  const emailField = form.querySelector('input[type="email"]');
  if (emailField && emailField.value && !isValidEmail(emailField.value)) {
    emailField.style.borderColor = '#ef4444';
    valid = false;
  }

  if (!valid) {
    const firstInvalid = form.querySelector('[style*="ef4444"]');
    if (firstInvalid) firstInvalid.focus();
  }
  return valid;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ─── FOOTER YEAR ──────────────────────────────────────────
function initYearFooter() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}

// ─── SMOOTH SCROLL ────────────────────────────────────────
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

// ─── NAVBAR ACTIVE SECTION HIGHLIGHT ─────────────────────
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${entry.target.id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  },
  { rootMargin: '-40% 0px -55% 0px' }
);

sections.forEach(section => observer.observe(section));

// ─── FLOATING CARD PARALLAX (subtle, desktop only) ────────
if (window.matchMedia('(min-width: 1024px)').matches) {
  window.addEventListener('mousemove', e => {
    const xRatio = (e.clientX / window.innerWidth - 0.5) * 2;
    const yRatio = (e.clientY / window.innerHeight - 0.5) * 2;
    document.querySelectorAll('.floating-card').forEach((card, i) => {
      const depth = (i + 1) * 4;
      card.style.transform = `translate(${xRatio * depth}px, ${yRatio * depth}px)`;
    });
  }, { passive: true });
}
