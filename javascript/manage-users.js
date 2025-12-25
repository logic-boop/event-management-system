document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('menuBtn');
    const sidebar = document.getElementById('sidebar');
    const searchInput = document.getElementById('searchInput');
    const filterRole = document.getElementById('filterRole');
    const userTable = document.getElementById('userTable');

    // 1. Mobile Menu Toggle
    menuBtn.addEventListener('click', () => {
        sidebar.classList.toggle('active');
    });

    // 2. Multi-Filter Logic (Search + Role)
    const handleFilters = () => {
        const query = searchInput.value.toLowerCase();
        const role = filterRole.value.toLowerCase();
        const rows = userTable.querySelectorAll('tr');

        rows.forEach(row => {
            const userName = row.querySelector('.user-info span').innerText.toLowerCase();
            const userRole = row.querySelector('td:nth-child(3)').innerText.toLowerCase();

            const matchesSearch = userName.includes(query);
            const matchesRole = role === 'all' || userRole === role;

            row.style.display = (matchesSearch && matchesRole) ? '' : 'none';
        });
    };

    searchInput.addEventListener('input', handleFilters);
    filterRole.addEventListener('change', handleFilters);

    // 3. Status Action Handler (Block/Unblock)
    userTable.addEventListener('click', (e) => {
        if (e.target.classList.contains('block') || e.target.classList.contains('unblock')) {
            const btn = e.target;
            const row = btn.closest('tr');
            const statusCell = row.querySelector('td:nth-child(4)');

            if (btn.classList.contains('block')) {
                statusCell.innerText = 'Blocked';
                statusCell.className = 'blocked';
                btn.innerText = 'Unblock';
                btn.className = 'unblock';
            } else {
                statusCell.innerText = 'Active';
                statusCell.className = 'active';
                btn.innerText = 'Block';
                btn.className = 'block';
            }
        }
    });
});