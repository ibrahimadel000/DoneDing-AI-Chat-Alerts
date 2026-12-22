# Privacy Policy for DoneDing

**Last Updated:** December 2026

DoneDing ("the Extension") is committed to protecting your privacy. This Privacy Policy outlines our data handling practices.

### 1. Information Collection and Storage
DoneDing does **not** collect, store, sell, or transmit any personally identifiable information, browsing history, or AI chat content.

* **Browser Storage (`chrome.storage.sync`, `chrome.storage.session`, `chrome.storage.local`):** The Extension uses Chrome's built-in storage APIs solely to save your preferences and transient session state, including:
  * Sound chime selections, volume level, and theme preference
  * Notification toggles (browser-wide top banner, acoustic chime, native OS notifications, flashing tab title, background-only mode)
  * Per-session mute preferences, local completion counters, and license/trial status
* **Chat Content:** The Extension observes only UI generation state indicators (such as a Stop/Generate button) locally within supported AI tabs to detect when a response finishes. It never reads, logs, transmits, or extracts your prompts or conversations.

### 2. Permissions Used
* **`storage`:** Saves your settings, theme, sound mappings, and license status across your Chrome profile.
* **`notifications`:** Displays an optional native Windows/macOS desktop alert when an AI response finishes.
* **`offscreen`:** Hosts an offscreen Web Audio synthesizer document to play completion chimes reliably in the background.
* **`tabs`:** Identifies open supported AI chat tabs, tracks unread completion badges, and focuses the finished AI tab when you click an alert.
* **`scripting` & `<all_urls>` host permission:** Used **exclusively** to inject DoneDing's optional, self-contained Shadow-DOM floating completion banner at the top of whichever browser tab you are currently viewing so you see when a background AI response finishes without switching tabs. DoneDing does not read, scrape, modify, or transmit any content from non-AI websites.

### 3. Third-Party Services
DoneDing does not use remote code execution, third-party trackers, analytics, or advertising networks. If you purchase a DoneDing Pro license, payment processing and license key verification are handled securely through our payment provider.

### 4. Contact
For questions regarding this privacy policy, open an issue on the project GitHub repository:  
https://github.com/ibrahimadel000/DoneDing-Sound-Alert-for-ChatGPT-AI
