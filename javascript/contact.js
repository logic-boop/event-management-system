document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.querySelector('.nav');
    const header = document.querySelector('.header');
    const contactForm = document.getElementById('contactForm');
    const statusMsg = document.getElementById('formStatus');

    // --- 1. HAMBURGER TO X-MARK ANIMATION ---
    menuToggle.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('active');

        if (isOpen) {
            menuToggle.innerHTML = '&times;';
            menuToggle.style.transform = 'rotate(90deg)';
        } else {
            menuToggle.innerHTML = '&#9776;';
            menuToggle.style.transform = 'rotate(0deg)';
        }
    });

    // --- 2. FADE / OPACITY CHANGE ON SCROLL ---
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- 3. FORM SUBMISSION LOGIC ---
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const btn = contactForm.querySelector('.submit-btn');
        btn.innerText = "Sending...";
        btn.style.opacity = "0.7";
        btn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            statusMsg.innerText = "Message sent successfully! We will get back to you soon.";
            statusMsg.style.color = "#22c55e";
            statusMsg.style.marginTop = "15px";

            contactForm.reset();
            btn.innerText = "Send Message";
            btn.style.opacity = "1";
            btn.disabled = false;
        }, 2000);
    });
});