// Sidebar toggle
const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", () => {
    sidebar.classList.toggle("show");
});

// Animated counters
document.querySelectorAll(".card p").forEach(counter => {
    const target = +counter.dataset.count;
    let current = 0;
    const step = Math.ceil(target / 70);

    const update = () => {
        current += step;
        if (current < target) {
            counter.textContent = current;
            requestAnimationFrame(update);
        } else {
            counter.textContent = target;
        }
    };
    update();
});

// Search & filter
const searchInput = document.getElementById("searchEvent");
const statusFilter = document.getElementById("statusFilter");
const rows = document.querySelectorAll("#eventTable tr");

function filterEvents() {
    const searchValue = searchInput.value.toLowerCase();
    const statusValue = statusFilter.value;

    rows.forEach(row => {
        const rowText = row.innerText.toLowerCase();
        const rowStatus = row.children[4].innerText.toLowerCase();

        const matchesSearch = rowText.includes(searchValue);
        const matchesStatus = statusValue === "all" || rowStatus === statusValue;

        row.style.display = matchesSearch && matchesStatus ? "" : "none";
    });
}

searchInput.addEventListener("input", filterEvents);
statusFilter.addEventListener("change", filterEvents);
