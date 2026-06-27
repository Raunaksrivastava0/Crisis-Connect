// Community Portals Logic (Blood, Volunteers, Missing Persons)

class PortalSystem {
    constructor() {
        this.volunteers = 145;
        this.ambulances = 23;
        this.shelters = 56;
        this.init();
    }

    init() {
        this.setupVolunteerHandlers();
        this.setupBloodHandlers();
        this.setupMissingHandlers();
        this.simulateLiveStats();
    }

    setupMissingHandlers() {
        this.missingPersons = JSON.parse(localStorage.getItem('crisis_missing')) || [
            { name: "Rahul Sharma", location: "Assam", photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul" },
            { name: "Anita Devi", location: "Kathmandu", photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Anita" }
        ];

        const reportBtn = document.getElementById("btn-report-missing");
        if (reportBtn) {
            reportBtn.addEventListener("click", () => this.reportMissing());
        }

        this.updateMissingRegistry();
    }

    reportMissing() {
        const name = document.getElementById("missing-name").value;
        const location = document.getElementById("missing-location").value;
        
        if (!name || !location) return alert("Please fill in all details.");
        
        const newPerson = { 
            name, 
            location, 
            photo: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}` // Placeholder for uploaded photo
        };
        
        this.missingPersons.unshift(newPerson);
        localStorage.setItem('crisis_missing', JSON.stringify(this.missingPersons));
        alert("Report submitted! AI Face Recognition will now cross-reference database.");
        
        this.updateMissingRegistry();
        document.getElementById("missing-name").value = "";
        document.getElementById("missing-location").value = "";
    }

    updateMissingRegistry() {
        const container = document.getElementById("missing-registry");
        if (!container) return;

        container.innerHTML = this.missingPersons.map(p => `
            <div class="col-6 col-md-4">
                <div class="card bg-dark border-secondary overflow-hidden">
                    <img src="${p.photo}" class="card-img-top" alt="${p.name}" style="height: 100px; object-fit: cover;">
                    <div class="card-body p-2">
                        <h6 class="card-title text-truncate mb-0" style="font-size: 0.8rem;">${p.name}</h6>
                        <small class="text-muted" style="font-size: 0.7rem;">📍 ${p.location}</small>
                    </div>
                </div>
            </div>
        `).join('');
    }

    setupVolunteerHandlers() {
        document.querySelectorAll("#tab-volunteer .btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const unit = btn.previousElementSibling.innerText;
                alert(`Thank you for registering for the ${unit} unit! We will contact you shortly.`);
                this.volunteers++;
                
                // Specific logic for different units
                if (unit === 'Medical') {
                    if (Math.random() > 0.5) {
                        this.ambulances++; // Some medical volunteers bring or unlock ambulances
                    }
                } else if (unit === 'Rescue') {
                    // Rescue volunteers might open new shelters
                    if (Math.random() > 0.7) this.shelters++;
                }

                this.updateStats();
            });
        });
    }

    setupBloodHandlers() {
        this.donors = JSON.parse(localStorage.getItem('crisis_donors')) || [
            { name: "John Doe", group: "A+" },
            { name: "Jane Smith", group: "O+" },
            { name: "Robert Brown", group: "B+" }
        ];
        this.inventory = {
            "A+": 14, "A-": 5, "B+": 22, "B-": 3, "O+": 8, "O-": 12, "AB+": 7, "AB-": 2
        };

        const regBtn = document.getElementById("btn-register-donor");
        if (regBtn) {
            regBtn.addEventListener("click", () => this.registerDonor());
        }

        const searchSelect = document.getElementById("search-blood-group");
        if (searchSelect) {
            searchSelect.addEventListener("change", (e) => this.searchDonors(e.target.value));
        }

        this.updateInventoryUI();
    }

    registerDonor() {
        const nameInput = document.getElementById("donor-name");
        const groupSelect = document.getElementById("donor-group");
        
        if (!nameInput.value) return alert("Please enter your name.");
        
        const newDonor = { name: nameInput.value, group: groupSelect.value };
        this.donors.push(newDonor);
        localStorage.setItem('crisis_donors', JSON.stringify(this.donors));
        
        this.inventory[groupSelect.value]++;
        this.updateInventoryUI();
        
        alert(`Thank you ${newDonor.name}! Donor registered for ${newDonor.group}.`);
        nameInput.value = "";
    }

    searchDonors(group) {
        const container = document.getElementById("donor-search-results");
        if (!container) return;

        const results = group ? this.donors.filter(d => d.group === group) : this.donors;
        
        if (results.length === 0) {
            container.innerHTML = `<p class="text-danger small">No donors found for this group.</p>`;
            return;
        }

        container.innerHTML = results.map(d => `
            <div class="d-flex justify-content-between border-bottom py-1">
                <span>${d.name}</span>
                <span class="badge bg-secondary">${d.group}</span>
            </div>
        `).join('');
    }

    updateInventoryUI() {
        const container = document.getElementById("blood-inventory");
        if (!container) return;

        container.innerHTML = Object.entries(this.inventory).map(([group, count]) => `
            <span class="badge bg-light text-dark border p-2 m-1">
                ${group}: <span class="fw-bold text-danger">${count}</span> Units
            </span>
        `).join('');
    }

    simulateLiveStats() {
        setInterval(() => {
            // Randomly fluctuate stats to feel "live"
            if (Math.random() > 0.7) this.volunteers += Math.floor(Math.random() * 2);
            if (Math.random() > 0.8) this.ambulances = Math.max(15, this.ambulances + (Math.random() > 0.5 ? 1 : -1));
            this.updateStats();
        }, 8000);
    }

    updateStats() {
        if (document.getElementById("stat-volunteers")) document.getElementById("stat-volunteers").innerText = this.volunteers;
        if (document.getElementById("stat-ambulances")) document.getElementById("stat-ambulances").innerText = this.ambulances;
        if (document.getElementById("stat-shelters")) document.getElementById("stat-shelters").innerText = this.shelters;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    new PortalSystem();
});
