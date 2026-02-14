function saveData() {
    localStorage.setItem("collected", collected);
    localStorage.setItem("missed", missed);
    localStorage.setItem("waste", wasteCollected);
}

function loadSavedData() {
    collected = parseInt(localStorage.getItem("collected")) || 0;
    missed = parseInt(localStorage.getItem("missed")) || 0;
    wasteCollected = parseInt(localStorage.getItem("waste")) || 0;
}
new Chart(document.getElementById("reportChart"), {
    type: 'bar',
    data: {
        labels: ["Collected", "Missed"],
        datasets: [{
            data: [collected, missed]
        }]
    }
});
