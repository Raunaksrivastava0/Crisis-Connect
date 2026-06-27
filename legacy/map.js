// Real-Time Disaster Map Logic using Leaflet.js

class DisasterMap {
    constructor(containerId) {
        this.containerId = containerId;
        this.map = null;
        this.disasters = [
            { type: "Flood", lat: 22.5726, lng: 88.3639, severity: "Critical", location: "Kolkata, India" },
            { type: "Earthquake", lat: 35.6762, lng: 139.6503, severity: "Warning", location: "Tokyo, Japan" },
            { type: "Landslide", lat: 27.7172, lng: 85.3240, severity: "Critical", location: "Kathmandu, Nepal" },
            { type: "Cyclone", lat: 20.2961, lng: 85.8245, severity: "Warning", location: "Bhubaneswar, India" },
            { type: "Wildfire", lat: 34.0522, lng: -118.2437, severity: "Critical", location: "Los Angeles, USA" },
            { type: "Flood", lat: 28.6139, lng: 77.2090, severity: "Safe", location: "Delhi, India" },
            { type: "Earthquake", lat: -33.4489, lng: -70.6693, severity: "Warning", location: "Santiago, Chile" },
        ];
        this.init();
    }

    init() {
        // Initialize map
        this.map = L.map(this.containerId).setView([20, 0], 2);

        // Add Tile Layer (OpenStreetMap)
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(this.map);

        this.renderMarkers();
    }

    getMarkerIcon(severity, type) {
        let color = "green";
        if (severity === "Critical") color = "red";
        else if (severity === "Warning") color = "orange";

        // Create a custom div icon for more control and "premium" look
        return L.divIcon({
            className: 'custom-disaster-marker',
            html: `<div class="marker-pin" style="background-color: ${color};">
                    <span class="marker-type">${this.getEmoji(type)}</span>
                   </div>`,
            iconSize: [30, 42],
            iconAnchor: [15, 42]
        });
    }

    getEmoji(type) {
        switch (type) {
            case "Flood": return "🌊";
            case "Earthquake": return "🫨";
            case "Landslide": return "⛰️";
            case "Cyclone": return "🌀";
            case "Wildfire": return "🔥";
            default: return "📍";
        }
    }

    renderMarkers() {
        this.disasters.forEach(disaster => {
            const icon = this.getMarkerIcon(disaster.severity, disaster.type);
            const marker = L.marker([disaster.lat, disaster.lng], { icon: icon }).addTo(this.map);
            
            const popupContent = `
                <div class="map-popup">
                    <h6 class="mb-1">${disaster.type} - ${disaster.location}</h6>
                    <p class="mb-1">Severity: <span class="badge bg-${this.getSeverityClass(disaster.severity)}">${disaster.severity}</span></p>
                    <button class="btn btn-sm btn-primary w-100 mt-2" onclick="alert('Sending rescue alerts...')">View Details</button>
                </div>
            `;
            marker.bindPopup(popupContent);
        });
    }

    getSeverityClass(severity) {
        if (severity === "Critical") return "danger";
        if (severity === "Warning") return "warning";
        return "success";
    }
}

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("disaster-map")) {
        window.disasterMapSystem = new DisasterMap("disaster-map");
    }
});
