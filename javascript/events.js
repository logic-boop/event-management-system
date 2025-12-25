document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const header = document.querySelector('.header');

    // --- 1. MOBILE MENU LOGIC ---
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

    // --- 3. BASIC FILTER LOGIC (Simulated) ---
    const applyBtn = document.querySelector('.filter-grid .btn-primary');
    applyBtn.addEventListener('click', () => {
        const searchVal = document.querySelector('input[type="text"]').value;
        applyBtn.innerText = "Applying...";

        setTimeout(() => {
            console.log("Filtering for:", searchVal);
            applyBtn.innerText = "Apply";
        }, 600);
    });

    // --- 4. IMAGE FALLBACK ---
    // In case placeholders fail, ensures cards look consistent
    const images = document.querySelectorAll('.event-card img');
    images.forEach(img => {
        img.onerror = function () {
            this.src = "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=400&q=80";
        };
    });
});