document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('menuBtn');
    const sidebar = document.getElementById('sidebar');
    const searchInput = document.getElementById('searchOrganizer');
    const statusFilter = document.getElementById('statusFilter');

    // 1. Mobile Menu Toggle
    menuBtn.addEventListener('click', () => {
        sidebar.classList.toggle('active');
    });

    // 2. Animated Counter Logic
    const counters = document.querySelectorAll('.card p');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-count');
        const count = () => {
            const current = +counter.innerText;
            const inc = target / 40;
            if (current < target) {
                counter.innerText = Math.ceil(current + inc);
                setTimeout(count, 30);
            } else {
                counter.innerText = target;
            }
        };
        count();
    });

    // 3. Search and Filter Logic
    const filterTable = () => {
        const searchTerm = searchInput.value.toLowerCase();
        const filterStatus = statusFilter.value.toLowerCase();
        const rows = document.querySelectorAll('#organizerTable tr');

        rows.forEach(row => {
            const organizerName = row.querySelector('.user span').innerText.toLowerCase();
            const status = row.querySelector('td:nth-child(4)').innerText.toLowerCase();

            const matchesSearch = organizerName.includes(searchTerm);
            const matchesStatus = filterStatus === 'all' || status === filterStatus;

            row.style.display = (matchesSearch && matchesStatus) ? '' : 'none';
        });
    };

    searchInput.addEventListener('input', filterTable);
    statusFilter.addEventListener('change', filterTable);

    // 4. Action Button Event Delegation
    document.getElementById('organizerTable').addEventListener('click', (e) => {
        const target = e.target;
        const row = target.closest('tr');
        const statusCell = row.querySelector('td:nth-child(4)');

        if (target.classList.contains('approve')) {
            statusCell.innerText = 'Verified';
            statusCell.className = 'verified';
            target.remove(); // Remove approve button after verification
        } else if (target.classList.contains('suspend')) {
            statusCell.innerText = 'Suspended';
            statusCell.className = 'suspended';
        }
    });
});