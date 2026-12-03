// ============================================
// LEARNTOCODE 2027 - JAVASCRIPT
// ============================================

// ============================================
// THEME TOGGLE (Dark/Light Mode)
// ============================================

const themeToggle = document.querySelector('.js-theme-toggle');
let isDarkMode = localStorage.getItem('darkMode') !== 'false'; // Default: dark mode

function applyTheme() {
    // 2027 theme: dark mode is default (body has no class)
    // Light mode adds 'light-mode' class
    document.body.classList.toggle('light-mode', !isDarkMode);
    themeToggle.textContent = isDarkMode ? '☀️' : '🌙';
    themeToggle.setAttribute('aria-label', isDarkMode ? 'Switch to light mode' : 'Switch to dark mode');
}

function handleThemeToggle() {
    isDarkMode = !isDarkMode;
    localStorage.setItem('darkMode', isDarkMode);
    applyTheme();
}

if (themeToggle) {
    themeToggle.addEventListener('click', handleThemeToggle);
}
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

if (hamburgerBtn) hamburgerBtn.addEventListener('click', openNav);
if (navCloseBtn) navCloseBtn.addEventListener('click', closeNav);
if (navBackdrop) navBackdrop.addEventListener('click', closeNav);

mobileLinks.forEach(link => {
    link.addEventListener('click', closeNav);
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeNav();
});

// ============================================
// SMOOTH SCROLLING (for older browsers)
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            const navHeight = document.querySelector('.navbar')?.offsetHeight || 70;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// ACTIVE NAV LINK HIGHLIGHTING ON SCROLL
// ============================================

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar__link');

function highlightNavLink() {
    let current = '';
    const scrollPosition = window.pageYOffset + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', highlightNavLink);
highlightNavLink();

// ============================================
// FADE-IN ANIMATION ON SCROLL
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply fade-in to cards and roadmap steps
document.querySelectorAll('.card, .career-card, .tool-card, .blog-card, .roadmap-step').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ============================================
// FEEDBACK FORM HANDLING
// ============================================

const feedbackForm = document.querySelector('#feedback form');

if (feedbackForm) {
    feedbackForm.addEventListener('submit', function(e) {
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        // Show loading state
        submitBtn.textContent = '⏳ Sending...';
        submitBtn.disabled = true;
        
        // FormSubmit.co handles the actual submission
        // We just show a loading state briefly
        setTimeout(() => {
            submitBtn.textContent = '✅ Sent!';
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 3000);
        }, 1000);
    });
}

// ============================================
// THUNDERSTORM LIGHTNING EFFECT (Random flashes)
// ============================================

function randomLightning() {
    if (!isDarkMode) return; // Only in dark mode
    
    const flash = document.createElement('div');
    flash.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 255, 65, 0.03);
        pointer-events: none;
        z-index: 9999;
        transition: opacity 0.15s ease;
    `;
    document.body.appendChild(flash);
    
    setTimeout(() => {
        flash.style.opacity = '0';
        setTimeout(() => flash.remove(), 200);
    }, 100);
}

// Random lightning every 8-15 seconds
setInterval(() => {
    if (Math.random() > 0.7) {
        randomLightning();
        // Double flash sometimes
        if (Math.random() > 0.5) {
            setTimeout(randomLightning, 200);
        }
    }
}, 10000);

// ============================================
// TYPEWRITER EFFECT ON HERO TITLE (Optional)
// ============================================

function typewriterEffect() {
    const heroTitle = document.querySelector('.hero__title');
    if (!heroTitle) return;
    
    // Only apply if user hasn't seen it before
    if (localStorage.getItem('heroAnimated') === 'true') return;
    localStorage.setItem('heroAnimated', 'true');
}

// Uncomment to enable typewriter
// typewriterEffect();

// ============================================
// SCROLL TO TOP BUTTON
// ============================================

const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '↑';
scrollTopBtn.setAttribute('aria-label', 'Scroll to top');
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: rgba(0, 255, 65, 0.1);
    border: 2px solid rgba(0, 255, 65, 0.3);
    color: #00ff41;
    font-size: 20px;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 999;
    backdrop-filter: blur(10px);
    font-weight: bold;
`;

document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
        scrollTopBtn.style.opacity = '1';
        scrollTopBtn.style.visibility = 'visible';
    } else {
        scrollTopBtn.style.opacity = '0';
        scrollTopBtn.style.visibility = 'hidden';
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

scrollTopBtn.addEventListener('mouseenter', () => {
    scrollTopBtn.style.background = 'rgba(0, 255, 65, 0.2)';
    scrollTopBtn.style.boxShadow = '0 0 30px rgba(0, 255, 65, 0.3)';
});

scrollTopBtn.addEventListener('mouseleave', () => {
    scrollTopBtn.style.background = 'rgba(0, 255, 65, 0.1)';
    scrollTopBtn.style.boxShadow = 'none';
});

// ============================================
// CONSOLE LOG (2027 Edition)
// ============================================

console.log('%c🚀 LearnToCode 2027', 'color: #00ff41; font-size: 20px; font-weight: bold; text-shadow: 0 0 20px #00ff41;');
console.log('%c⚡ Black Thunderstorm Theme Loaded', 'color: #7b2fbe; font-size: 14px;');
console.log('%c📌 Features: Roadmap 2027, Careers (AI/Cloud/Security), Resources, Projects, Feedback', 'color: #888; font-size: 12px;');
console.log('%c💡 Tip: Press F12 to explore the code!', 'color: #00ff41; font-size: 12px;');
