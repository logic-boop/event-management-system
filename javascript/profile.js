// Avatar preview
const avatarInput = document.getElementById("avatarInput");
const avatarPreview = document.getElementById("avatarPreview");

avatarInput.addEventListener("change", () => {
    const file = avatarInput.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = () => avatarPreview.src = reader.result;
        reader.readAsDataURL(file);
    }
});

// Profile form
const profileForm = document.getElementById("profileForm");
const profileFeedback = document.getElementById("profileFeedback");

profileForm.addEventListener("submit", (e) => {
    e.preventDefault();

    profileFeedback.style.display = "block";
    profileFeedback.className = "feedback";
    profileFeedback.textContent = "Saving changes...";

    setTimeout(() => {
        profileFeedback.className = "feedback success";
        profileFeedback.textContent = "Profile updated successfully.";
    }, 1200);
});

// Password form
const passwordForm = document.getElementById("passwordForm");
const passwordFeedback = document.getElementById("passwordFeedback");

passwordForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const newPass = document.getElementById("newPassword").value;
    const confirmPass = document.getElementById("confirmPassword").value;

    if (newPass !== confirmPass) {
        showPasswordError("Passwords do not match.");
        return;
    }

    passwordFeedback.style.display = "block";
    passwordFeedback.className = "feedback";
    passwordFeedback.textContent = "Updating password...";

    setTimeout(() => {
        passwordFeedback.className = "feedback success";
        passwordFeedback.textContent = "Password updated successfully.";
        passwordForm.reset();
    }, 1300);
});

function showPasswordError(message) {
    passwordFeedback.style.display = "block";
    passwordFeedback.className = "feedback error";
    passwordFeedback.textContent = message;
}
