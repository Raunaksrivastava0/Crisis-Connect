// AI Disaster Prediction Logic (Simulated ML Engine)

class MLEngine {
    constructor() {
        this.init();
    }

    init() {
        this.updatePredictions();
        setInterval(() => this.updatePredictions(), 10000); // Update every 10 seconds for dynamic feel
    }

    updatePredictions() {
        // In a real scenario, this would use TensorFlow.js to predict based on real-time sensor/weather data
        const floodProb = Math.floor(Math.random() * (90 - 60) + 60); // 60-90%
        const rainSev = Math.floor(Math.random() * (60 - 20) + 20); // 20-60%
        const landslideRisk = Math.floor(Math.random() * (30 - 5) + 5); // 5-30%

        this.updateUI("pred-flood", floodProb);
        this.updateUI("pred-rain", rainSev);
        this.updateUI("pred-landslide", landslideRisk);

        this.updateAnalysis(floodProb, rainSev, landslideRisk);
    }

    updateUI(id, value) {
        const bar = document.getElementById(id);
        if (bar) {
            bar.style.width = `${value}%`;
            const label = bar.parentElement.nextElementSibling;
            if (label) {
                const status = value > 70 ? "Critical" : value > 40 ? "Moderate" : "Low";
                label.innerText = `${status} (${value}%)`;
                label.className = `mt-1 d-block fw-bold text-${value > 70 ? 'danger' : value > 40 ? 'warning' : 'success'}`;
                bar.className = `progress-bar bg-${value > 70 ? 'danger' : value > 40 ? 'warning' : 'success'}`;
            }
        }
    }

    updateAnalysis(flood, rain, landslide) {
        const text = document.getElementById("ml-analysis-text");
        if (!text) return;

        let report = "";
        if (flood > 80) report += "🌊 CRITICAL: Flood probability > 80% detected in Northern sectors. ";
        else if (flood > 50) report += "🌧️ ALERT: Significant river swelling monitored. ";

        if (rain > 70) report += "⚡ Storm Intensity high; expect >100mm/hr precipitation. ";
        
        if (landslide > 40) report += "⛰️ RISK: Slope instability detected in hilly terrain. ";

        if (!report) report = "✅ System Analysis: Localized weather stable. AI monitoring continuation in effect.";
        
        text.innerHTML = `<span class="animate__animated animate__fadeIn">"${report}"</span>`;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    new MLEngine();
});
