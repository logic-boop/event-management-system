document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('menuBtn');
    const sidebar = document.getElementById('sidebar');
    const counters = document.querySelectorAll('.stat-card p');

    // 1. Sidebar Toggle
    menuBtn.addEventListener('click', () => {
        sidebar.classList.toggle('active');
    });

    // 2. Number Animation (Counter)
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-count');
        const count = () => {
            const current = +counter.innerText.replace(/,/g, '');
            const increment = target / 50;

            if (current < target) {
                counter.innerText = Math.ceil(current + increment).toLocaleString();
                setTimeout(count, 20);
            } else {
                counter.innerText = target.toLocaleString();
            }
        };
        count();
    });

    // 3. Simple Close Sidebar on Link Click (Mobile)
    document.querySelectorAll('.side-nav a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 992) {
                sidebar.classList.remove('active');
            }
        });
    });
});