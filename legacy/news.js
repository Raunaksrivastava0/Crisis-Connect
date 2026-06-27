// Live News Feed Logic

class NewsSystem {
    constructor() {
        this.apiKey = "YOUR_NEWS_API_KEY"; // User should replace this
        this.feed = [
            "🔥 Flood Warning in Assam: Water levels rising in Brahmaputra.",
            "⚡ Earthquake in Nepal: 5.4 magnitude tremors felt near Kathmandu.",
            "🌧️ Heavy Rain Alert: Mumbai expects high tides and heavy downpour.",
            "🌀 Cyclone Update: 'Mocha' moving towards coastal regions.",
            "🔥 Wildfire Warning: Dry conditions in California forests."
        ];
        this.currentIndex = 0;
        this.init();
    }

    async init() {
        await this.refreshNews();
        this.startTicker();
        setInterval(() => this.updateTicker(), 5000); // Rotate news every 5 seconds
        setInterval(() => this.refreshNews(), 60000); // Real API refresh every minute
    }

    startTicker() {
        const container = document.getElementById("live-news-feed");
        if (container && this.feed.length > 0) {
            container.innerHTML = `<div class="news-item animate__animated animate__fadeInRight">${this.feed[0]}</div>`;
        }
    }

    updateTicker() {
        if (this.feed.length === 0) return;
        this.currentIndex = (this.currentIndex + 1) % this.feed.length;
        const container = document.getElementById("live-news-feed");
        if (container) {
            container.innerHTML = `<div class="news-item animate__animated animate__fadeInRight">${this.feed[this.currentIndex]}</div>`;
        }
    }

    async refreshNews() {
        console.log("Refreshing news from API...");
        try {
            // Real API Call Implementation (e.g., NewsAPI)
            /*
            const response = await fetch(`https://newsapi.org/v2/everything?q=disaster%20OR%20emergency%20OR%20flood&apiKey=${this.apiKey}`);
            const data = await response.json();
            if (data.articles) {
                this.feed = data.articles.slice(0, 10).map(art => `${art.title} - ${art.source.name}`);
            }
            */
            
            // For demo: Append a "Live" timestamped mock news to the feed
            const timestamp = new Date().toLocaleTimeString();
            const mockNews = [
                `🚨 NEW: Rescue operations intensified in landslide affected areas (${timestamp})`,
                `🌊 UPDATE: Dam water release scheduled for tomorrow morning (${timestamp})`,
                `🤝 Community Alert: Blood banks in South District report shortage (${timestamp})`
            ];
            
            // Keep the original simulated news and add new ones
            this.feed = [...this.feed.slice(0, 5), ...mockNews];
            console.log("News updated successfully.");
        } catch (error) {
            console.error("Failed to fetch news:", error);
        }
    }
}

document.addEventListener("DOMContentLoaded", () => {
    new NewsSystem();
});
