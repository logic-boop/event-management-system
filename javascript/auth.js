// REWRITTEN auth.js
(function () {
    const path = window.location.pathname;
    const isLoggedIn = localStorage.getItem('isLoggedIn');

    // Define pages that DON'T need protection
    const publicPages = ['login.html', 'signup.html', 'index.html', 'event-details.html'];
    const isPublicPage = publicPages.some(page => path.includes(page));

    if (!isLoggedIn && !isPublicPage) {
        // User is trying to access a private page (like checkout or dashboard)
        // Store where they were trying to go
        localStorage.setItem('redirectAfterLogin', window.location.href);
        window.location.href = "login.html";
    }
})();