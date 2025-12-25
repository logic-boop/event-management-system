document.addEventListener('DOMContentLoaded', () => {

    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const header = document.querySelector('.header');

    // --- 1. HAMBURGER TO X-MARK ANIMATION ---
    menuToggle.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('active');

        // Transition ☰ to ✕
        if (isOpen) {
            menuToggle.innerHTML = '&times;';
            menuToggle.style.transform = 'rotate(90deg)';
        } else {
            menuToggle.innerHTML = '&#9776;';
            menuToggle.style.transform = 'rotate(0deg)';
        }
    });

    // --- 2. FADE & OPACITY CHANGE ON SCROLL ---
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- 3. STATS COUNTER ANIMATION ---
    const stats = document.querySelectorAll('.stat-card h3');

    const startCounters = () => {
        stats.forEach(stat => {
            const target = +stat.getAttribute('data-count');
            let count = 0;
            const speed = 2000 / target; // Relative speed

            const updateCount = () => {
                if (count < target) {
                    count++;
                    stat.innerText = count + (stat.getAttribute('data-count') === '98' ? '%' : '');
                    setTimeout(updateCount, speed);
                } else {
                    stat.innerText = target + (stat.getAttribute('data-count') === '98' ? '%' : '');
                }
            };
            updateCount();
        });
    };

    // Trigger counters when visible (Intersection Observer)
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            startCounters();
            observer.disconnect(); // Only animate once
        }
    }, { threshold: 0.5 });

    observer.observe(document.querySelector('.stats'));
});