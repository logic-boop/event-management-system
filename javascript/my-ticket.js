document.addEventListener('DOMContentLoaded', () => {
    const ticketsGrid = document.getElementById('ticketsGrid');
    const modal = document.getElementById('ticketModal');
    const closeModal = document.getElementById('closeModal');

    // 1. Mock Data: Tickets bought by the user
    const myTickets = [
        { id: "EVT-9921", name: "Afrobeat Tech Gala", date: "Dec 30, 2025", tier: "VIP" },
        { id: "EVT-4402", name: "Startup Workshop", date: "Jan 05, 2026", tier: "General" }
    ];

    // 2. Render Tickets
    function renderTickets() {
        ticketsGrid.innerHTML = myTickets.map(ticket => `
            <div class="ticket-stub" onclick="openTicket('${ticket.id}')">
                <div class="stub-top">
                    <small>EVENTIFY SECURE TICKET</small>
                </div>
                <div class="stub-body">
                    <h3>${ticket.name}</h3>
                    <p>📅 ${ticket.date}</p>
                    <div class="perforation"></div>
                    <span class="view-qr-text">TAP TO VIEW QR CODE</span>
                </div>
            </div>
        `).join('');
    }

    // 3. Modal Logic
    window.openTicket = (id) => {
        const ticket = myTickets.find(t => t.id === id);
        if (!ticket) return;

        document.getElementById('modalEventName').innerText = ticket.name;
        document.getElementById('modalEventDate').innerText = ticket.date;
        document.getElementById('modalTicketId').innerText = `#${ticket.id}`;
        document.getElementById('modalTicketTier').innerText = ticket.tier;

        modal.classList.remove('hidden');
    };

    closeModal.addEventListener('click', () => {
        modal.classList.add('hidden');
    });

    // Close modal on background click
    window.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.add('hidden');
    });

    renderTickets();
});