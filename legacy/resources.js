// Emergency Resource Finder Logic
class ResourceFinder {
    constructor() {
        this.currentMarkers = [];
        this.init();
    }

    init() {
        const findBtn = document.getElementById("btn-find-resources");
        if (findBtn) {
            findBtn.addEventListener("click", () => this.searchNearby());
        }

        document.querySelectorAll(".resource-filter").forEach(btn => {
            btn.addEventListener("click", (e) => {
                // Toggle active class
                document.querySelectorAll(".resource-filter").forEach(b => b.classList.remove("btn-primary"));
                document.querySelectorAll(".resource-filter").forEach(b => b.classList.add("btn-outline-primary"));
                e.target.classList.remove("btn-outline-primary");
                e.target.classList.add("btn-primary");
                
                this.searchNearby(e.target.dataset.type);
            });
        });
    }

    async searchNearby(type = "hospital") {
        console.log(`Searching for nearby ${type}...`);
        
        // In a real implementation with Google Maps Places API:
        /*
        const service = new google.maps.places.PlacesService(map);
        service.nearbySearch({
            location: userLocation,
            radius: 5000,
            type: [type]
        }, (results, status) => {
            if (status === google.maps.places.PlacesServiceStatus.OK) {
                this.displayResults(results);
            }
        });
        */

        // Simulator: Generate random nearby resources based on the map center
        if (!window.disasterMapSystem || !window.disasterMapSystem.map) return;
        
        const map = window.disasterMapSystem.map;
        const center = map.getCenter();
        
        // Clear previous markers
        this.currentMarkers.forEach(m => map.removeLayer(m));
        this.currentMarkers = [];

        // Generate 5-8 random mock resources
        const count = Math.floor(Math.random() * 4) + 5;
        const results = [];
        
        for (let i = 0; i < count; i++) {
            const lat = center.lat + (Math.random() - 0.5) * 0.1;
            const lng = center.lng + (Math.random() - 0.5) * 0.1;
            results.push({
                name: `${this.getCapitalized(type)} ${i + 1}`,
                vicinity: `${Math.floor(Math.random() * 500) + 1} Emergency St, Area ${i + 1}`,
                lat,
                lng,
                type
            });
        }

        this.displayResults(results, map);
    }

    displayResults(results, map) {
        results.forEach(place => {
            const icon = L.divIcon({
                className: 'resource-marker',
                html: `<div class="marker-pin" style="background-color: #0d6efd; border: 2px solid white;">
                        <span style="font-size: 14px;">${this.getEmoji(place.type)}</span>
                       </div>`,
                iconSize: [30, 42],
                iconAnchor: [15, 42]
            });

            const marker = L.marker([place.lat, place.lng], { icon }).addTo(map);
            marker.bindPopup(`
                <div class="p-2">
                    <h6 class="fw-bold mb-1">${place.name}</h6>
                    <p class="small mb-2 text-muted">${place.vicinity}</p>
                    <button class="btn btn-sm btn-success w-100" onclick="alert('Navigating to ${place.name}...')">Get Directions</button>
                </div>
            `);
            this.currentMarkers.push(marker);
        });

        // Fit bounds if markers exist
        if (this.currentMarkers.length > 0) {
            const group = new L.featureGroup(this.currentMarkers);
            map.fitBounds(group.getBounds().pad(0.1));
        }
    }

    getEmoji(type) {
        switch (type) {
            case "hospital": return "🏥";
            case "police": return "👮";
            case "fire_station": return "🔥";
            case "blood_bank": return "🩸";
            case "shelter": return "🏠";
            default: return "📍";
        }
    }

    getCapitalized(str) {
        return str.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    }
}

document.addEventListener("DOMContentLoaded", () => {
    window.resourceFinder = new ResourceFinder();
});
