  
  
  // Base tsParticles config for a smooth, lightweight background
  document.addEventListener("DOMContentLoaded", () => {
  const isMobile = window.matchMedia("(max-width: 768px)").matches;
  const particleCount = isMobile ? 45 : 85;
  tsParticles.load("tsparticles", {
  background: { color: { value: "transparent" } }, // keep hero gradient visible
  fpsLimit: 60,
  detectRetina: true,
  interactivity: {
  events: {
  onHover: { enable: true, mode: "repulse" },
  onClick: { enable: true, mode: "push" },
  resize: true
   },
  modes: {
  repulse: { distance: 100, duration: 0.4 },
  push: { quantity: 4 }
   }
   },
  particles: {
  number: { value: particleCount, density: { enable: true, area: 800 } },
  color: { value: "#e5e7eb" },
  links: {
  enable: true,
  color: "#94a3b8",
  distance: 140,
  opacity: 0.35,
  width: 1
   },
  collisions: { enable: false },
  move: {
  enable: true,
  speed: 1.2,
  direction: "none",
  random: false,
  straight: false,
  outModes: { default: "out" }
   },
  opacity: { value: 0.45 },
  shape: { type: "circle" },
  size: { value: { min: 1, max: 3 } }
   }
   });
   });
  
  // navbar toggle
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  });
  document.querySelectorAll('#nav-menu a').forEach(n => n.addEventListener('click', () => {
  navMenu.classList.remove('active');
  }));
  
  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
  e.preventDefault();
  const target = document.querySelector(this.getAttribute('href'));
  if (target) {
  target.scrollIntoView({
  behavior: 'smooth',
  block: 'start'
  });
  }
  });
  });
  
  // Active nav link highlighting
  window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const scrollPos = window.scrollY + 100;
  
  sections.forEach(section => {
  const sectionTop = section.offsetTop;
  const sectionHeight = section.offsetHeight;
  const sectionId = section.getAttribute('id');
  
  if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
  navLinks.forEach(link => link.classList.remove('active'));
  const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
  if (activeLink) {
  activeLink.classList.add('active');
  }
  }
  });
  });
  
  // Add hover effects to social links in contact section
  document.querySelectorAll('a[style*="border-radius: 50%"]').forEach(link => {
  link.addEventListener('mouseenter', function() {
  this.style.transform = 'translateY(-3px) scale(1.1)';
  this.style.boxShadow = '0 8px 20px rgba(57, 211, 83, 0.3)';
  });
  link.addEventListener('mouseleave', function() {
  this.style.transform = 'translateY(0) scale(1)';
  this.style.boxShadow = 'none';
  });
  });
  
  