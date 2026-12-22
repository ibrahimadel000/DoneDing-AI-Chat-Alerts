<p align="center">
  <img src="./icons/logo.svg" alt="DoneDing logo" width="76" height="76" />
</p>

<h1 align="center">DoneDing</h1>

<p align="center">
  <strong>Keep working. Hear the ding. Return when AI is ready.</strong><br />
  A Chrome &amp; Edge (Manifest V3) extension that monitors 27 AI chat platforms across your open tabs and alerts you the second a response finishes.
</p>

<p align="center">
  <code>Chrome &amp; Edge · Manifest V3</code> &nbsp;·&nbsp;
  <code>v10.1.0</code> &nbsp;·&nbsp;
  <code>27 AI Sites</code> &nbsp;·&nbsp;
  <code>Founding Early Access</code>
</p>

<p align="center">
  <a href="#features">Features</a> ·
  <a href="#banner-styles">Banner styles</a> ·
  <a href="#free-vs-pro">Early Access</a> ·
  <a href="#supported-ai-sites">Supported AI sites</a> ·
  <a href="#get-started">Get started</a> ·
  <a href="#privacy--permissions">Privacy</a> ·
  <a href="#troubleshooting">Troubleshooting</a>
</p>

## The problem

You send a long prompt, switch tabs, and keep clicking back to check if the AI finished. DoneDing watches your AI conversations in the background and fires a crisp chime, a browser-wide banner, or a native desktop notification the moment an answer is ready — so you stay in flow.

## Features

| Feature | What it does |
| --- | --- |
| **Parallel multi-tab monitoring** | Tracks every open AI conversation across Chrome and Edge tabs with live generation timers and 1-click tab focus. |
| **10 Web Audio studio chimes** | Choose from 10 synthesized studio tones (`Pro Chime`, `Warm Marimba`, `Crystal Triad`, `Studio Pulse`, `Celestial Harp`, `Resonant Bowl`, `Soft Glass`, `Woodblock Tap`, `Warm Rhodes`, `Crisp Ping`) and assign them per model or per tab. |
| **13 bespoke browser-wide banners** | Float a completion alert over whichever tab you're viewing, complete with 1-click jump back to the finished AI tab. |
| **Native OS notifications** | Optional Windows and macOS desktop alerts with 1-click focus. |
| **Flashing tab title** | Pulses `[Ready]` on background AI tabs until you return. |
| **Split-rail studio workbench** | Matte **Charcoal** (dark) and **Stone** (light) themes, docked **Output Gain** fader, per-session mute, master **Standby** switch, and `1` / `2` / `3` keyboard view shortcuts. |
| **Background-tab mode** | Stay silent while you're already looking at that AI chat. |
| **Recent activity log** | Review recent completions, elapsed times, and total count in the popup (clearable anytime). |

## Banner styles

Every banner style has its own silhouette and built-in signature motion — click any tile in **Alerts & Banners** to arm and preview it live:

- **Classic (Free forever):** Apple Island
- **Animated & Fun (Pro · unlocked in Early Access):** Walking Cat · Happy Shiba · Floating Ghost · Rocket Launch · UFO Beam · Vinyl Spin · Paper Plane · Comic Pop · Emoji Burst · 8-Bit Quest · Matrix Terminal · Sci-Fi Holo

## Free vs. Pro

DoneDing is currently in **Founding Early Access** — all Pro features are unlocked free for early supporters and synced automatically to your browser profile (no card or account required).

| Capability | Free Forever | Pro *(Free in Early Access)* |
| --- | --- | --- |
| **Monitored AI tabs** | 1 active tab | Unlimited parallel tabs |
| **Completion chimes** | Pro Chime | All 10 studio chimes (per tab or model) |
| **Browser-wide banners** | Apple Island | Apple Island + 12 animated styles |
| **Native OS notifications** | — | Windows &amp; macOS alerts with 1-click focus |
| **Flashing `[Ready]` tab titles** | Included | Included |
| **Public launch pricing** | $0 | $2.99/mo or $19.99 once |

## Supported AI sites

DoneDing monitors **27 AI platforms** out of the box:

**ChatGPT · Claude · Google Gemini · Google AI Studio · NotebookLM · Notion AI · DeepSeek · Perplexity · Microsoft Copilot · Grok · Poe · Mistral Le Chat · Qwen Chat · Kimi · HuggingChat · Meta AI · Phind · You.com · Cohere Coral · Vercel v0 · Bolt.new · Lovable · Replit AI · Character.AI · Pi AI · Duck.ai · Blackbox AI**

AI services occasionally update their page markup, which can temporarily affect completion detection. If a site stops triggering, please report it with the service name and what happened.

## Get started

### Store listings

- **Chrome Web Store:** Coming soon
- **Microsoft Edge Add-ons:** Add your direct Edge Add-ons Store listing URL here

### Install from source

1. Download or clone this repository.
2. Open `chrome://extensions` (or `edge://extensions`).
3. Enable **Developer mode**.
4. Click **Load unpacked** and select the DoneDing project folder.
5. Open or refresh a supported AI site and start a conversation.
6. Click the **DoneDing** toolbar icon to view active sessions, pick your chime, and choose a banner style.

Keep the AI conversation tab open while it generates. Source-installed builds update manually; store installations update automatically.

## Privacy & permissions

DoneDing does not require a DoneDing account and does not collect or read your prompts or AI responses. Content scripts watch supported AI sites strictly for generation state and send the platform name, tab title, and completion timing to the local background service worker.

Settings and recent completion entries are stored locally via `chrome.storage.sync` (clearable anytime from the popup). Read the [full Privacy Policy](./PRIVACY.md).

| Permission | Purpose |
| --- | --- |
| `storage` | Save preferences, per-site chimes, and recent completions via browser sync. |
| `notifications` | Display optional native OS completion notifications. |
| `offscreen` | Play Web Audio studio chimes reliably when AI tabs are in the background. |
| `tabs` | Track open AI sessions and jump back to a completed tab in one click. |
| `scripting` | Inject the browser-wide completion banner and refresh detection on active tabs. |
| `<all_urls>` host access | Render the browser-wide top banner over whichever webpage you are currently viewing. |

## Troubleshooting

- **No alert?** Confirm the master power button in the bottom-left rail is on (not in **Standby**) and the chat appears under **Open AI Sessions**.
- **AI tab was already open?** Refresh the tab once after installing or reloading DoneDing.
- **No desktop notification?** Check Chrome/Edge notification permissions in Windows or macOS system settings.
- **A site stopped detecting?** [Open an issue](https://github.com/ibrahimadel000/DoneDing-Sound-Alert-for-ChatGPT-AI/issues) with the platform name and details.

## Project details

- **Version:** `10.1.0`
- **Platform:** Google Chrome &amp; Microsoft Edge (Manifest V3)
- **Plan:** Founding Early Access (all Pro features unlocked free)

## Acknowledgements

- **Special thanks:** [Khalil AL-Rahman Moftah](https://github.com/moftahykh) (`@moftahykh`) for helping with this project.

## License

All rights reserved. Copyright © DoneDing.

---

<p align="center"><sub>DoneDing · The acoustic monitor for AI work.</sub></p>
