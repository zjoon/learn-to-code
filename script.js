// ============================================
// DARK MODE TOGGLE
// ============================================

const themeToggle = document.querySelector('.js-theme-toggle');
let isDarkMode = localStorage.getItem('darkMode') === 'true';

function applyTheme() {
    document.body.classList.toggle('dark-mode', isDarkMode);
    themeToggle.textContent = isDarkMode ? '☀️' : '🌙';
}

function handleThemeToggle() {
    isDarkMode = !isDarkMode;
    localStorage.setItem('darkMode', isDarkMode);
    applyTheme();
}

themeToggle.addEventListener('click', handleThemeToggle);
applyTheme();

// ============================================
// MOBILE NAVIGATION
// ============================================

const hamburgerBtn = document.querySelector('.js-hamburger-btn');
const mobileNav = document.querySelector('.js-mobile-nav');
const navCloseBtn = document.querySelector('.js-nav-close');
const navBackdrop = document.querySelector('.js-nav-backdrop');
const mobileLinks = document.querySelectorAll('.js-mobile-link');

function openNav() {
    mobileNav.classList.add('is-open');
    hamburgerBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
}

function closeNav() {
    mobileNav.classList.remove('is-open');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
}

hamburgerBtn.addEventListener('click', openNav);
navCloseBtn.addEventListener('click', closeNav);
navBackdrop.addEventListener('click', closeNav);

mobileLinks.forEach(link => {
    link.addEventListener('click', closeNav);
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeNav();
});

// ============================================
// CONSOLE LOG
// ============================================

console.log('🚀 LearnToCode — Complete Beginner Resource Hub loaded!');
console.log('📌 Features: Roadmap, Resources, Hindi/English, Projects, Tools, Career, Blog');
