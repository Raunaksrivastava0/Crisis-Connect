// Live Weather Dashboard Logic

class WeatherDashboard {
    constructor(containerId) {
        this.containerId = containerId;
        this.apiKey = "YOUR_OPENWEATHER_API_KEY"; // Placeholder for user's API key
        this.city = "London"; // Default city
        this.data = {
            temp: 22,
            condition: "Partly Cloudy",
            windSpeed: 15,
            rainProb: 10,
            aqi: 45,
            alerts: ["No active alerts in your area"],
            icon: "cloud-sun"
        };
        this.init();
    }

    async init() {
        // In a real scenario, we would call:
        // await this.fetchWeather();
        this.render();
    }

    async fetchWeather() {
        try {
            // Example fetch from OpenWeather
            // const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${this.city}&appid=${this.apiKey}&units=metric`);
            // const data = await res.json();
            // this.data = this.processData(data);
            this.render();
        } catch (error) {
            console.error("Weather fetch failed:", error);
        }
    }

    render() {
        const container = document.getElementById(this.containerId);
        if (!container) return;

        container.innerHTML = `
            <div class="weather-grid">
                <!-- Main Temp Card -->
                <div class="weather-card glass-card main-temp">
                    <div class="weather-icon animate-float">
                        ${this.getWeatherIcon(this.data.icon)}
                    </div>
                    <div class="temp-display">
                        <span class="temp-value">${this.data.temp}°C</span>
                        <span class="temp-desc">${this.data.condition}</span>
                    </div>
                </div>

                <!-- Wind Card -->
                <div class="weather-card glass-card">
                    <h6>Wind Speed</h6>
                    <div class="d-flex align-items-center justify-content-between mt-3">
                        <div class="icon-sm animate-spin-slow">💨</div>
                        <span class="value">${this.data.windSpeed} km/h</span>
                    </div>
                </div>

                <!-- Rain Card -->
                <div class="weather-card glass-card">
                    <h6>Rain Probability</h6>
                    <div class="d-flex align-items-center justify-content-between mt-3">
                        <div class="icon-sm animate-bounce-slow">🌧️</div>
                        <span class="value">${this.data.rainProb}%</span>
                    </div>
                </div>

                <!-- AQI Card -->
                <div class="weather-card glass-card">
                    <h6>Air Quality (AQI)</h6>
                    <div class="d-flex align-items-center justify-content-between mt-3">
                        <div class="icon-sm animate-pulse-slow">🍃</div>
                        <span class="value">${this.data.aqi} (Good)</span>
                    </div>
                </div>

                <!-- Alerts Card -->
                <div class="weather-card glass-card alerts-card">
                    <h6>Weather Alerts</h6>
                    <div class="mt-2 text-warning fw-bold small">
                        ${this.data.alerts.map(alert => `<div>⚠️ ${alert}</div>`).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    getWeatherIcon(icon) {
        // Simple map to emojis for demo, can be replaced with SVG/Skycons
        switch (icon) {
            case "sun": return "☀️";
            case "cloud-sun": return "⛅";
            case "rain": return "🌧️";
            case "storm": return "⛈️";
            default: return "☀️";
        }
    }
}

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("weather-container")) {
        new WeatherDashboard("weather-container");
    }
});
