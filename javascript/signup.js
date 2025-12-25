document.addEventListener('DOMContentLoaded', () => {
    const signupForm = document.getElementById('signupForm');
    const passwordInput = document.getElementById('password');
    const toggleBtn = document.getElementById('togglePassword');
    const errorBox = document.getElementById('errorMsg');
    const submitBtn = document.getElementById('submitBtn');

    // 1. Password Visibility Toggle
    toggleBtn.addEventListener('click', () => {
        const isPassword = passwordInput.type === 'password';
        passwordInput.type = isPassword ? 'text' : 'password';
        toggleBtn.textContent = isPassword ? 'Hide' : 'Show';
    });

    // 2. Form Submission Handling
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Form Data
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = passwordInput.value;

        // Reset UI
        errorBox.textContent = "";

        // Validation Logic
        if (!name || !email || !password) {
            errorBox.textContent = "All fields are required.";
            return;
        }

        if (password.length < 8) {
            errorBox.textContent = "Password must be at least 8 characters.";
            return;
        }

        // Loading State
        submitBtn.disabled = true;
        submitBtn.textContent = "Processing...";

        // Simulate API call
        setTimeout(() => {
            if (email === "taken@example.com") {
                errorBox.textContent = "This email is already registered.";
                submitBtn.disabled = false;
                submitBtn.textContent = "Sign Up";
            } else {
                // Success Simulation
                localStorage.setItem('temp_user', name);
                alert(`Welcome, ${name}! Your account has been created.`);
                window.location.href = "login.html";
            }
        }, 1500);
    });
});