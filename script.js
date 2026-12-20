// --- 1. Mobile Navigation Toggle ---
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');
const body = document.querySelector('body');

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileToggle.classList.toggle('active');
        body.classList.toggle('no-scroll');
    });
}

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileToggle.classList.remove('active');
        body.classList.remove('no-scroll');
    });
});

// --- 2. Navbar & Scroll Progress ---
const progressBar = document.querySelector('.scroll-progress');
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    // Navbar State
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Progress Bar
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    if (progressBar) progressBar.style.width = scrolled + "%";
});

// --- 3. Simple Scroll Reveal ---
const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.hero-content, .feature-card, .visionary-card, .pricing-card, .cta-content, .section-header, .process-step, .footer-col').forEach((el, index) => {
    if (!el.classList.contains('no-reveal')) {
        el.classList.add('fade-in-up');
        observer.observe(el);
    }
});
