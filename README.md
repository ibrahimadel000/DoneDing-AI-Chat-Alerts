# DoneDing v10.1 (Commercial Edition) — Chrome & Edge Extension

**DoneDing** monitors 27 AI chat platforms across Chrome and Edge, plays distinct Web Audio studio chimes per model, displays a frosted-glass Shadow-DOM **Top-Bar Notification Banner across the whole browser**, and includes a **7-Day Pro Trial + $2.99/mo & $19.99 Lifetime Deal** monetization flow.

## Key Features
- **27 Supported AI Platforms**: ChatGPT, Claude, Google Gemini, AI Studio, NotebookLM, DeepSeek, Notion AI, Perplexity, Microsoft Copilot, Grok, Poe, Mistral Le Chat, Qwen, Kimi, HuggingChat, Meta AI, Phind, You.com, Cohere, Vercel v0, Bolt.new, Lovable, Replit AI, Character.AI, Pi AI, Duck.ai, and Blackbox AI.
- **Midnight Navy & Alabaster Themes**: Luxury dark blue and warm light themes with custom controls and zero native OS widget clutter.
- **Smart Detection**: Throttled DOM observation, manual Stop-click suppression (cancelling a response won't falsely ding), and persistent MV3 session tracking.
- **First-Install Onboarding (`welcome.html`)**: Greets new users on install with a pin-to-toolbar guide and an interactive 6-chime preview board.

## Free vs. Pro Funnel
1. **7-Day Full Pro Trial (`planStatus: 'trial'`)**: Every new install starts with 7 days of full Pro access (unlimited simultaneous tabs, 6 studio chimes, and native OS notifications).
2. **Free Tier (`planStatus: 'free'`)**: Monitors 1 active AI tab with `Pro Chime`, the browser-wide top banner, and a tasteful 12-hour rate-limited upgrade nudge when a 2nd AI tab finishes.
3. **DoneDing Pro (`$2.99/mo` & `$19.99 Lifetime`)**:
   - Before publishing, wire your real Lemon Squeezy / ExtensionPay checkout URLs and server-side license validation in `popup.js` / `background.js`, and remove the `.sim-bar` test chips from `popup.html`.
