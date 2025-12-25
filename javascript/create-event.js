document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const header = document.querySelector('.header');
    const eventForm = document.getElementById('eventForm');

    // --- 1. HAMBURGER ANIMATION & MENU ---
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // --- 2. HEADER SCROLL EFFECT ---
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- 3. FORM SUBMISSION LOGIC ---
    eventForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const submitBtn = eventForm.querySelector('.btn-primary');
        const originalText = submitBtn.innerText;

        // Visual Feedback
        submitBtn.innerText = "Publishing...";
        submitBtn.disabled = true;
        submitBtn.style.opacity = "0.7";

        // Simulate Production-Level Request
        setTimeout(() => {
            alert("Event Created Successfully!");
            eventForm.reset();
            submitBtn.innerText = originalText;
            submitBtn.disabled = false;
            submitBtn.style.opacity = "1";
        }, 2000);
    });
});