import AOS from 'aos';

// Initialize AOS (Animate on Scroll)
AOS.init({
  duration: 1000,
  once: true,
  easing: 'ease-out-cubic'
});

// Initialize Lucide Icons
// @ts-ignore
lucide.createIcons();

// Loading Screen Logic
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('loader-hidden');
      // Re-trigger AOS after loading
      AOS.refresh();
    }, 1500);
  }
});

// Navbar Scroll Logic
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (navbar) {
    if (window.scrollY > 50) {
      navbar.classList.add('bg-black/80', 'backdrop-blur-xl', 'py-4', 'border-b', 'border-white/10');
      navbar.classList.remove('py-6');
    } else {
      navbar.classList.remove('bg-black/80', 'backdrop-blur-xl', 'py-4', 'border-b', 'border-white/10');
      navbar.classList.add('py-6');
    }
  }
});

// Parallax Effect for Hero
const heroContent = document.querySelector('#hero div[data-aos]');
window.addEventListener('scroll', () => {
  if (heroContent instanceof HTMLElement) {
    const scrollPos = window.scrollY;
    heroContent.style.transform = `translateY(${scrollPos * 0.4}px)`;
    heroContent.style.opacity = `${1 - scrollPos / 700}`;
  }
});

// Simple Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
mobileMenuBtn?.addEventListener('click', () => {
  alert('Mobile menu feature coming soon - currently under development for REYCINEMA 2026 Release.');
});

// Portfolio Filter Logic (Simplified for Demo)
const filterButtons = document.querySelectorAll('#portfolio button');
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Reset buttons
    filterButtons.forEach(b => b.classList.remove('border-b-2', 'border-brand-gold'));
    filterButtons.forEach(b => b.classList.add('text-white/50'));
    
    // Set active
    btn.classList.add('border-b-2', 'border-brand-gold');
    btn.classList.remove('text-white/50');
    
    // Add visual feedback
    const portfolioGrid = document.querySelector('#portfolio .grid');
    if (portfolioGrid) {
      portfolioGrid.classList.add('opacity-50');
      setTimeout(() => portfolioGrid.classList.remove('opacity-50'), 300);
    }
  });
});

console.log("REYCINEMA Cinematic Experience Loaded.");
