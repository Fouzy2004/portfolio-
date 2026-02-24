// ===== THEME TOGGLE =====
const themeToggleBtns = document.querySelectorAll('#theme-toggle');
const body = document.body;

themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        body.classList.toggle('dark-theme');

        // Update button icon
        if (body.classList.contains('dark-theme')) {
            btn.textContent = '☀️'; // Sun icon for dark mode
        } else {
            btn.textContent = '🌙'; // Moon icon for light mode
        }
    });
});

// ===== HAMBURGER MENU TOGGLE =====
const menuBtn = document.getElementById('menu-btn');
const navMenu = document.getElementById('nav-menu');

menuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuBtn.classList.toggle('open'); // Optional: animate hamburger bars
});

// ===== REVEAL ON SCROLL =====
const revealElements = document.querySelectorAll('.hero, .cv-section, .experience-ribbon');

function revealOnScroll() {
    const windowHeight = window.innerHeight;
    const revealPoint = 150;

    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - revealPoint) {
            element.classList.add('active');
        } else {
            element.classList.remove('active');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);

// Initial check on load
revealOnScroll();

// ===== FLOATING ICONS ANIMATION =====
const floatingIcons = document.querySelectorAll('.floating-icon');

function animateFloatingIcons() {
    floatingIcons.forEach((icon, index) => {
        const offset = Math.sin(Date.now() / 1000 + index) * 10; // oscillate vertically
        icon.style.transform = `translateY(${offset}px)`;
    });

    requestAnimationFrame(animateFloatingIcons);
}

// Start animation
animateFloatingIcons();