const resetForm = document.getElementById("resetForm");
const emailInput = document.getElementById("email");
const feedback = document.getElementById("feedback");

resetForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = emailInput.value.trim();

    if (!validateEmail(email)) {
        showError("Please enter a valid email address.");
        return;
    }

    // Simulated request delay
    feedback.style.display = "block";
    feedback.className = "feedback";
    feedback.textContent = "Sending reset link...";

    setTimeout(() => {
        showSuccess(
            "If this email exists in our system, a password reset link has been sent."
        );
        resetForm.reset();
    }, 1500);
});

function validateEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}

function showSuccess(message) {
    feedback.style.display = "block";
    feedback.className = "feedback success";
    feedback.textContent = message;
}

function showError(message) {
    feedback.style.display = "block";
    feedback.className = "feedback error";
    feedback.textContent = message;
}
