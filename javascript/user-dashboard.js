document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize User Data
    const userName = localStorage.getItem('user_name') || 'Attendee';
    document.getElementById('display-name').textContent = userName;

    // 2. Mock Booking Data
    const recentBookings = [
        { name: "Tech Summit 2025", date: "Jan 15, 2025", count: 2, status: "Confirmed" },
        { name: "Afrobeat Night", date: "Feb 02, 2025", count: 1, status: "Confirmed" },
        { name: "Start-up Mixer", date: "Dec 28, 2024", count: 3, status: "Confirmed" }
    ];

    // 3. Update Stats (Simulated)
    document.getElementById('ticketsCount').textContent = "6";
    document.getElementById('upcomingCount').textContent = "2";
    document.getElementById('savedCount').textContent = "4";

    // 4. Populate Table
    const tableBody = document.getElementById('eventsTable');
    tableBody.innerHTML = recentBookings.map(event => `
        <tr>
            <td><strong>${event.name}</strong></td>
            <td>${event.date}</td>
            <td>${event.count} Ticket(s)</td>
            <td><span class="status-badge confirmed">${event.status}</span></td>
        </tr>
    `).join('');

    // 5. Logout Logic
    document.getElementById('logoutBtn').addEventListener('click', (e) => {
        e.preventDefault();
        if (confirm("Are you sure you want to logout?")) {
            localStorage.clear();
            window.location.href = "login.html";
        }
    });
});