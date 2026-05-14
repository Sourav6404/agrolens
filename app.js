// AgroLens Data Simulation (Based on Algolens.ipynb results)
const clusters = [
    {
        id: 0,
        name: "Arid Stress Zone",
        recommendation: "Critical: Moisture levels are below 40%. Increase irrigation immediately. Nitrogen deficiency detected (70ppm). Supplemental fertilization required.",
        stats: [32, 55, 120, 40] // Temp, Hum, Rain, Moist
    },
    {
        id: 1,
        name: "Lush Growth Zone",
        recommendation: "Optimal: High fertility (110ppm Nitrogen). Maintain standard irrigation. Monitor for pests due to high humidity levels (80%).",
        stats: [20, 80, 260, 75]
    },
    {
        id: 2,
        name: "Balanced Zone",
        recommendation: "Stable: Moderate conditions. Soil chemistry is balanced. No immediate intervention required. Continue periodic monitoring.",
        stats: [25, 70, 200, 60]
    }
];

const anomalies = [
    { date: "May 14, 09:45", type: "Soil pH Spike", location: "Sector 4B", value: "9.2 pH" },
    { date: "May 14, 08:30", type: "Sudden Moisture Drop", location: "Sector 1A", value: "8% Moisture" },
    { date: "May 13, 21:15", type: "Extreme Heat Anomaly", location: "Sector 2C", value: "48°C" }
];

// Initialize Soil Health Chart
function initChart() {
    const ctx = document.getElementById('soilChart').getContext('2d');
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Nitrogen', 'Phosphorus', 'Potassium', 'Moisture', 'pH', 'Humidity'],
            datasets: [{
                label: 'Field Average',
                data: [92, 43, 50, 58, 6.5, 68],
                backgroundColor: 'rgba(46, 204, 113, 0.2)',
                borderColor: 'rgba(46, 204, 113, 1)',
                borderWidth: 2,
                pointBackgroundColor: '#2ecc71'
            }]
        },
        options: {
            scales: {
                r: {
                    angleLines: { color: 'rgba(255,255,255,0.1)' },
                    grid: { color: 'rgba(255,255,255,0.1)' },
                    pointLabels: { color: '#888', font: { family: 'Outfit' } },
                    ticks: { display: false }
                }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });
}

// Show Cluster Details
function showDetails(id) {
    const cluster = clusters[id];
    const container = document.getElementById('rec-content');
    
    container.innerHTML = `
        <div class="rec-card" style="animation: fadeIn 0.5s ease-out">
            <h4 style="color: var(--primary); margin-bottom: 10px;">${cluster.name}</h4>
            <p>${cluster.recommendation}</p>
            <div class="mini-stats" style="display:flex; gap:15px; margin-top:20px;">
                <div class="mini-stat"><b>Temp</b><br>${cluster.stats[0]}°C</div>
                <div class="mini-stat"><b>Moist</b><br>${cluster.stats[3]}%</div>
                <div class="mini-stat"><b>Rain</b><br>${cluster.stats[2]}mm</div>
            </div>
        </div>
    `;

    // Visual feedback on click
    document.querySelectorAll('.cluster-item').forEach(el => el.style.background = 'rgba(255,255,255,0.05)');
    event.currentTarget.style.background = 'rgba(46, 204, 113, 0.1)';
    event.currentTarget.style.borderColor = 'rgba(46, 204, 113, 0.3)';
}

// Populate Anomalies
function populateAnomalies() {
    const container = document.getElementById('anomaly-container');
    anomalies.forEach(a => {
        container.innerHTML += `
            <div class="anomaly-item">
                <div>
                    <strong>${a.type}</strong> <span style="color: var(--text-muted); font-size: 0.8rem; margin-left:10px;">${a.date}</span>
                    <p style="font-size: 0.9rem; color: var(--text-muted)">Detected in ${a.location}</p>
                </div>
                <div class="anomaly-value" style="color: #e74c3c; font-weight: 600;">${a.value}</div>
            </div>
        `;
    });
}

// Init everything
window.onload = () => {
    initChart();
    populateAnomalies();
};
