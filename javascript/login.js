// REWRITTEN login.js
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // ... (Your validation code here) ...

        // 1. Set the login status
        localStorage.setItem('isLoggedIn', 'true');

        // 2. CHECK FOR SAVED DESTINATION
        const savedDestination = localStorage.getItem('redirectAfterLogin');

        if (savedDestination) {
            // Remove it from memory so it doesn't happen again
            localStorage.removeItem('redirectAfterLogin');
            // Go back to the event booking
            window.location.href = savedDestination;
        } else {
            // No event was pending, go to normal dashboard
            window.location.href = "user-dashboard.html";
        }
    });
});