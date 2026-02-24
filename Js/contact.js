// ====== THEME TOGGLE ======
const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;

themeToggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-theme');

    // Update button icon
    if (body.classList.contains('dark-theme')) {
        themeToggleBtn.textContent = '☀️'; // Sun icon
    } else {
        themeToggleBtn.textContent = '🌙'; // Moon icon
    }
});

// ====== REVEAL ON SCROLL ======
const revealElements = document.querySelectorAll('.reveal');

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

// Initial check
revealOnScroll();

// ====== CONTACT FORM HANDLING ======
const contactForm = document.getElementById('contactForm');
const feedback = document.getElementById('form-feedback');

contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    // Simple validation
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const location = document.getElementById('location').value.trim();

    if (!name || !email || !message || !location) {
        feedback.textContent = "Please fill in all fields.";
        feedback.style.color = "red";
        return;
    }

    // Simulate form submission
    feedback.textContent = "Sending message...";
    feedback.style.color = "blue";

    setTimeout(() => {
        feedback.textContent = `Thank you, ${name}! Your message has been sent.`;
        feedback.style.color = "green";

        // Reset form
        contactForm.reset();
    }, 1500);
});