document.addEventListener('DOMContentLoaded', () => {
  const downloadBtn = document.getElementById('downloadBtn');

  // 1. Simulate Dynamic Ticket ID if not present
  const ticketEl = document.getElementById('ticketId');
  if (ticketEl.innerText === "EVT-9281-XY") {
    const randomID = "EVT-" + Math.floor(1000 + Math.random() * 9000) + "-TX";
    ticketEl.innerText = randomID;
  }

  // 2. Download Animation Feedback
  downloadBtn.addEventListener('click', () => {
    downloadBtn.innerText = "Generating PDF...";
    downloadBtn.style.opacity = "0.7";
    downloadBtn.disabled = true;

    setTimeout(() => {
      downloadBtn.innerText = "Downloaded!";
      downloadBtn.style.background = "#22c55e";
      downloadBtn.style.opacity = "1";

      // Revert after 3 seconds
      setTimeout(() => {
        downloadBtn.innerText = "Download Ticket";
        downloadBtn.style.background = "#bb3e7d";
        downloadBtn.disabled = false;
      }, 3000);
    }, 1500);
  });

  // 3. Simple Entrance Sound/Vibration simulation
  if ('vibrate' in navigator) {
    navigator.vibrate([100, 50, 100]);
  }
});