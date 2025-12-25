document.addEventListener('DOMContentLoaded', () => {
    const authForm = document.querySelector('.auth-form');
    const authSection = document.querySelector('.auth-section');
    const confirmationSection = document.querySelector('.reset-confirmation');
    const resetEmail = document.getElementById('resetEmail');

    // --- FORM SUBMISSION LOGIC ---
    authForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const submitBtn = authForm.querySelector('button');
        const userEmail = resetEmail.value;

        // Visual Feedback (Loading State)
        submitBtn.innerText = "Sending Link...";
        submitBtn.disabled = true;
        submitBtn.style.opacity = "0.7";

        // Simulate Production Email API Call
        setTimeout(() => {
            // Hide Form, Show Confirmation
            authSection.style.display = 'none';
            confirmationSection.style.display = 'block';

            console.log(`Reset link sent to: ${userEmail}`);

            // Log entry for Auth Logic
            localStorage.setItem('resetRequested', 'true');
        }, 1800);
    });
});