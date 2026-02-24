// Theme toggle
const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;

themeToggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-theme');

    // Change button icon
    if (body.classList.contains('dark-theme')) {
        themeToggleBtn.textContent = '☀️'; // Sun icon for dark theme
    } else {
        themeToggleBtn.textContent = '🌙'; // Moon icon for light theme
    }
});

// Reveal elements on scroll
const revealElements = document.querySelectorAll('.reveal');

function revealOnScroll() {
    const windowHeight = window.innerHeight;
    const revealPoint = 150; // Adjust when elements appear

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

// Run on load to reveal elements in view
revealOnScroll();