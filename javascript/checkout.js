// Inside your checkout.js
document.getElementById('checkoutForm').addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = document.getElementById('confirmBtn');

    // 1. Visual Feedback: Loading
    btn.innerText = "Processing Ticket...";
    btn.disabled = true;
    btn.style.opacity = "0.7";

    // 2. Simulate "Saving" the ticket to the database
    setTimeout(() => {
        // Change button to success state
        btn.style.background = "#10b981"; // Success Green
        btn.innerText = "Ticket Secured! Redirecting...";

        // 3. Redirect to My Tickets page after a short delay
        setTimeout(() => {
            // Add this right before the window.location line
            document.body.classList.add('fade-out');
            window.location.href = "frontend/my-tickets.html";
        }, 1200); // 1.2 seconds delay so they see the success message

    }, 1500); // Simulated network delay
});