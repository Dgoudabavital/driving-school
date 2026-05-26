
// ---- Year ----
document.getElementById('year').textContent = new Date().getFullYear();

// ---- SPA Page Navigation ----
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + page);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    observeFadeIns();
  }
}

// ---- Navbar Active State ----
function setActiveNav(el) {
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  if (el) el.classList.add('active');
}

// ---- Sticky Navbar ----
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
});

// ---- Mobile Nav ----
function toggleMobileNav() {
  const nav = document.getElementById('mobileNav');
  const ham = document.getElementById('hamburger');
  nav.classList.toggle('open');
  ham.classList.toggle('open');
}
function closeMobileNav() {
  document.getElementById('mobileNav').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');
}

// ---- Hero Slider ----
let currentSlide = 0;
const totalSlides = 4;
let sliderTimer;

function goToSlide(n) {
  currentSlide = n;
  document.getElementById('sliderTrack').style.transform = `translateX(-${n * 100}%)`;
  document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === n));
  resetSliderTimer();
}
function changeSlide(dir) {
  currentSlide = (currentSlide + dir + totalSlides) % totalSlides;
  goToSlide(currentSlide);
}
function resetSliderTimer() {
  clearInterval(sliderTimer);
  sliderTimer = setInterval(() => changeSlide(1), 5000);
}
resetSliderTimer();

// ---- Show More Toggle ----
function toggleShowMore(btn) {
  const content = btn.nextElementSibling;
  const open = content.classList.toggle('open');
  btn.innerHTML = open
    ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="18 15 12 9 6 15"/></svg> Show Less`
    : `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg> Show More`;
}

// ---- Video Placeholder ----
function loadVideo() {
  // Replace this with actual video embed or YouTube iframe
  alert('[ADD INTRODUCTION VIDEO HERE] — Replace this function with your video embed URL');
}

// ---- Form Submissions ----
async function submitContactForm(event) {
  if (event) event.preventDefault();
  try {
    const name = document.getElementById('contactName')?.value;
    const phone = document.getElementById('contactPhone')?.value;
    const message = document.getElementById('contactMessage')?.value;

    await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'contact', name, phone, message })
    });
    document.getElementById('contactFormWrap').style.display = 'none';
    document.getElementById('contactSuccess').style.display = 'block';
  } catch (e) {
    console.error(e);
  }
}
async function submitJoinForm(event) {
  if (event) event.preventDefault();
  try {
    const name = document.getElementById('joinName')?.value;
    const age = document.getElementById('joinAge')?.value;
    const phone = document.getElementById('joinPhone')?.value;
    const email = document.getElementById('joinEmail')?.value;
    const course = document.getElementById('joinCourse')?.value;
    const timing = document.getElementById('joinTiming')?.value;

    await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'join', name, age, phone, email, course, timing })
    });
    document.getElementById('joinFormWrap').style.display = 'none';
    document.getElementById('joinSuccess').style.display = 'block';
  } catch (e) {
    console.error(e);
  }
}

// ---- Fade-in on Scroll ----
function observeFadeIns() {
  const els = document.querySelectorAll('.fade-in:not(.visible)');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(el => obs.observe(el));
}
observeFadeIns();
