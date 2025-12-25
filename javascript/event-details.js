document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const header = document.querySelector('.header');

    // --- 1. HAMBURGER LOGIC ---
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // --- 2. SCROLL OPACITY & COLOR ---
    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- 3. DYNAMIC BUTTON FEEDBACK ---
    const registerBtn = document.querySelector('.btn-primary');
    registerBtn.addEventListener('click', () => {
        registerBtn.innerHTML = "Redirecting to Checkout...";
        registerBtn.style.opacity = "0.8";

        // Simulate navigation
        setTimeout(() => {
            window.location.href = "checkout.html";
        }, 800);
    });

    // --- 4. CALENDAR ADDER (UX Improvement) ---
    const calendarBtn = document.querySelector('.btn-secondary');
    calendarBtn.addEventListener('click', () => {
        alert("Adding to Google/Outlook Calendar...");
    });
});


// update the register now in the event details
// Inside your Event Details JS
registerBtn.addEventListener('click', () => {
    const eventId = "123"; // The current event ID

    // Check if logged in
    if (!localStorage.getItem('isLoggedIn')) {
        // Save the event they wanted to go to
        localStorage.setItem('redirectAfterLogin', `checkout.html?event=${eventId}`);
        window.location.href = "login.html";
    } else {
        window.location.href = `checkout.html?event=${eventId}`;
    }
});