// SOS Emergency Button Logic

class SOSSystem {
    constructor() {
        this.isProcessing = false;
        this.init();
    }

    init() {
        this.renderSOSButton();
        this.setupEventListeners();
    }

    renderSOSButton() {
        const btn = document.createElement("button");
        btn.id = "sos-btn";
        btn.innerHTML = `
            <div class="sos-content">
                <span class="sos-icon">🚨</span>
                <span class="sos-text">SEND SOS</span>
            </div>
            <div class="sos-pulse"></div>
        `;
        document.body.appendChild(btn);

        // Add Modal for SOS confirmation
        const modal = document.createElement("div");
        modal.id = "sos-modal";
        modal.className = "sos-modal hidden";
        modal.innerHTML = `
            <div class="sos-modal-content glass-card">
                <h2 class="text-danger mb-4">EMERGENCY SOS</h2>
                <div id="sos-status">Requesting location access...</div>
                <div id="sos-actions" class="d-none mt-4">
                    <a href="tel:112" class="btn btn-danger btn-lg w-100 mb-3">📞 CALL 112</a>
                    <button id="share-sms-btn" class="btn btn-warning btn-lg w-100 mb-3">💬 SEND LOCATION SMS</button>
                    <button id="cancel-sos" class="btn btn-outline-light w-100">Cancel</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }

    setupEventListeners() {
        document.getElementById("sos-btn").addEventListener("click", () => this.triggerSOS());
        document.getElementById("cancel-sos").addEventListener("click", () => this.hideModal());
        
        document.getElementById("share-sms-btn").addEventListener("click", () => {
            const loc = this.lastLocation;
            const msg = `EMERGENCY! I need help. My location: https://www.google.com/maps?q=${loc.lat},${loc.lng}`;
            window.open(`sms:?&body=${encodeURIComponent(msg)}`);
        });
    }

    triggerSOS() {
        this.showModal();
        const status = document.getElementById("sos-status");
        const actions = document.getElementById("sos-actions");

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    this.lastLocation = {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                    };
                    status.innerHTML = `
                        <div class="alert alert-success">
                            Location Shared Successfully!<br>
                            Coords: ${this.lastLocation.lat.toFixed(4)}, ${this.lastLocation.lng.toFixed(4)}
                        </div>
                    `;
                    actions.classList.remove("d-none");
                },
                (error) => {
                    status.innerHTML = `<div class="alert alert-danger">Error: ${error.message}. Please allow location access for SOS.</div>`;
                    actions.classList.remove("d-none"); // Show actions anyway so they can still call
                }
            );
        } else {
            status.innerHTML = "<div class='alert alert-danger'>Geolocation is not supported by this browser.</div>";
            actions.classList.remove("d-none");
        }
    }

    showModal() {
        document.getElementById("sos-modal").classList.remove("hidden");
        document.getElementById("sos-modal").classList.add("visible");
    }

    hideModal() {
        document.getElementById("sos-modal").classList.add("hidden");
        document.getElementById("sos-modal").classList.remove("visible");
        document.getElementById("sos-actions").classList.add("d-none");
    }
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
    new SOSSystem();
});
