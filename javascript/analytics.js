document.addEventListener('DOMContentLoaded', () => {

    // --- UI ELEMENTS ---
    const menuBtn = document.getElementById('menuBtn');
    const sidebar = document.getElementById('sidebar');
    const topbar = document.querySelector('.topbar');

    // --- 1. HAMBURGER MENU & SIDEBAR LOGIC ---
    menuBtn.addEventListener('click', () => {
        const isActive = sidebar.classList.toggle('active');

        // Hamburger to X animation
        if (isActive) {
            menuBtn.innerHTML = '&times;'; // X character
            menuBtn.style.transform = 'rotate(90deg)';
        } else {
            menuBtn.innerHTML = '&#9776;'; // Hamburger character
            menuBtn.style.transform = 'rotate(0deg)';
        }
    });

    // --- 2. SCROLL EFFECTS (Opacity & Color) ---
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            topbar.classList.add('scrolled');
        } else {
            topbar.classList.remove('scrolled');
        }
    });

    // --- 3. METRIC COUNTER ANIMATION ---
    const animateCounters = () => {
        const counters = document.querySelectorAll('.metric-card p');
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-count');
            let current = 0;
            const increment = target / 50; // Speed adjustment

            const update = () => {
                if (current < target) {
                    current += increment;
                    let displayVal = Math.ceil(current);

                    // Format for Currency or standard number
                    counter.innerText = counter.getAttribute('data-count').startsWith('25')
                        ? `₦${displayVal.toLocaleString()}`
                        : displayVal.toLocaleString();

                    setTimeout(update, 20);
                } else {
                    counter.innerText = counter.getAttribute('data-count').startsWith('25')
                        ? `₦${target.toLocaleString()}`
                        : target.toLocaleString();
                }
            };
            update();
        });
    };
    animateCounters();

    // --- 4. CHART.JS CONFIGURATIONS ---
    const brandColor = '#bb3e7d';
    const darkColor = '#2c1c1c';

    // Revenue Chart
    const revenueCtx = document.getElementById('revenueChart').getContext('2d');
    new Chart(revenueCtx, {
        type: 'line',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            datasets: [{
                label: 'Revenue',
                data: [120000, 190000, 150000, 250000],
                borderColor: brandColor,
                backgroundColor: 'rgba(187, 62, 125, 0.1)',
                fill: true,
                tension: 0.4,
                borderWidth: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true } }
        }
    });

    // Distribution Chart
    const statusCtx = document.getElementById('statusChart').getContext('2d');
    new Chart(statusCtx, {
        type: 'doughnut',
        data: {
            labels: ['Active', 'Pending', 'Closed'],
            datasets: [{
                data: [65, 20, 15],
                backgroundColor: [brandColor, darkColor, '#6b7280'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } },
            cutout: '75%'
        }
    });
});