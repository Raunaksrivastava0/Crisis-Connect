// AI Emergency Assistant Logic

const emergencyResponses = {
    "flood": "1. Move to higher ground immediately.\n2. Keep your emergency kit ready.\n3. Avoid driving or walking through flood waters.\n4. Contact local authorities and stay tuned to local radio/news.",
    "fire": "1. Stay low to the ground to avoid smoke.\n2. Feel doors for heat before opening.\n3. Use stairs, never elevators.\n4. Once outside, stay out and call local emergency services.",
    "earthquake": "1. Drop, Cover, and Hold On.\n2. Stay away from windows and heavy furniture.\n3. If outside, move to an open area away from buildings and power lines.\n4. Be prepared for aftershocks.",
    "medical": "1. Call your local emergency number (e.g., 102 for Ambulance in India).\n2. Provide clear location details.\n3. Follow dispatcher instructions.\n4. Perform basic first aid if trained (CPR, pressure on wounds).",
    "hospital": "I can help you find nearby hospitals. Please share your current location or city.",
    "helpline": "Emergency Numbers (India):\n- Police: 100\n- Fire: 101\n- Ambulance: 102\n- National Emergency Number: 112",
};

class EmergencyChatbot {
    constructor() {
        this.isOpen = false;
        this.messages = [
            { role: "assistant", content: "Hello! I am your AI Emergency Assistant. How can I help you today? You can ask about safety guidelines, helpline numbers, or nearby hospitals." }
        ];
        this.init();
    }

    init() {
        this.renderChatButton();
        this.renderChatWindow();
        this.setupEventListeners();
        this.renderMessages();
    }

    renderChatButton() {
        const btn = document.createElement("button");
        btn.id = "emergency-chat-btn";
        btn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" class="bi bi-chat-dots-fill" viewBox="0 0 16 16">
                <path d="M5 8a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm4 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 1a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>
                <path d="m2.165 15.803.02-.004c1.83-.363 2.948-.842 3.468-1.105A9.06 9.06 0 0 0 8 15c4.418 0 8-3.134 8-7s-3.582-7-8-7-8 3.134-8 7c0 1.76.743 3.37 1.97 4.6a10.437 10.437 0 0 1-.524 2.318l-.003.011a1.072 1.072 0 0 0 .281 1.105 1.072 1.072 0 0 0 1.144.193zm.67-3.003c.161.053.373.125.629.215a.417.417 0 0 1 .273.362 12.558 12.558 0 0 0 .512 2.235 9.11 9.11 0 0 1-2.029-.718c-.051-.027-.105-.04-.15-.04a.312.312 0 0 0-.122.024 9.717 9.717 0 0 1-1.046.422 13.12 13.12 0 0 0 .556-2.015c.026-.144.03-.243.03-.311a.333.333 0 0 0-.1-.231c-.13-.13-.247-.247-.406-.406a6.8 6.8 0 0 1-1.637-3.695c0-3.314 3.134-6 7-6s7 2.686 7 6-3.134 6-7 6a6.608 6.608 0 0 1-1.872-.271.32.32 0 0 0-.3-.02z"/>
            </svg>
            <span class="ms-2 d-none d-md-inline">Emergency Assistant</span>
        `;
        document.body.appendChild(btn);
    }

    renderChatWindow() {
        const window = document.createElement("div");
        window.id = "emergency-chat-window";
        window.className = "d-none";
        window.innerHTML = `
            <div class="chat-header">
                <div class="d-flex align-items-center">
                    <div class="status-indicator me-2"></div>
                    <h5 class="mb-0">Crisis Connect AI</h5>
                </div>
                <button type="button" class="btn-close btn-close-white" id="close-chat"></button>
            </div>
            <div class="chat-messages" id="chat-messages-container"></div>
            <div class="chat-input-area">
                <input type="text" id="chat-input" placeholder="Type your emergency query..." class="form-control">
                <button id="send-btn" class="btn btn-primary ms-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-send" viewBox="0 0 16 16">
                        <path d="M15.854.146a.5.5 0 0 1 .11.54l-5.819 14.547a.75.75 0 0 1-1.329.124l-3.178-4.995L.643 7.184a.75.75 0 0 1 .124-1.33L15.314.037a.5.5 0 0 1 .54.11ZM6.636 10.07l2.761 4.338L14.13 2.576 6.636 10.07Zm6.787-8.201L1.591 6.602l4.339 2.76 7.493-7.493Z"/>
                    </svg>
                </button>
            </div>
            <div class="quick-prompts p-2">
                <button class="btn btn-sm btn-outline-secondary m-1 quick-prompt">Flood Safety</button>
                <button class="btn btn-sm btn-outline-secondary m-1 quick-prompt">Nearby Hospitals</button>
                <button class="btn btn-sm btn-outline-secondary m-1 quick-prompt">First Aid</button>
                <button class="btn btn-sm btn-outline-secondary m-1 quick-prompt">Helpline Numbers</button>
            </div>
        `;
        document.body.appendChild(window);
    }

    setupEventListeners() {
        document.getElementById("emergency-chat-btn").addEventListener("click", () => this.toggleChat());
        document.getElementById("close-chat").addEventListener("click", () => this.toggleChat());
        document.getElementById("send-btn").addEventListener("click", () => this.handleSendMessage());
        document.getElementById("chat-input").addEventListener("keypress", (e) => {
            if (e.key === "Enter") this.handleSendMessage();
        });

        document.querySelectorAll(".quick-prompt").forEach(btn => {
            btn.addEventListener("click", () => {
                document.getElementById("chat-input").value = btn.innerText;
                this.handleSendMessage();
            });
        });
    }

    toggleChat() {
        this.isOpen = !this.isOpen;
        const window = document.getElementById("emergency-chat-window");
        const btn = document.getElementById("emergency-chat-btn");
        if (this.isOpen) {
            window.classList.remove("d-none");
            window.classList.add("animate__animated", "animate__fadeInUp");
            btn.classList.add("active");
        } else {
            window.classList.add("d-none");
            btn.classList.remove("active");
        }
    }

    handleSendMessage() {
        const input = document.getElementById("chat-input");
        const content = input.value.trim();
        if (!content) return;

        this.addMessage("user", content);
        input.value = "";

        // Simulate AI thinking
        this.addMessage("assistant", "...", true);

        setTimeout(() => {
            this.processQuery(content.toLowerCase());
        }, 1000);
    }

    addMessage(role, content, isTyping = false) {
        if (isTyping) {
            this.messages.push({ role, content, isTyping: true });
        } else {
            // Remove typing indicator if it exists
            this.messages = this.messages.filter(m => !m.isTyping);
            this.messages.push({ role, content });
        }
        this.renderMessages();
    }

    processQuery(query) {
        let response = "I'm sorry, I'm not sure how to help with that. Please contact local emergency services immediately if you are in danger. Try asking about 'flood', 'fire', 'first aid', or 'helpline'.";

        if (query.includes("flood")) response = emergencyResponses.flood;
        else if (query.includes("fire")) response = emergencyResponses.fire;
        else if (query.includes("earthquake")) response = emergencyResponses.earthquake;
        else if (query.includes("hospital")) response = emergencyResponses.hospital;
        else if (query.includes("helpline") || query.includes("number")) response = emergencyResponses.helpline;
        else if (query.includes("first aid") || query.includes("safety")) response = emergencyResponses.medical;

        // In a real scenario, we would call the Gemini API here:
        // this.callGeminiAPI(query);

        this.addMessage("assistant", response);
    }

    renderMessages() {
        const container = document.getElementById("chat-messages-container");
        container.innerHTML = "";
        this.messages.forEach(msg => {
            const div = document.createElement("div");
            div.className = `message ${msg.role}-message ${msg.isTyping ? 'typing' : ''}`;
            div.innerHTML = `
                <div class="message-content">
                    ${msg.content.replace(/\n/g, '<br>')}
                </div>
            `;
            container.appendChild(div);
        });
        container.scrollTop = container.scrollHeight;
    }
}

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
    new EmergencyChatbot();
});
