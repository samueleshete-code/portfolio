/**
 * SAMUEL ESHETE PORTFOLIO - MAIN JAVASCRIPT
 * Author: Samuel Eshete
 * Version: 1.0.0
 */

'use strict';

/* =============================================
   LOADING SCREEN
============================================= */
window.addEventListener('load', () => {
  const loader = document.getElementById('loading-screen');
  if (!loader) return;
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
  }, 2000);
});
// Prevent scroll during loader
document.body.style.overflow = 'hidden';

/* =============================================
   CUSTOM CURSOR
============================================= */
const cursorDot = document.getElementById('cursorDot');
const cursorOutline = document.getElementById('cursorOutline');

if (window.matchMedia('(pointer: fine)').matches && cursorDot && cursorOutline) {
  let mouseX = 0, mouseY = 0;
  let outlineX = 0, outlineY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';
  });

  function animateCursor() {
    outlineX += (mouseX - outlineX) * 0.15;
    outlineY += (mouseY - outlineY) * 0.15;
    cursorOutline.style.left = outlineX + 'px';
    cursorOutline.style.top = outlineY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Cursor grow on interactive elements
  document.querySelectorAll('a, button, .filter-btn, .project-card, .service-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorDot.style.width = '16px';
      cursorDot.style.height = '16px';
      cursorOutline.style.width = '56px';
      cursorOutline.style.height = '56px';
      cursorOutline.style.borderColor = 'rgba(37,99,235,0.8)';
    });
    el.addEventListener('mouseleave', () => {
      cursorDot.style.width = '8px';
      cursorDot.style.height = '8px';
      cursorOutline.style.width = '36px';
      cursorOutline.style.height = '36px';
      cursorOutline.style.borderColor = 'rgba(37,99,235,0.5)';
    });
  });
}

/* =============================================
   NAVBAR: SCROLL BEHAVIOR & ACTIVE LINK
============================================= */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

function updateNavbar() {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
}

function setActiveLink() {
  let currentSection = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      currentSection = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    const isActive = link.getAttribute('href') === `#${currentSection}`;
    link.classList.toggle('active', isActive);
    // Update aria-current for screen readers
    if (isActive) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

/* Single, consolidated scroll handler — prevents multiple listeners */
function onScroll() {
  updateNavbar();
  setActiveLink();
  handleBackToTop();
  revealOnScroll();
}
window.addEventListener('scroll', onScroll, { passive: true });

// Run immediately on load
updateNavbar();
setActiveLink();

/* =============================================
   MOBILE HAMBURGER MENU
============================================= */
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('open');
});

// Close menu on link click
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('open');
  });
});

// Close on outside click
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    hamburger.classList.remove('active');
    navMenu.classList.remove('open');
  }
});

/* =============================================
   SMOOTH SCROLLING
============================================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      const offset = parseInt(getComputedStyle(document.documentElement)
        .getPropertyValue('--nav-height')) || 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* =============================================
   THEME TOGGLE (DARK / LIGHT)
============================================= */
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const htmlEl = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
htmlEl.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = htmlEl.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  htmlEl.setAttribute('data-theme', next);
  localStorage.setItem('portfolio-theme', next);
  updateThemeIcon(next);
});

function updateThemeIcon(theme) {
  themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

/* =============================================
   TYPING ANIMATION
============================================= */
const typingEl = document.getElementById('typingText');
const phrases = [
  'Frontend Developer',
  'React Developer',
  'UI/UX Enthusiast',
  'Creative Coder',
  'Problem Solver',
  'Web Designer'
];

let phraseIdx = 0;
let charIdx = 0;
let isDeleting = false;
let typingTimeout;

function typeWriter() {
  const currentPhrase = phrases[phraseIdx];

  if (isDeleting) {
    typingEl.textContent = currentPhrase.substring(0, charIdx - 1);
    charIdx--;
  } else {
    typingEl.textContent = currentPhrase.substring(0, charIdx + 1);
    charIdx++;
  }

  let speed = isDeleting ? 60 : 110;

  if (!isDeleting && charIdx === currentPhrase.length) {
    speed = 2000; // Pause at end
    isDeleting = true;
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    phraseIdx = (phraseIdx + 1) % phrases.length;
    speed = 300;
  }

  typingTimeout = setTimeout(typeWriter, speed);
}

// Start typing after loader
setTimeout(typeWriter, 2200);

/* =============================================
   PARTICLE BACKGROUND (HERO)
============================================= */
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const count = window.innerWidth < 768 ? 20 : 40;

  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.style.cssText = `
      position: absolute;
      width: ${Math.random() * 3 + 1}px;
      height: ${Math.random() * 3 + 1}px;
      background: rgba(37,99,235,${Math.random() * 0.5 + 0.1});
      border-radius: 50%;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      animation: particleFloat ${Math.random() * 10 + 8}s ease-in-out infinite ${Math.random() * 5}s;
      pointer-events: none;
    `;
    container.appendChild(particle);
  }

  const style = document.createElement('style');
  style.textContent = `
    @keyframes particleFloat {
      0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.3; }
      25% { transform: translate(${Math.random() * 40 - 20}px, ${Math.random() * 40 - 20}px) scale(1.2); opacity: 0.8; }
      75% { transform: translate(${Math.random() * 40 - 20}px, ${Math.random() * 40 - 20}px) scale(0.8); opacity: 0.5; }
    }
  `;
  document.head.appendChild(style);
}
createParticles();

/* =============================================
   HERO MOUSE PARALLAX
============================================= */
const heroVisual = document.querySelector('.hero-visual');
if (heroVisual && window.matchMedia('(pointer: fine)').matches) {
  document.querySelector('.hero')?.addEventListener('mousemove', (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xRatio = (e.clientX - rect.left) / rect.width - 0.5;
    const yRatio = (e.clientY - rect.top) / rect.height - 0.5;
    heroVisual.style.transform = `translate(${xRatio * 12}px, ${yRatio * 12}px)`;
  });
  document.querySelector('.hero')?.addEventListener('mouseleave', () => {
    heroVisual.style.transform = 'translate(0, 0)';
  });
}

/* =============================================
   SCROLL REVEAL (AOS-like, custom)
============================================= */
const aosElements = document.querySelectorAll('[data-aos]');

function revealOnScroll() {
  const windowHeight = window.innerHeight;
  aosElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    const delay = parseInt(el.getAttribute('data-aos-delay')) || 0;
    if (rect.top < windowHeight - 80 && !el.classList.contains('aos-animate')) {
      setTimeout(() => el.classList.add('aos-animate'), delay);
    }
  });
}

// Initial check
setTimeout(revealOnScroll, 2100);

/* =============================================
   COUNTER ANIMATION
============================================= */
let countersStarted = false;
const counterEls = document.querySelectorAll('.counter');

function animateCounters() {
  if (countersStarted) return;
  const statsSection = document.querySelector('.about-stats');
  if (!statsSection) return;
  const rect = statsSection.getBoundingClientRect();
  if (rect.top < window.innerHeight - 100) {
    countersStarted = true;
    counterEls.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'));
      const duration = 1800;
      const step = target / (duration / 16);
      let current = 0;
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        counter.textContent = Math.floor(current) + (target >= 10 ? '+' : '');
      }, 16);
    });
  }
}

window.addEventListener('scroll', animateCounters);

/* =============================================
   SKILL BARS ANIMATION
============================================= */
let skillsAnimated = false;

function animateSkillBars() {
  if (skillsAnimated) return;
  const skillsSection = document.querySelector('.skills');
  if (!skillsSection) return;
  const rect = skillsSection.getBoundingClientRect();
  if (rect.top < window.innerHeight - 100) {
    skillsAnimated = true;
    document.querySelectorAll('.skill-fill').forEach(bar => {
      const width = bar.getAttribute('data-width');
      bar.style.width = width + '%';
    });
  }
}

window.addEventListener('scroll', animateSkillBars);

/* =============================================
   PORTFOLIO FILTER
============================================= */
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    projectCards.forEach(card => {
      const categories = card.getAttribute('data-category') || '';
      if (filter === 'all' || categories.includes(filter)) {
        card.classList.remove('hidden');
        card.style.animation = 'none';
        requestAnimationFrame(() => {
          card.style.animation = 'fadeInUp 0.4s ease forwards';
        });
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// Add fade-in keyframe
const filterStyle = document.createElement('style');
filterStyle.textContent = `
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(filterStyle);

/* =============================================
   TESTIMONIALS CAROUSEL
============================================= */
const testimonialCards = document.querySelectorAll('.testimonial-card');
const testiDots = document.getElementById('testiDots');
const testiPrev = document.getElementById('testiPrev');
const testiNext = document.getElementById('testiNext');
let currentTesti = 0;
let testiAutoPlay;

// Create dots
testimonialCards.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.classList.add('testi-dot');
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => goToTesti(i));
  testiDots?.appendChild(dot);
});

function showTesti(idx) {
  testimonialCards.forEach(card => card.classList.remove('active'));
  document.querySelectorAll('.testi-dot').forEach(d => d.classList.remove('active'));
  testimonialCards[idx]?.classList.add('active');
  document.querySelectorAll('.testi-dot')[idx]?.classList.add('active');
  currentTesti = idx;
}

function goToTesti(idx) {
  showTesti(idx);
  resetAutoplay();
}

function nextTesti() {
  goToTesti((currentTesti + 1) % testimonialCards.length);
}

function prevTesti() {
  goToTesti((currentTesti - 1 + testimonialCards.length) % testimonialCards.length);
}

function resetAutoplay() {
  clearInterval(testiAutoPlay);
  testiAutoPlay = setInterval(nextTesti, 5000);
}

testiNext?.addEventListener('click', nextTesti);
testiPrev?.addEventListener('click', prevTesti);

// Swipe support
let touchStartX = 0;
document.querySelector('.testimonials-wrapper')?.addEventListener('touchstart', e => {
  touchStartX = e.changedTouches[0].clientX;
}, { passive: true });
document.querySelector('.testimonials-wrapper')?.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 50) dx < 0 ? nextTesti() : prevTesti();
});

// Initialize
showTesti(0);
testiAutoPlay = setInterval(nextTesti, 5000);

/* =============================================
   CONTACT FORM VALIDATION
============================================= */
const contactForm = document.getElementById('contactForm');

function validateField(id, errorId, validationFn, message) {
  const input = document.getElementById(id);
  const error = document.getElementById(errorId);
  if (!input || !error) return true;

  if (!validationFn(input.value.trim())) {
    error.textContent = message;
    input.classList.add('error');
    return false;
  } else {
    error.textContent = '';
    input.classList.remove('error');
    return true;
  }
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Live validation
['name', 'email', 'subject', 'message'].forEach(id => {
  document.getElementById(id)?.addEventListener('input', () => {
    const input = document.getElementById(id);
    if (input?.classList.contains('error') && input.value.trim().length > 0) {
      input.classList.remove('error');
      document.getElementById(id + 'Error').textContent = '';
    }
  });
});

contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();

  const nameOk     = validateField('name', 'nameError', v => v.length >= 2, 'Please enter your name (min 2 chars).');
  const emailOk    = validateField('email', 'emailError', validateEmail, 'Please enter a valid email address.');
  const subjectOk  = validateField('subject', 'subjectError', v => v.length >= 3, 'Subject must be at least 3 characters.');
  const messageOk  = validateField('message', 'messageError', v => v.length >= 10, 'Message must be at least 10 characters.');

  if (!nameOk || !emailOk || !subjectOk || !messageOk) return;

  // Simulate sending
  const submitBtn = document.getElementById('submitBtn');
  const btnText = submitBtn.querySelector('.btn-text');
  const btnLoading = submitBtn.querySelector('.btn-loading');
  const formSuccess = document.getElementById('formSuccess');

  btnText.style.display = 'none';
  btnLoading.style.display = 'inline-flex';
  submitBtn.disabled = true;

  setTimeout(() => {
    btnText.style.display = 'inline-flex';
    btnLoading.style.display = 'none';
    submitBtn.disabled = false;
    formSuccess.style.display = 'flex';
    contactForm.reset();

    setTimeout(() => {
      formSuccess.style.display = 'none';
    }, 5000);
  }, 1800);
});

/* =============================================
   BACK TO TOP BUTTON
============================================= */
const backToTopBtn = document.getElementById('backToTop');

function handleBackToTop() {
  if (window.scrollY > 400) {
    backToTopBtn?.classList.add('visible');
  } else {
    backToTopBtn?.classList.remove('visible');
  }
}

backToTopBtn?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* =============================================
   FOOTER YEAR
============================================= */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* =============================================
   BUTTON RIPPLE EFFECT
============================================= */
document.querySelectorAll('.btn-ripple').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.cssText = `
      position: absolute;
      width: ${size}px; height: ${size}px;
      left: ${e.clientX - rect.left - size / 2}px;
      top: ${e.clientY - rect.top - size / 2}px;
      background: rgba(255,255,255,0.25);
      border-radius: 50%;
      transform: scale(0);
      animation: rippleAnim 0.5s ease-out forwards;
      pointer-events: none;
    `;
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 500);
  });
});

const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes rippleAnim {
    to { transform: scale(2.5); opacity: 0; }
  }
`;
document.head.appendChild(rippleStyle);

/* =============================================
   NAVBAR LINK HOVER UNDERLINE EFFECT
============================================= */
navLinks.forEach(link => {
  link.addEventListener('mouseenter', function() {
    this.style.transition = 'all 0.3s ease';
  });
});

/* =============================================
   INTERSECTION OBSERVER - SKILL BARS + COUNTERS
============================================= */
const observerOptions = { threshold: 0.3 };
const skillsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) animateSkillBars();
  });
}, observerOptions);

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) animateCounters();
  });
}, observerOptions);

document.querySelector('.skills-grid') && skillsObserver.observe(document.querySelector('.skills-grid'));
document.querySelector('.about-stats') && statsObserver.observe(document.querySelector('.about-stats'));

/* =============================================
   TIMELINE CARD HOVER TILT
============================================= */
document.querySelectorAll('.timeline-content').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateX(4px) perspective(500px) rotateX(${y * 4}deg) rotateY(${x * 4}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* =============================================
   PROJECT CARD TILT EFFECT
============================================= */
document.querySelectorAll('.project-card').forEach(card => {
  if (window.matchMedia('(pointer: fine)').matches) {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-8px) perspective(800px) rotateX(${y * -5}deg) rotateY(${x * 5}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  }
});

/* =============================================
   SERVICE CARD PARTICLE ON HOVER
============================================= */
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.boxShadow = '0 20px 60px rgba(37,99,235,0.2), inset 0 1px 0 rgba(255,255,255,0.1)';
  });
  card.addEventListener('mouseleave', function() {
    this.style.boxShadow = '';
  });
});

/* =============================================
   INIT: Run initial checks
============================================= */
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    revealOnScroll();
    animateSkillBars();
    animateCounters();
  }, 2200);
});

console.log('%c👨‍💻 Samuel Eshete | Portfolio v1.0', 'color: #2563EB; font-size: 14px; font-weight: bold;');
console.log('%cBuilt with HTML, CSS & Vanilla JavaScript', 'color: #06B6D4; font-size: 12px;');
