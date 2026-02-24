// ===== THEME TOGGLE =====
const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;

themeToggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-theme');

    // Update button icon
    if (body.classList.contains('dark-theme')) {
        themeToggleBtn.textContent = '☀️'; // Sun icon for dark mode
    } else {
        themeToggleBtn.textContent = '🌙'; // Moon icon for light mode
    }
});

// ===== REVEAL ANIMATION FOR PROJECT CARDS =====
const projectCards = document.querySelectorAll('.project-card');

function revealProjectsOnScroll() {
    const windowHeight = window.innerHeight;
    const revealPoint = 150;

    projectCards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;

        if (cardTop < windowHeight - revealPoint) {
            card.classList.add('active');
        } else {
            card.classList.remove('active');
        }
    });
}

window.addEventListener('scroll', revealProjectsOnScroll);

// Initial check on page load
revealProjectsOnScroll();

// ===== OPTIONAL: HOVER EFFECT FOR PROJECT CARDS =====
projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'scale(1.05)';
        card.style.transition = 'transform 0.3s ease';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'scale(1)';
    });
});