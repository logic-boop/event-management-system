document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('ticketId');
    const checkBtn = document.getElementById('checkBtn');
    const resetBtn = document.getElementById('resetBtn');
    const scannerView = document.getElementById('scannerView');
    const resultView = document.getElementById('resultView');
    const historyList = document.getElementById('historyList');

    const audioOk = document.getElementById('sndOk');
    const audioErr = document.getElementById('sndError');

    const db = {
        "VIP-123": { name: "John Doe", tier: "VIP" },
        "GA-456": { name: "Jane Smith", tier: "General" }
    };

    function updateHistory(name, status) {
        if (historyList.querySelector('.empty-msg')) historyList.innerHTML = '';

        const li = document.createElement('li');
        li.className = `history-item ${status === 'fail' ? 'fail' : ''}`;
        li.innerHTML = `
            <div><strong>${name}</strong></div>
            <span>${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        `;

        historyList.prepend(li);
        if (historyList.children.length > 5) historyList.lastElementChild.remove();
    }

    function process(code) {
        const ticket = db[code.toUpperCase()];
        scannerView.classList.add('hidden-view');
        resultView.classList.remove('hidden-view');

        if (ticket) {
            audioOk.play();
            resultView.style.borderColor = "var(--green)";
            document.getElementById('resultMsg').innerText = "Access Granted";
            document.getElementById('resName').innerText = ticket.name;
            document.getElementById('resTier').innerText = ticket.tier;
            updateHistory(ticket.name, 'success');
        } else {
            audioErr.play();
            resultView.style.borderColor = "var(--red)";
            document.getElementById('resultMsg').innerText = "Invalid Ticket";
            document.getElementById('resName').innerText = "Unknown";
            document.getElementById('resTier').innerText = "N/A";
            updateHistory(code, 'fail');
        }
    }

    checkBtn.addEventListener('click', () => {
        if (input.value.trim()) process(input.value.trim());
    });

    resetBtn.addEventListener('click', () => {
        resultView.classList.add('hidden-view');
        scannerView.classList.remove('hidden-view');
        input.value = '';
        input.focus();
    });
});