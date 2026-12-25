// DoneDing v10.1 — Central Background Service Worker
const ICON_DATA_URI = "data:image/png;base64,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";
const TRIAL_DURATION_MS = 7 * 24 * 60 * 60 * 1000;

const DEFAULT_SETTINGS = {
    enabled: true,
    theme: 'carbon',
    soundEnabled: true,
    soundPreset: 'pro_chime',
    planStatus: 'early_access',
    earlyAccessMember: true,
    installedAt: null,
    trialStartedAt: null,
    licenseKey: '',
    siteSounds: {
        gemini: 'pro_chime',
        aistudio: 'pro_chime',
        notebooklm: 'soft_harp',
        claude: 'warm_marimba',
        chatgpt: 'crystal_triad',
        deepseek: 'double_pulse',
        notion: 'soft_harp',
        perplexity: 'gentle_zen',
        copilot: 'crystal_triad',
        grok: 'double_pulse',
        poe: 'warm_marimba',
        mistral: 'pro_chime',
        qwen: 'crystal_triad',
        kimi: 'soft_harp'
    },
    tabSounds: {},
    volume: 0.85,
    onlyWhenUnfocused: false,
    desktopNotification: true,
    inPageTopBanner: true,
    bannerStyle: 'apple',
    bannerAnimation: 'spring',
    titleBadgeAlert: true,
    disabledHosts: {},
    mutedTabs: {},
    stats: {
        totalCompletions: 0,
        lastCompletedSite: null,
        lastCompletedSound: null,
        lastCompletedSoundLabel: null,
        lastCompletedTitle: null,
        lastCompletedElapsedMs: null,
        lastCompletedAt: null
    },
    recentCompletions: []
};

const SOUND_LABELS = {
    pro_chime: 'Pro Chime',
    warm_marimba: 'Warm Marimba',
    crystal_triad: 'Crystal Triad',
    double_pulse: 'Studio Pulse',
    soft_harp: 'Celestial Harp',
    gentle_zen: 'Resonant Bowl',
    soft_glass: 'Soft Glass',
    woodblock_tap: 'Woodblock Tap',
    warm_rhodes: 'Warm Rhodes',
    crisp_ping: 'Crisp Ping'
};

const HOST_CATALOG = [
    { id: 'gemini', test: u => u.includes('gemini.google.com'), name: 'Google Gemini', color: '#D97757', defaultSound: 'pro_chime' },
    { id: 'aistudio', test: u => u.includes('aistudio.google.com'), name: 'AI Studio', color: '#C26D53', defaultSound: 'pro_chime' },
    { id: 'notebooklm', test: u => u.includes('notebooklm.google.com'), name: 'NotebookLM', color: '#2E9077', defaultSound: 'soft_harp' },
    { id: 'claude', test: u => u.includes('claude.ai'), name: 'Claude', color: '#D97757', defaultSound: 'warm_marimba' },
    { id: 'chatgpt', test: u => u.includes('chatgpt.com') || u.includes('chat.openai.com'), name: 'ChatGPT', color: '#10A37F', defaultSound: 'crystal_triad' },
    { id: 'notion', test: u => u.includes('notion.so') || u.includes('notion.com') || u.includes('notion.site'), name: 'Notion AI', color: '#8A847C', defaultSound: 'soft_harp' },
    { id: 'deepseek', test: u => u.includes('deepseek.com'), name: 'DeepSeek', color: '#3B82F6', defaultSound: 'double_pulse' },
    { id: 'perplexity', test: u => u.includes('perplexity.ai'), name: 'Perplexity', color: '#20B2AA', defaultSound: 'gentle_zen' },
    { id: 'copilot', test: u => u.includes('copilot.microsoft.com') || u.includes('m365.cloud.microsoft'), name: 'Copilot', color: '#D97706', defaultSound: 'crystal_triad' },
    { id: 'grok', test: u => u.includes('grok.com') || u.includes('x.com/i/grok'), name: 'Grok', color: '#E11D48', defaultSound: 'double_pulse' },
    { id: 'poe', test: u => u.includes('poe.com'), name: 'Poe', color: '#C084FC', defaultSound: 'warm_marimba' },
    { id: 'mistral', test: u => u.includes('mistral.ai'), name: 'Mistral Le Chat', color: '#EA580C', defaultSound: 'pro_chime' },
    { id: 'qwen', test: u => u.includes('qwen.ai') || u.includes('qwenlm.ai'), name: 'Qwen Chat', color: '#0284C7', defaultSound: 'crystal_triad' },
    { id: 'kimi', test: u => u.includes('moonshot.cn') || u.includes('kimi.ai') || u.includes('kimi.com'), name: 'Kimi AI', color: '#0D9488', defaultSound: 'soft_harp' },
    { id: 'huggingchat', test: u => u.includes('huggingface.co/chat'), name: 'HuggingChat', color: '#CA8A04', defaultSound: 'pro_chime' },
    { id: 'meta', test: u => u.includes('meta.ai'), name: 'Meta AI', color: '#2563EB', defaultSound: 'crystal_triad' },
    { id: 'phind', test: u => u.includes('phind.com'), name: 'Phind', color: '#16A34A', defaultSound: 'double_pulse' },
    { id: 'you', test: u => u.includes('you.com'), name: 'You.com', color: '#0284C7', defaultSound: 'pro_chime' },
    { id: 'cohere', test: u => u.includes('cohere.com'), name: 'Cohere Coral', color: '#DB2777', defaultSound: 'warm_marimba' },
    { id: 'v0', test: u => u.includes('v0.dev') || u.includes('v0.app'), name: 'Vercel v0', color: '#A8A298', defaultSound: 'double_pulse' },
    { id: 'bolt', test: u => u.includes('bolt.new'), name: 'Bolt.new', color: '#D97706', defaultSound: 'double_pulse' },
    { id: 'lovable', test: u => u.includes('lovable.dev'), name: 'Lovable', color: '#E11D48', defaultSound: 'soft_harp' },
    { id: 'replit', test: u => u.includes('replit.com'), name: 'Replit AI', color: '#EA580C', defaultSound: 'warm_marimba' },
    { id: 'character', test: u => u.includes('character.ai'), name: 'Character.AI', color: '#CA8A04', defaultSound: 'soft_harp' },
    { id: 'pi', test: u => u.includes('pi.ai'), name: 'Pi AI', color: '#15803D', defaultSound: 'gentle_zen' },
    { id: 'duck', test: u => u.includes('duck.ai'), name: 'Duck.ai', color: '#DC2626', defaultSound: 'pro_chime' },
    { id: 'blackbox', test: u => u.includes('blackbox.ai'), name: 'Blackbox AI', color: '#78736A', defaultSound: 'double_pulse' },
    { id: 'manus', test: u => u.includes('manus.im'), name: 'Manus AI', color: '#18181B', defaultSound: 'pro_chime' },
    { id: 'genspark', test: u => u.includes('genspark.ai'), name: 'Genspark', color: '#0EA5E9', defaultSound: 'crystal_triad' },
    { id: 'zai', test: u => u.includes('z.ai') || u.includes('chatglm.cn'), name: 'Z.ai / GLM', color: '#6366F1', defaultSound: 'soft_harp' },
    { id: 't3chat', test: u => u.includes('t3.chat'), name: 'T3 Chat', color: '#EC4899', defaultSound: 'crisp_ping' },
    { id: 'lmarena', test: u => u.includes('lmarena.ai') || u.includes('arena.ai'), name: 'LMArena', color: '#F59E0B', defaultSound: 'double_pulse' },
    { id: 'openrouter', test: u => u.includes('openrouter.ai/chat'), name: 'OpenRouter Chat', color: '#8B5CF6', defaultSound: 'pro_chime' },
    { id: 'minimax', test: u => u.includes('minimax.io'), name: 'MiniMax', color: '#EF4444', defaultSound: 'warm_marimba' },
    { id: 'typingmind', test: u => u.includes('typingmind.com'), name: 'TypingMind', color: '#2563EB', defaultSound: 'soft_glass' },
    { id: 'abacus', test: u => u.includes('abacus.ai'), name: 'Abacus ChatLLM', color: '#14B8A6', defaultSound: 'crystal_triad' },
    { id: 'venice', test: u => u.includes('venice.ai'), name: 'Venice AI', color: '#DC2626', defaultSound: 'gentle_zen' },
    { id: 'kagi', test: u => u.includes('kagi.com/assistant'), name: 'Kagi Assistant', color: '#F59E0B', defaultSound: 'warm_rhodes' }
];

function evaluateProEntitlement(data) {
    const status = data.planStatus || 'early_access';
    if (status === 'early_access' || data.earlyAccessMember === true) {
        return { isPro: true, mode: 'early_access', trialDaysLeft: 0 };
    }
    if (status === 'pro_lifetime' || status === 'pro_monthly') {
        return { isPro: true, mode: status, trialDaysLeft: 0 };
    }
    if (status === 'free') {
        return { isPro: false, mode: 'free', trialDaysLeft: 0 };
    }
    const started = Number(data.trialStartedAt) || Date.now();
    const elapsed = Date.now() - started;
    if (elapsed < TRIAL_DURATION_MS) {
        const daysLeft = Math.max(1, Math.ceil((TRIAL_DURATION_MS - elapsed) / (24 * 60 * 60 * 1000)));
        return { isPro: true, mode: 'trial', trialDaysLeft: daysLeft };
    }
    return { isPro: false, mode: 'free', trialDaysLeft: 0 };
}

function matchPlatformFromUrl(urlStr) {
    if (!urlStr) return null;
    const lower = urlStr.toLowerCase();
    if (lower.startsWith('chrome://') || lower.startsWith('edge://') || lower.startsWith('about:')) return null;
    for (const item of HOST_CATALOG) {
        if (item.test(lower)) {
            let hostname = '';
            try { hostname = new URL(urlStr).hostname; } catch (e) {}
            return { ...item, hostname };
        }
    }
    return null;
}

const tabRegistry = new Map();
const SESSION_REGISTRY_KEY = 'doneding_tab_registry_v1';
let registryLoadedPromise = null;

function ensureRegistryLoaded() {
    if (!registryLoadedPromise) {
        registryLoadedPromise = (async () => {
            try {
                if (chrome.storage && chrome.storage.session) {
                    const res = await chrome.storage.session.get(SESSION_REGISTRY_KEY);
                    const saved = res[SESSION_REGISTRY_KEY];
                    if (Array.isArray(saved)) {
                        for (const entry of saved) {
                            if (entry && typeof entry.tabId === 'number' && !tabRegistry.has(entry.tabId)) {
                                tabRegistry.set(entry.tabId, entry);
                            }
                        }
                    }
                }
            } catch (e) {}
        })();
    }
    return registryLoadedPromise;
}

function persistTabRegistry() {
    try {
        if (chrome.storage && chrome.storage.session) {
            chrome.storage.session.set({ [SESSION_REGISTRY_KEY]: getOrderedTabsList() }).catch(() => {});
        }
    } catch (e) {}
}

async function cleanupClosedTabStorage(tabIdsToRemove) {
    if (!tabIdsToRemove || tabIdsToRemove.length === 0) return;
    try {
        const data = await chrome.storage.sync.get({ tabSounds: {}, mutedTabs: {} });
        const tabSounds = { ...(data.tabSounds || {}) };
        const mutedTabs = { ...(data.mutedTabs || {}) };
        let changed = false;
        for (const tid of tabIdsToRemove) {
            const key = String(tid);
            if (key in tabSounds) {
                delete tabSounds[key];
                changed = true;
            }
            if (key in mutedTabs) {
                delete mutedTabs[key];
                changed = true;
            }
        }
        if (changed) {
            await chrome.storage.sync.set({ tabSounds, mutedTabs });
        }
    } catch (e) {}
}

chrome.runtime.onInstalled.addListener(async (details) => {
    const existing = await chrome.storage.sync.get(null);
    const merged = {
        ...DEFAULT_SETTINGS,
        ...existing,
        planStatus: existing.planStatus === 'pro_lifetime' || existing.planStatus === 'pro_monthly' ? existing.planStatus : 'early_access',
        earlyAccessMember: existing.earlyAccessMember !== undefined ? existing.earlyAccessMember : true,
        installedAt: existing.installedAt || Date.now(),
        trialStartedAt: existing.trialStartedAt || Date.now(),
        siteSounds: { ...DEFAULT_SETTINGS.siteSounds, ...(existing.siteSounds || {}) },
        tabSounds: { ...(existing.tabSounds || {}) }
    };
    await chrome.storage.sync.set(merged);
    await refreshAllOpenTabs(true);
    if (details && details.reason === 'install') {
        try {
            await chrome.tabs.create({ url: chrome.runtime.getURL('welcome.html') });
        } catch (e) {}
    }
});

chrome.tabs.onRemoved.addListener(async (tabId) => {
    await ensureRegistryLoaded();
    if (tabRegistry.has(tabId)) {
        tabRegistry.delete(tabId);
        persistTabRegistry();
        updateToolbarBadge();
        broadcastRegistryUpdate();
    }
    cleanupClosedTabStorage([tabId]);
});

chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
    if (changeInfo.status === 'complete' || changeInfo.title || changeInfo.url) {
        await ensureRegistryLoaded();
        const matched = matchPlatformFromUrl(tab.url || '');
        if (matched) {
            const prev = tabRegistry.get(tabId) || {};
            tabRegistry.set(tabId, {
                tabId,
                windowId: tab.windowId,
                platformId: matched.id,
                platformName: matched.name,
                brandColor: matched.color,
                hostname: matched.hostname,
                title: (tab.title || matched.name).replace(/^\[Ready\]\s*/, ''),
                url: tab.url,
                isGenerating: Boolean(prev.isGenerating),
                generationStartTime: prev.generationStartTime || null,
                unreadDone: Boolean(prev.unreadDone),
                lastCompletedAt: prev.lastCompletedAt || null,
                lastElapsedMs: prev.lastElapsedMs || null,
                lastSoundPlayed: prev.lastSoundPlayed || null,
                firstSeenAt: prev.firstSeenAt || Date.now(),
                lastUpdated: Date.now()
            });
            persistTabRegistry();
            updateToolbarBadge();
            broadcastRegistryUpdate();
        } else if (tabRegistry.has(tabId)) {
            tabRegistry.delete(tabId);
            persistTabRegistry();
            updateToolbarBadge();
            broadcastRegistryUpdate();
        }
    }
});

chrome.tabs.onActivated.addListener(async ({ tabId }) => {
    await ensureRegistryLoaded();
    const entry = tabRegistry.get(tabId);
    if (entry && entry.unreadDone) {
        entry.unreadDone = false;
        tabRegistry.set(tabId, entry);
        persistTabRegistry();
        updateToolbarBadge();
        broadcastRegistryUpdate();
        clearInjectedBanners(tabId);
    }
});

function getOrderedTabsList() {
    return Array.from(tabRegistry.values()).sort((a, b) => (a.tabId || 0) - (b.tabId || 0));
}

function updateToolbarBadge() {
    let generatingCount = 0;
    let unreadDoneCount = 0;

    for (const entry of tabRegistry.values()) {
        if (entry.isGenerating) generatingCount++;
        else if (entry.unreadDone) unreadDoneCount++;
    }

    if (generatingCount > 0) {
        chrome.action.setBadgeText({ text: String(generatingCount) });
        chrome.action.setBadgeBackgroundColor({ color: '#D97706' });
    } else if (unreadDoneCount > 0) {
        chrome.action.setBadgeText({ text: String(unreadDoneCount) });
        chrome.action.setBadgeBackgroundColor({ color: '#15803D' });
    } else {
        const totalOpen = tabRegistry.size;
        chrome.action.setBadgeText({ text: totalOpen > 0 ? String(totalOpen) : '' });
        chrome.action.setBadgeBackgroundColor({ color: '#262522' });
    }
}

function broadcastRegistryUpdate(extraBanner = null) {
    const tabsList = getOrderedTabsList();
    chrome.runtime.sendMessage({
        target: 'popup',
        type: 'TAB_REGISTRY_UPDATED',
        tabs: tabsList,
        banner: extraBanner
    }).catch(() => {});
}

async function ensureOffscreenDocument() {
    const offscreenUrl = chrome.runtime.getURL('offscreen.html');
    if ('getContexts' in chrome.runtime) {
        const contexts = await chrome.runtime.getContexts({
            contextTypes: ['OFFSCREEN_DOCUMENT'],
            documentUrls: [offscreenUrl]
        });
        if (contexts.length > 0) return;
    }
    try {
        await chrome.offscreen.createDocument({
            url: 'offscreen.html',
            reasons: ['AUDIO_PLAYBACK'],
            justification: 'Play completion chime for AI chat sessions'
        });
    } catch (e) {}
}

async function playChimeCentral(preset, volume) {
    try {
        await ensureOffscreenDocument();
        try {
            const res = await chrome.runtime.sendMessage({
                target: 'offscreen',
                type: 'OFFSCREEN_PLAY_CHIME',
                preset,
                volume
            });
            if (res && res.ok) return true;
        } catch (firstErr) {
            // Freshly created offscreen document may need a brief tick to register its listener
            await new Promise((r) => setTimeout(r, 150));
            const res2 = await chrome.runtime.sendMessage({
                target: 'offscreen',
                type: 'OFFSCREEN_PLAY_CHIME',
                preset,
                volume
            });
            return Boolean(res2 && res2.ok);
        }
        return false;
    } catch (e) {
        console.warn('[DoneDing] playChimeCentral failed:', e);
        return false;
    }
}

// Injected into whichever browser tab the user is viewing across the whole browser (<all_urls>)
// Uses Shadow DOM + Safe DOM creation (Zero innerHTML so YouTube/Google TrustedTypes CSP NEVER blocks it!)
const activeBannerTabIds = new Set();

function removeInjectedBannerFromPage() {
    try {
        const existingHost = document.getElementById('doneding-banner-host');
        if (existingHost) existingHost.remove();
    } catch (e) {}
}

async function clearInjectedBanners(extraTabId = null) {
    const ids = new Set(activeBannerTabIds);
    if (extraTabId) ids.add(Number(extraTabId));
    activeBannerTabIds.clear();
    if (ids.size === 0) return;
    await Promise.allSettled(Array.from(ids).map(async (tid) => {
        try {
            await chrome.scripting.executeScript({
                target: { tabId: tid },
                func: removeInjectedBannerFromPage
            });
        } catch (e) {}
    }));
}

function injectBrowserWideTopBanner(bannerPayload) {
    try {
        const existingHost = document.getElementById('doneding-banner-host');
        if (existingHost) existingHost.remove();

        const accent = bannerPayload.brandColor || '#34D399';
        const isLight = bannerPayload.theme === 'paper';
        const styleId = bannerPayload.bannerStyle || 'apple';
        const DURATION_MS = 4400;

        const host = document.createElement('div');
        host.id = 'doneding-banner-host';
        host.style.cssText = 'all: initial; position: fixed; top: 0; left: 0; width: 0; height: 0; z-index: 2147483647;';

        const shadow = host.attachShadow({ mode: 'open' });

        const platformText = bannerPayload.platformName || 'AI Chat';
        const titleText = bannerPayload.title || 'Response ready';
        const secText = `${bannerPayload.elapsedSec || '1.0'}s`;
        const emojiPool = ['🎉', '✨', '🚀', '🥳', '⚡'];
        const chosenEmoji = emojiPool[Math.floor(Math.random() * emojiPool.length)];

        const style = document.createElement('style');
        style.textContent = `
            * { box-sizing: border-box; margin: 0; padding: 0; }
            .dd-stage {
                position: fixed;
                top: 14px;
                left: 50%;
                transform: translateX(-50%);
                z-index: 2147483647;
                font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI Variable", "Inter", system-ui, sans-serif;
                -webkit-font-smoothing: antialiased;
                pointer-events: auto;
                cursor: pointer;
                user-select: none;
            }

            /* Shared compact hover controls */
            .dd-hover-bar {
                display: none;
                align-items: center;
                gap: 4px;
            }
            .dd-stage:hover .dd-idle-meta { display: none; }
            .dd-stage:hover .dd-hover-bar { display: inline-flex; }

            .dd-btn-open {
                border: none;
                border-radius: 99px;
                padding: 3.5px 9px;
                background: ${isLight ? '#0F172A' : '#F8FAFC'};
                color: ${isLight ? '#FFFFFF' : '#0F172A'};
                font-size: 10.8px;
                font-weight: 700;
                cursor: pointer;
                white-space: nowrap;
            }
            .dd-btn-open:hover { opacity: 0.88; }
            .dd-btn-ico {
                width: 22px;
                height: 22px;
                border-radius: 50%;
                border: none;
                background: ${isLight ? 'rgba(15, 23, 42, 0.08)' : 'rgba(255, 255, 255, 0.14)'};
                color: ${isLight ? '#0F172A' : '#F8FAFC'};
                display: inline-flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
            }
            .dd-btn-ico:hover {
                background: ${isLight ? 'rgba(15, 23, 42, 0.16)' : 'rgba(255, 255, 255, 0.24)'};
            }

            /* ============================================================
               1. APPLE ISLAND — Signature Frosted Acoustic Capsule
               ============================================================ */
            .dd-stage.s-apple {
                opacity: 0;
                transform: translateX(-50%) translateY(-18px) scale(0.92);
                transition: opacity 0.24s cubic-bezier(0.16,1,0.3,1), transform 0.42s cubic-bezier(0.16,1,0.3,1);
            }
            .dd-stage.s-apple.is-visible { opacity: 1; transform: translateX(-50%) translateY(0) scale(1); }
            .dd-stage.s-apple.is-leaving { opacity: 0; transform: translateX(-50%) translateY(-14px) scale(0.94); transition: opacity 0.18s ease, transform 0.22s ease; }

            .apple-pill {
                display: inline-flex; align-items: center; gap: 10px;
                height: 44px; padding: 0 10px 0 8px; border-radius: 999px;
                background: ${isLight
                    ? `color-mix(in srgb, ${accent} 6%, rgba(252, 253, 255, 0.88))`
                    : `color-mix(in srgb, ${accent} 8%, rgba(14, 17, 26, 0.86))`};
                -webkit-backdrop-filter: blur(32px) saturate(210%);
                backdrop-filter: blur(32px) saturate(210%);
                border: 0.5px solid ${isLight ? 'rgba(15, 23, 42, 0.12)' : 'rgba(255, 255, 255, 0.15)'};
                border-top-color: ${isLight ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0.24)'};
                box-shadow: ${isLight
                    ? '0 14px 36px rgba(15, 23, 42, 0.14), 0 2px 8px rgba(15, 23, 42, 0.06)'
                    : '0 20px 48px rgba(0, 0, 0, 0.52), 0 2px 10px rgba(0, 0, 0, 0.28)'};
                color: ${isLight ? '#0F172A' : '#F8FAFC'};
            }
            .apple-orb-wrap { position: relative; width: 28px; height: 28px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
            .apple-ripple { position: absolute; inset: 0; border-radius: 50%; border: 1.5px solid ${accent}; opacity: 0; animation: dd-ripple 0.85s cubic-bezier(0.16,1,0.3,1) 0.08s 1 forwards; }
            .apple-orb { position: relative; width: 28px; height: 28px; border-radius: 50%; background: linear-gradient(180deg, rgba(255,255,255,0.22), rgba(0,0,0,0.12)), ${accent}; display: flex; align-items: center; justify-content: center; overflow: hidden; }
            .apple-bars { display: flex; align-items: center; gap: 2.2px; height: 12px; transition: opacity 0.22s ease, transform 0.22s ease; }
            .apple-bar { width: 2px; border-radius: 99px; background: #FFF; height: 4px; animation: dd-wave 0.5s ease-in-out infinite alternate; }
            .apple-bar:nth-child(2) { animation-delay: 0.14s; }
            .apple-bar:nth-child(3) { animation-delay: 0.28s; }
            .apple-check { position: absolute; width: 14px; height: 14px; opacity: 0; transform: scale(0.7); transition: opacity 0.24s ease, transform 0.3s cubic-bezier(0.16,1,0.3,1); }
            .apple-check path { stroke-dasharray: 20; stroke-dashoffset: 20; transition: stroke-dashoffset 0.32s cubic-bezier(0.22,1,0.36,1) 0.06s; }
            .apple-orb.is-settled .apple-bars { opacity: 0; transform: scale(0.6); }
            .apple-orb.is-settled .apple-check { opacity: 1; transform: scale(1); }
            .apple-orb.is-settled .apple-check path { stroke-dashoffset: 0; }
            .apple-copy { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
            .apple-brand { font-size: 13px; font-weight: 650; letter-spacing: -0.02em; white-space: nowrap; }
            .apple-dot { opacity: 0.32; font-size: 12px; }
            .apple-title { font-size: 12.2px; opacity: 0.74; max-width: 200px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
            .apple-right { display: flex; align-items: center; padding-left: 9px; border-left: 1px solid ${isLight ? 'rgba(15,23,42,0.1)' : 'rgba(255,255,255,0.12)'}; height: 22px; }
            .apple-time { font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 11px; font-weight: 600; background: color-mix(in srgb, ${accent} ${isLight ? '14%' : '22%'}, transparent); padding: 3px 8px; border-radius: 99px; white-space: nowrap; }

            /* ============================================================
               2. WALKING CAT — Full-Body Cat Trotting Across Screen + Speech Bubble
               ============================================================ */
            .dd-stage.s-cat {
                top: 10px;
                opacity: 0;
                transform: translateX(calc(-50% + 220px));
                transition: opacity 0.25s ease, transform 0.95s cubic-bezier(0.22, 1, 0.36, 1);
            }
            .dd-stage.s-cat.is-visible {
                opacity: 1;
                transform: translateX(-50%);
            }
            .dd-stage.s-cat.is-leaving {
                opacity: 0;
                transform: translateX(calc(-50% - 220px));
                transition: opacity 0.32s ease, transform 0.55s cubic-bezier(0.55, 0, 1, 0.45);
            }
            .cat-scene {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                filter: drop-shadow(0 12px 22px rgba(0, 0, 0, 0.28));
            }
            .cat-walker {
                width: 78px;
                height: 58px;
                flex-shrink: 0;
                animation: cat-trot-bob 0.34s ease-in-out 0s 3;
            }
            .dd-stage.s-cat.is-leaving .cat-walker { animation: cat-trot-bob 0.22s ease-in-out infinite; }
            .cat-leg-a { transform-origin: 28px 40px; animation: cat-step-a 0.34s ease-in-out 0s 3; }
            .cat-leg-b { transform-origin: 50px 40px; animation: cat-step-b 0.34s ease-in-out 0s 3; }
            .dd-stage.s-cat.is-leaving .cat-leg-a { animation: cat-step-a 0.22s ease-in-out infinite; }
            .dd-stage.s-cat.is-leaving .cat-leg-b { animation: cat-step-b 0.22s ease-in-out infinite; }
            .cat-tail { transform-origin: 60px 30px; animation: cat-tail-swish 1.3s ease-in-out infinite; }
            .cat-eye { transform-origin: center; transform-box: fill-box; animation: dd-blink 3s ease-in-out infinite; }
            .cat-bubble {
                position: relative;
                display: inline-flex;
                align-items: center;
                gap: 8px;
                padding: 8px 13px;
                border-radius: 18px 18px 18px 6px;
                background: ${isLight ? '#FFFFFF' : '#1E2433'};
                border: 2px solid ${isLight ? '#1E293B' : '#FBBF24'};
                color: ${isLight ? '#0F172A' : '#F8FAFC'};
                box-shadow: 0 8px 20px rgba(0,0,0,0.22);
            }
            .cat-bubble::before {
                content: '';
                position: absolute;
                left: -8px;
                bottom: 10px;
                width: 11px;
                height: 11px;
                background: ${isLight ? '#FFFFFF' : '#1E2433'};
                border-left: 2px solid ${isLight ? '#1E293B' : '#FBBF24'};
                border-bottom: 2px solid ${isLight ? '#1E293B' : '#FBBF24'};
                transform: rotate(35deg);
            }
            .cat-copy { display: flex; flex-direction: column; gap: 1px; }
            .cat-brand { font-size: 12.5px; font-weight: 750; color: ${isLight ? '#D97706' : '#FBBF24'}; }
            .cat-title { font-size: 11.5px; opacity: 0.85; max-width: 190px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
            .cat-time { font-family: ui-monospace, monospace; font-size: 10.5px; font-weight: 700; padding: 2px 7px; border-radius: 99px; background: rgba(251, 191, 36, 0.18); color: ${isLight ? '#B45309' : '#FDE68A'}; }

            @keyframes cat-trot-bob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
            @keyframes cat-step-a { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(22deg); } }
            @keyframes cat-step-b { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(-22deg); } }
            @keyframes cat-tail-swish { 0%,100% { transform: rotate(-8deg); } 50% { transform: rotate(14deg); } }

            /* ============================================================
               3. HAPPY SHIBA — Full-Body Shiba Bounding In From Left
               ============================================================ */
            .dd-stage.s-shiba {
                top: 10px;
                opacity: 0;
                transform: translateX(calc(-50% - 220px));
                transition: opacity 0.25s ease, transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
            }
            .dd-stage.s-shiba.is-visible { opacity: 1; transform: translateX(-50%); }
            .dd-stage.s-shiba.is-leaving { opacity: 0; transform: translateX(calc(-50% + 220px)); transition: opacity 0.3s ease, transform 0.52s ease-in; }
            .shiba-scene { display: inline-flex; align-items: center; gap: 6px; filter: drop-shadow(0 12px 22px rgba(0,0,0,0.28)); }
            .shiba-walker { width: 82px; height: 58px; flex-shrink: 0; animation: cat-trot-bob 0.32s ease-in-out 0s 3; }
            .shiba-tail { transform-origin: 18px 28px; animation: shiba-wag 0.22s ease-in-out infinite alternate; }
            .shiba-tongue { transform-origin: 64px 27px; animation: shiba-pant 0.38s ease-in-out infinite alternate; }
            .shiba-bubble {
                position: relative; display: inline-flex; align-items: center; gap: 8px;
                padding: 8px 13px; border-radius: 18px 18px 18px 6px;
                background: ${isLight ? '#FFF7ED' : '#241B17'};
                border: 2px solid #FB923C;
                color: ${isLight ? '#1C1917' : '#FFF7ED'};
                box-shadow: 0 8px 20px rgba(0,0,0,0.22);
            }
            .shiba-brand { font-size: 12.5px; font-weight: 750; color: ${isLight ? '#EA580C' : '#FDBA74'}; }
            .shiba-time { font-family: ui-monospace, monospace; font-size: 10.5px; font-weight: 700; padding: 2px 7px; border-radius: 99px; background: rgba(251,146,60,0.2); color: ${isLight ? '#C2410C' : '#FED7AA'}; }
            @keyframes shiba-wag { 0% { transform: rotate(-16deg); } 100% { transform: rotate(16deg); } }
            @keyframes shiba-pant { 0% { transform: scaleY(0.8); } 100% { transform: scaleY(1.25); } }

            /* ============================================================
               4. FLOATING GHOST — Zero Box! Drifting Translucent Spirit + Whisper Text
               ============================================================ */
            .dd-stage.s-ghost {
                top: 12px;
                opacity: 0;
                transform: translateX(-50%) translateY(-28px) scale(0.85);
                filter: blur(8px);
                transition: opacity 0.45s ease, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), filter 0.45s ease;
            }
            .dd-stage.s-ghost.is-visible { opacity: 1; transform: translateX(-50%) translateY(0) scale(1); filter: blur(0); }
            .dd-stage.s-ghost.is-leaving { opacity: 0; transform: translateX(-50%) translateY(-34px) scale(0.9); filter: blur(10px); transition: all 0.35s ease; }

            .ghost-scene {
                display: inline-flex;
                align-items: center;
                gap: 10px;
                padding: 4px 10px;
                animation: ghost-drift 2.6s ease-in-out infinite;
            }
            .ghost-spirit {
                width: 48px;
                height: 52px;
                flex-shrink: 0;
                filter: drop-shadow(0 0 14px rgba(167, 139, 250, 0.72));
                animation: ghost-sway 2.1s ease-in-out infinite;
            }
            .ghost-whisper {
                display: inline-flex;
                align-items: center;
                gap: 9px;
                padding: 7px 14px;
                border-radius: 999px;
                background: radial-gradient(circle at 20% 50%, rgba(139, 92, 246, 0.34), rgba(24, 16, 48, 0.72));
                -webkit-backdrop-filter: blur(14px);
                backdrop-filter: blur(14px);
                box-shadow: 0 0 28px rgba(139, 92, 246, 0.38), 0 10px 24px rgba(0,0,0,0.28);
                color: #F5F3FF;
            }
            .ghost-brand { font-size: 13px; font-weight: 700; color: #DDD6FE; text-shadow: 0 0 10px rgba(196,181,253,0.6); }
            .ghost-title { font-size: 12px; color: rgba(245,243,255,0.86); max-width: 190px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
            .ghost-time { font-family: ui-monospace, monospace; font-size: 11px; color: #C4B5FD; font-weight: 600; }
            @keyframes ghost-drift { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-7px); } }
            @keyframes ghost-sway { 0%,100% { transform: rotate(-5deg); } 50% { transform: rotate(5deg); } }

            /* ============================================================
               5. COMIC BURST — Jagged Pop-Art Starburst + Tilted Speech Panel
               ============================================================ */
            .dd-stage.s-cartoon {
                top: 10px;
                opacity: 0;
                transform: translateX(-50%) scale(0.35) rotate(-10deg);
                transition: opacity 0.16s ease, transform 0.42s cubic-bezier(0.34, 1.65, 0.64, 1);
            }
            .dd-stage.s-cartoon.is-visible { opacity: 1; transform: translateX(-50%) scale(1) rotate(-1.5deg); }
            .dd-stage.s-cartoon.is-leaving { opacity: 0; transform: translateX(-50%) scale(0.5) rotate(8deg); transition: all 0.2s ease; }

            .comic-scene { display: inline-flex; align-items: center; }
            .comic-pow {
                position: relative;
                width: 62px;
                height: 58px;
                margin-right: -14px;
                z-index: 2;
                flex-shrink: 0;
                animation: comic-shake 0.55s ease-in-out 0.12s 2;
            }
            .comic-card {
                display: inline-flex;
                align-items: center;
                gap: 9px;
                padding: 9px 14px 9px 22px;
                background: #FACC15;
                border: 3px solid #111827;
                box-shadow: 5px 5px 0 #111827;
                color: #111827;
                transform: skewX(-6deg);
            }
            .comic-inner { display: inline-flex; align-items: center; gap: 9px; transform: skewX(6deg); }
            .comic-brand { font-size: 13.5px; font-weight: 900; text-transform: uppercase; letter-spacing: -0.02em; color: #111827; }
            .comic-title { font-size: 12px; font-weight: 700; color: #1F2937; max-width: 185px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
            .comic-time { font-family: ui-monospace, monospace; font-size: 11px; font-weight: 900; background: #FFF; border: 2px solid #111827; padding: 2px 7px; box-shadow: 2px 2px 0 #111827; }
            .dd-stage.s-cartoon .dd-btn-open { background: #EF4444; color: #FFF; border: 2px solid #111827; box-shadow: 2px 2px 0 #111827; border-radius: 4px; }
            .dd-stage.s-cartoon .dd-btn-ico { background: #FFF; color: #111827; border: 2px solid #111827; border-radius: 4px; }
            @keyframes comic-shake { 0%,100% { transform: rotate(-4deg) scale(1); } 50% { transform: rotate(7deg) scale(1.14); } }

            /* ============================================================
               6. EMOJI BURST — Frameless Giant Bouncing Emoji + 360° Confetti
               ============================================================ */
            .dd-stage.s-emoji {
                top: 10px;
                opacity: 0;
                transform: translateX(-50%) translateY(-30px) scale(0.6);
                transition: opacity 0.2s ease, transform 0.52s cubic-bezier(0.34, 1.56, 0.64, 1);
            }
            .dd-stage.s-emoji.is-visible { opacity: 1; transform: translateX(-50%) translateY(0) scale(1); }
            .dd-stage.s-emoji.is-leaving { opacity: 0; transform: translateX(-50%) translateY(-20px) scale(0.8); transition: all 0.22s ease; }

            .emoji-scene {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 4px;
            }
            .emoji-hero-wrap {
                position: relative;
                width: 44px;
                height: 44px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .emoji-hero {
                font-size: 34px;
                line-height: 1;
                filter: drop-shadow(0 6px 14px rgba(0,0,0,0.26));
                animation: emoji-bounce 0.7s cubic-bezier(0.34,1.56,0.64,1) 0.1s 2;
            }
            .confetti {
                position: absolute;
                font-size: 11px;
                font-weight: 900;
                opacity: 0;
                pointer-events: none;
                animation: confetti-pop 1s cubic-bezier(0.16, 1, 0.3, 1) 0.12s forwards;
            }
            .emoji-caption {
                display: inline-flex;
                align-items: center;
                gap: 8px;
                padding: 5px 13px;
                border-radius: 999px;
                background: ${isLight ? 'rgba(255,255,255,0.92)' : 'rgba(18,22,34,0.88)'};
                -webkit-backdrop-filter: blur(18px);
                backdrop-filter: blur(18px);
                box-shadow: 0 10px 26px rgba(0,0,0,0.22);
                color: ${isLight ? '#0F172A' : '#F8FAFC'};
                font-size: 12px;
                font-weight: 600;
            }
            .emoji-time { font-family: ui-monospace, monospace; font-size: 10.8px; color: #EC4899; font-weight: 700; }
            @keyframes emoji-bounce { 0%,100% { transform: scale(1) rotate(0deg); } 40% { transform: scale(1.32) rotate(-12deg); } 75% { transform: scale(0.95) rotate(10deg); } }
            @keyframes confetti-pop {
                0% { opacity: 1; transform: translate(0,0) scale(0.4) rotate(0deg); }
                70% { opacity: 1; }
                100% { opacity: 0; transform: translate(var(--x), var(--y)) scale(1.1) rotate(140deg); }
            }

            /* ============================================================
               7. RETRO QUEST — Authentic 8-Bit RPG Achievement Dialogue Box
               ============================================================ */
            .dd-stage.s-arcade {
                top: 14px;
                opacity: 0;
                transform: translateX(-50%) rotateX(-80deg);
                transform-origin: top center;
                transition: opacity 0.2s ease, transform 0.48s cubic-bezier(0.2, 1.25, 0.32, 1);
            }
            .dd-stage.s-arcade.is-visible { opacity: 1; transform: translateX(-50%) rotateX(0deg); }
            .dd-stage.s-arcade.is-leaving { opacity: 0; transform: translateX(-50%) translateY(-16px); transition: all 0.18s ease; }

            .arcade-box {
                display: inline-flex;
                align-items: center;
                gap: 11px;
                padding: 9px 14px;
                background: #090D1C;
                border: 3px solid #F8FAFC;
                box-shadow: 0 0 0 3px #090D1C, 0 0 0 5px #38BDF8, 0 14px 32px rgba(0,0,0,0.65);
                font-family: ui-monospace, "SF Mono", "JetBrains Mono", Consolas, monospace;
                color: #F8FAFC;
            }
            .arcade-trophy { width: 28px; height: 28px; flex-shrink: 0; animation: pixel-hop 0.6s steps(2,end) infinite; }
            .arcade-text { display: flex; flex-direction: column; gap: 2px; }
            .arcade-kicker { font-size: 9.5px; font-weight: 800; letter-spacing: 0.08em; color: #FACC15; }
            .arcade-line { font-size: 12px; font-weight: 700; color: #F8FAFC; max-width: 215px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
            .arcade-cursor { color: #38BDF8; animation: dd-blink-step 0.7s steps(2,end) infinite; margin-right: 4px; }
            .arcade-time { font-size: 11px; font-weight: 800; color: #34D399; padding: 3px 7px; border: 1px solid #34D399; }
            .dd-stage.s-arcade .dd-btn-open { background: #FACC15; color: #090D1C; border-radius: 2px; }
            .dd-stage.s-arcade .dd-btn-ico { border-radius: 2px; background: rgba(255,255,255,0.12); color: #FFF; }
            @keyframes pixel-hop { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }

            /* ============================================================
               8. MATRIX TERMINAL — Digital Rain Curtain + Hacker Telemetry
               ============================================================ */
            .dd-stage.s-matrix {
                top: 14px;
                opacity: 0;
                transform: translateX(-50%) scaleY(0.15);
                filter: blur(4px);
                transition: opacity 0.24s ease, transform 0.36s cubic-bezier(0.16,1,0.3,1), filter 0.24s ease;
            }
            .dd-stage.s-matrix.is-visible { opacity: 1; transform: translateX(-50%) scaleY(1); filter: blur(0); }
            .dd-stage.s-matrix.is-leaving { opacity: 0; transform: translateX(-50%) scaleY(0.1); transition: all 0.2s ease; }

            .matrix-slab {
                position: relative;
                display: inline-flex;
                align-items: center;
                gap: 10px;
                padding: 10px 14px;
                background: rgba(2, 10, 4, 0.94);
                border-top: 2px solid #22C55E;
                border-bottom: 1px solid rgba(34, 197, 94, 0.45);
                box-shadow: 0 0 28px rgba(34, 197, 94, 0.28), 0 14px 36px rgba(0,0,0,0.7);
                font-family: ui-monospace, "SF Mono", "JetBrains Mono", Consolas, monospace;
                color: #4ADE80;
                overflow: hidden;
            }
            .matrix-rain { position: absolute; inset: 0; opacity: 0.28; pointer-events: none; overflow: hidden; }
            .matrix-col { position: absolute; top: -120%; font-size: 9px; line-height: 1.05; color: #22C55E; writing-mode: vertical-rl; text-orientation: upright; animation: matrix-fall linear infinite; }
            .matrix-fg { position: relative; z-index: 2; display: inline-flex; align-items: center; gap: 10px; }
            .matrix-cmd { font-size: 12px; font-weight: 700; text-shadow: 0 0 8px rgba(74, 222, 128, 0.6); white-space: nowrap; }
            .matrix-msg { font-size: 11.5px; color: #BBF7D0; max-width: 185px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
            .matrix-cur { display: inline-block; width: 7px; height: 12px; background: #4ADE80; vertical-align: -1px; margin-left: 3px; animation: dd-blink-step 0.75s steps(2,end) infinite; }
            .matrix-time { font-size: 11px; color: #86EFAC; }
            .dd-stage.s-matrix .dd-btn-open { background: #22C55E; color: #020A04; border-radius: 2px; }
            .dd-stage.s-matrix .dd-btn-ico { background: rgba(34,197,94,0.18); color: #86EFAC; border-radius: 2px; }
            @keyframes matrix-fall { 0% { transform: translateY(0); } 100% { transform: translateY(260%); } }

            /* ============================================================
               9. SCI-FI HOLO — Chamfered Angled Hologram Wing
               ============================================================ */
            .dd-stage.s-cyber {
                top: 14px;
                opacity: 0;
                transform: translateX(-50%) rotateX(-70deg) scale(0.9);
                transform-origin: top center;
                transition: opacity 0.24s ease, transform 0.48s cubic-bezier(0.2, 1.2, 0.32, 1);
            }
            .dd-stage.s-cyber.is-visible { opacity: 1; transform: translateX(-50%) rotateX(0deg) scale(1); }
            .dd-stage.s-cyber.is-leaving { opacity: 0; transform: translateX(-50%) translateY(-16px) scale(0.92); transition: all 0.2s ease; }

            .holo-wing {
                position: relative;
                display: inline-flex;
                align-items: center;
                gap: 11px;
                padding: 10px 18px;
                background: rgba(7, 13, 25, 0.90);
                -webkit-backdrop-filter: blur(18px);
                backdrop-filter: blur(18px);
                clip-path: polygon(12px 0, 100% 0, calc(100% - 12px) 100%, 0 100%);
                border-top: 2px solid ${accent};
                border-bottom: 1px solid color-mix(in srgb, ${accent} 55%, transparent);
                box-shadow: 0 0 28px color-mix(in srgb, ${accent} 34%, transparent);
                color: #F8FAFC;
                overflow: hidden;
            }
            .holo-wing::after {
                content: '';
                position: absolute;
                top: 0; left: -60%; width: 42%; height: 100%;
                background: linear-gradient(90deg, transparent, color-mix(in srgb, ${accent} 32%, transparent), transparent);
                transform: skewX(-24deg);
                animation: holo-sweep 1.9s ease-in-out 0.15s 2;
                pointer-events: none;
            }
            .holo-pulse { width: 9px; height: 9px; border-radius: 50%; background: ${accent}; box-shadow: 0 0 12px ${accent}; animation: dd-pulse 1s ease-in-out infinite; flex-shrink: 0; }
            .holo-brand { font-size: 12.5px; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; color: #FFFFFF; }
            .holo-title { font-size: 11.8px; color: rgba(203,213,225,0.85); max-width: 195px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
            .holo-time { font-family: ui-monospace, monospace; font-size: 11px; font-weight: 700; color: ${accent}; }
            @keyframes holo-sweep { 0% { left: -60%; } 100% { left: 135%; } }

            /* ============================================================
               10. ROCKET LAUNCH — Blasting Rocket + Glowing Contrail Ribbon
               ============================================================ */
            .dd-stage.s-rocket {
                top: 12px;
                opacity: 0;
                transform: translateX(calc(-50% - 280px)) rotate(-6deg);
                transition: opacity 0.2s ease, transform 0.72s cubic-bezier(0.16, 1, 0.3, 1);
            }
            .dd-stage.s-rocket.is-visible { opacity: 1; transform: translateX(-50%) rotate(0deg); }
            .dd-stage.s-rocket.is-leaving { opacity: 0; transform: translateX(calc(-50% + 320px)) translateY(-18px) rotate(-8deg); transition: opacity 0.25s ease, transform 0.42s ease-in; }
            .rocket-scene { display: inline-flex; align-items: center; gap: 0; filter: drop-shadow(0 12px 24px rgba(0,0,0,0.32)); }
            .rocket-trail {
                display: inline-flex; align-items: center; gap: 9px;
                padding: 8px 16px 8px 14px;
                border-radius: 999px 6px 6px 999px;
                background: linear-gradient(90deg, rgba(249,115,22,0.18), rgba(15,23,42,0.92) 22%);
                border: 1px solid rgba(251,146,60,0.45);
                border-right: none;
                color: #F8FAFC;
                margin-right: -8px;
            }
            .rocket-brand { font-size: 12.8px; font-weight: 750; color: #FDBA74; }
            .rocket-title { font-size: 11.8px; color: rgba(241,245,249,0.86); max-width: 190px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
            .rocket-time { font-family: ui-monospace, monospace; font-size: 10.8px; font-weight: 700; color: #FDE047; }
            .rocket-ship { width: 64px; height: 42px; flex-shrink: 0; z-index: 2; animation: rocket-rumble 0.22s ease-in-out infinite; }
            .rocket-flame { transform-origin: 18px 21px; animation: flame-flicker 0.16s ease-in-out infinite alternate; }
            @keyframes rocket-rumble { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-1.8px); } }
            @keyframes flame-flicker { 0% { transform: scaleX(0.78) scaleY(0.9); opacity: 0.85; } 100% { transform: scaleX(1.22) scaleY(1.1); opacity: 1; } }

            /* ============================================================
               11. UFO BEAM — Hovering Saucer + Glowing Tractor Beam
               ============================================================ */
            .dd-stage.s-ufo {
                top: 8px;
                opacity: 0;
                transform: translateX(-50%) translateY(-40px) scale(0.75);
                transition: opacity 0.28s ease, transform 0.58s cubic-bezier(0.22, 1, 0.36, 1);
            }
            .dd-stage.s-ufo.is-visible { opacity: 1; transform: translateX(-50%) translateY(0) scale(1); }
            .dd-stage.s-ufo.is-leaving { opacity: 0; transform: translateX(calc(-50% + 180px)) translateY(-50px) scale(0.5); transition: all 0.34s ease-in; }
            .ufo-scene { display: flex; flex-direction: column; align-items: center; }
            .ufo-saucer { width: 66px; height: 28px; z-index: 2; animation: ufo-hover 1.7s ease-in-out infinite; filter: drop-shadow(0 0 12px rgba(34,211,238,0.6)); }
            .ufo-beam-box {
                position: relative;
                margin-top: -4px;
                display: inline-flex; align-items: center; gap: 9px;
                padding: 8px 16px;
                border-radius: 14px;
                background: linear-gradient(180deg, rgba(34,211,238,0.28) 0%, rgba(10,18,34,0.92) 48%);
                border: 1px solid rgba(34,211,238,0.52);
                box-shadow: 0 0 26px rgba(34,211,238,0.32), 0 12px 28px rgba(0,0,0,0.45);
                color: #ECFEFF;
            }
            .ufo-brand { font-size: 12.6px; font-weight: 750; color: #67E8F9; }
            .ufo-title { font-size: 11.8px; color: rgba(236,254,255,0.88); max-width: 195px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
            .ufo-time { font-family: ui-monospace, monospace; font-size: 10.8px; font-weight: 700; color: #A5F3FC; }
            @keyframes ufo-hover { 0%,100% { transform: translateY(0) rotate(-3deg); } 50% { transform: translateY(-4px) rotate(3deg); } }

            /* ============================================================
               12. VINYL SPIN — Spinning Studio Record Peeking Out of Sleeve
               ============================================================ */
            .dd-stage.s-vinyl {
                top: 12px;
                opacity: 0;
                transform: translateX(-50%) translateY(-22px) scale(0.9);
                transition: opacity 0.25s ease, transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
            }
            .dd-stage.s-vinyl.is-visible { opacity: 1; transform: translateX(-50%) translateY(0) scale(1); }
            .dd-stage.s-vinyl.is-leaving { opacity: 0; transform: translateX(-50%) translateY(-16px) scale(0.92); transition: all 0.2s ease; }
            .vinyl-scene { display: inline-flex; align-items: center; filter: drop-shadow(0 14px 30px rgba(0,0,0,0.42)); }
            .vinyl-disc {
                width: 46px; height: 46px; margin-right: -18px; z-index: 1; flex-shrink: 0;
                animation: vinyl-spin 2.2s linear infinite;
            }
            .vinyl-sleeve {
                position: relative; z-index: 2;
                display: inline-flex; align-items: center; gap: 10px;
                height: 46px; padding: 0 14px 0 16px;
                border-radius: 6px 10px 10px 6px;
                background: ${isLight ? '#FFFFFF' : '#131722'};
                border: 1px solid ${isLight ? 'rgba(15,23,42,0.14)' : 'rgba(255,255,255,0.14)'};
                border-left: 3px solid ${accent};
                color: ${isLight ? '#0F172A' : '#F8FAFC'};
            }
            .vinyl-brand { font-size: 12.8px; font-weight: 700; letter-spacing: -0.02em; }
            .vinyl-title { font-size: 11.8px; opacity: 0.72; max-width: 190px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
            .vinyl-time { font-family: ui-monospace, monospace; font-size: 10.8px; font-weight: 700; color: ${accent}; }
            @keyframes vinyl-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

            /* ============================================================
               13. PAPER PLANE — Origami Glider Swooping In With Dashed Trail
               ============================================================ */
            .dd-stage.s-paperplane {
                top: 12px;
                opacity: 0;
                transform: translateX(calc(-50% - 240px)) translateY(22px) rotate(-14deg);
                transition: opacity 0.28s ease, transform 0.78s cubic-bezier(0.22, 1, 0.36, 1);
            }
            .dd-stage.s-paperplane.is-visible { opacity: 1; transform: translateX(-50%) translateY(0) rotate(0deg); }
            .dd-stage.s-paperplane.is-leaving { opacity: 0; transform: translateX(calc(-50% + 260px)) translateY(-28px) rotate(-16deg); transition: opacity 0.28s ease, transform 0.48s ease-in; }
            .plane-scene { display: inline-flex; align-items: center; gap: 8px; filter: drop-shadow(0 12px 24px rgba(15,23,42,0.22)); }
            .plane-note {
                display: inline-flex; align-items: center; gap: 9px;
                padding: 8px 14px;
                border-radius: 12px;
                background: ${isLight ? 'rgba(255,255,255,0.96)' : 'rgba(24,30,44,0.94)'};
                border: 1.5px dashed ${isLight ? 'rgba(56,189,248,0.65)' : 'rgba(125,211,252,0.52)'};
                color: ${isLight ? '#0F172A' : '#F8FAFC'};
            }
            .plane-svg { width: 42px; height: 34px; flex-shrink: 0; animation: plane-glide 2s ease-in-out infinite; }
            .plane-brand { font-size: 12.8px; font-weight: 700; color: ${isLight ? '#0284C7' : '#7DD3FC'}; }
            .plane-title { font-size: 11.8px; opacity: 0.8; max-width: 190px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
            .plane-time { font-family: ui-monospace, monospace; font-size: 10.8px; font-weight: 700; color: ${isLight ? '#0369A1' : '#BAE6FD'}; }
            @keyframes plane-glide { 0%,100% { transform: translateY(0) rotate(-4deg); } 50% { transform: translateY(-4px) rotate(4deg); } }

            /* Shared keyframes */
            @keyframes dd-wave { 0% { height: 4px; opacity: 0.7; } 100% { height: 13px; opacity: 1; } }
            @keyframes dd-ripple { 0% { transform: scale(1); opacity: 0.75; } 100% { transform: scale(1.75); opacity: 0; } }
            @keyframes dd-blink { 0%, 44%, 52%, 100% { transform: scaleY(1); } 48% { transform: scaleY(0.1); } }
            @keyframes dd-blink-step { 0%,100% { opacity: 1; } 50% { opacity: 0; } }
            @keyframes dd-pulse { 0%,100% { transform: scale(0.85); opacity: 0.7; } 50% { transform: scale(1.25); opacity: 1; } }
        `;
        shadow.appendChild(style);

        const stage = document.createElement('div');
        stage.className = `dd-stage s-${styleId}`;

        // TrustedTypes-safe pure-DOM SVG helper (zero innerHTML so Google/YouTube CSP never blocks it)
        const SVG_NS = 'http://www.w3.org/2000/svg';
        const mkSvg = (tag, attrs = {}, kids = []) => {
            const el = document.createElementNS(SVG_NS, tag);
            for (const [k, v] of Object.entries(attrs)) {
                if (k === 'text') el.textContent = String(v);
                else el.setAttribute(k, String(v));
            }
            for (const c of kids) {
                if (c) el.appendChild(c);
            }
            return el;
        };

        // Helper to build the hover controls (Open ↗, Mute, Close)
        const buildHoverBar = () => {
            const bar = document.createElement('div');
            bar.className = 'dd-hover-bar';

            const openBtn = document.createElement('button');
            openBtn.type = 'button';
            openBtn.className = 'dd-btn-open';
            openBtn.textContent = 'Open ↗';
            openBtn.addEventListener('click', (e) => { e.stopPropagation(); openSourceTab(); });
            bar.appendChild(openBtn);

            if (bannerPayload.sourceTabId) {
                const muteBtn = document.createElement('button');
                muteBtn.type = 'button';
                muteBtn.className = 'dd-btn-ico';
                muteBtn.title = 'Mute this tab';
                muteBtn.appendChild(mkSvg('svg', {
                    width: '11', height: '11', viewBox: '0 0 16 16', fill: 'none',
                    stroke: 'currentColor', 'stroke-width': '1.6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
                }, [
                    mkSvg('path', { d: 'M9.7 13a1.9 1.9 0 0 1-3.4 0' }),
                    mkSvg('path', { d: 'M5.6 5.6A3.8 3.8 0 0 1 11.8 8v1.6l.9 1.2H3.3l.9-1.2V8' }),
                    mkSvg('path', { d: 'M2.2 2.2l11.6 11.6' })
                ]));
                muteBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    dismissBanner();
                    try {
                        if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.sendMessage) {
                            chrome.runtime.sendMessage({ type: 'MUTE_AI_TAB', tabId: bannerPayload.sourceTabId });
                        }
                    } catch (err) {}
                });
                bar.appendChild(muteBtn);
            }

            const closeBtn = document.createElement('button');
            closeBtn.type = 'button';
            closeBtn.className = 'dd-btn-ico';
            closeBtn.title = 'Dismiss';
            closeBtn.appendChild(mkSvg('svg', {
                width: '10', height: '10', viewBox: '0 0 16 16', fill: 'none',
                stroke: 'currentColor', 'stroke-width': '1.8', 'stroke-linecap': 'round'
            }, [
                mkSvg('path', { d: 'M4 4l8 8M12 4l-8 8' })
            ]));
            closeBtn.addEventListener('click', (e) => { e.stopPropagation(); dismissBanner(); });
            bar.appendChild(closeBtn);
            return bar;
        };

        let remainingMs = DURATION_MS;
        let startedAt = 0;
        let dismissTimer = null;
        let dismissed = false;

        const dismissBanner = () => {
            if (dismissed) return;
            dismissed = true;
            if (dismissTimer) clearTimeout(dismissTimer);
            stage.classList.remove('is-visible');
            stage.classList.add('is-leaving');
            setTimeout(() => { if (host.parentNode) host.remove(); }, 520);
        };

        const startCountdown = () => {
            if (dismissed) return;
            startedAt = Date.now();
            dismissTimer = setTimeout(dismissBanner, remainingMs);
        };

        const pauseCountdown = () => {
            if (dismissed || !dismissTimer) return;
            clearTimeout(dismissTimer);
            dismissTimer = null;
            remainingMs = Math.max(400, remainingMs - (Date.now() - startedAt));
        };

        const openSourceTab = () => {
            dismissBanner();
            try {
                if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.sendMessage && bannerPayload.sourceTabId) {
                    chrome.runtime.sendMessage({
                        type: 'FOCUS_AI_TAB',
                        tabId: bannerPayload.sourceTabId,
                        windowId: bannerPayload.sourceWindowId
                    });
                }
            } catch (err) {}
        };

        let appleOrb = null;

        // Build bespoke DOM for each style (100% TrustedTypes-safe, zero innerHTML)
        if (styleId === 'cat') {
            const scene = document.createElement('div');
            scene.className = 'cat-scene';

            const catWrap = document.createElement('div');
            catWrap.className = 'cat-walker';
            catWrap.appendChild(mkSvg('svg', { viewBox: '0 0 84 62', width: '78', height: '58', fill: 'none', 'aria-hidden': 'true' }, [
                mkSvg('path', { class: 'cat-tail', d: 'M60 32 Q76 26 74 12 Q73 7 69 9', stroke: '#F59E0B', 'stroke-width': '5.5', 'stroke-linecap': 'round' }),
                mkSvg('path', { class: 'cat-tail', d: 'M60 32 Q76 26 74 12 Q73 7 69 9', stroke: '#1E293B', 'stroke-width': '1.6', 'stroke-linecap': 'round', opacity: '0.35' }),
                mkSvg('rect', { class: 'cat-leg-b', x: '48', y: '38', width: '6.5', height: '16', rx: '3.2', fill: '#D97706', stroke: '#1E293B', 'stroke-width': '1.6' }),
                mkSvg('rect', { class: 'cat-leg-a', x: '26', y: '38', width: '6.5', height: '16', rx: '3.2', fill: '#D97706', stroke: '#1E293B', 'stroke-width': '1.6' }),
                mkSvg('ellipse', { cx: '43', cy: '34', rx: '20', ry: '11.5', fill: '#FBBF24', stroke: '#1E293B', 'stroke-width': '2' }),
                mkSvg('path', { d: 'M36 24 L38 29 M44 23 L45 29 M51 24 L51 29', stroke: '#D97706', 'stroke-width': '2.2', 'stroke-linecap': 'round' }),
                mkSvg('rect', { class: 'cat-leg-a', x: '52', y: '39', width: '6.5', height: '16', rx: '3.2', fill: '#FBBF24', stroke: '#1E293B', 'stroke-width': '1.6' }),
                mkSvg('rect', { class: 'cat-leg-b', x: '29', y: '39', width: '6.5', height: '16', rx: '3.2', fill: '#FBBF24', stroke: '#1E293B', 'stroke-width': '1.6' }),
                mkSvg('path', { d: 'M13 18 L12 6 L22 13 Z', fill: '#F59E0B', stroke: '#1E293B', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                mkSvg('path', { d: 'M29 14 L34 5 L36 16 Z', fill: '#F59E0B', stroke: '#1E293B', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                mkSvg('circle', { cx: '24', cy: '23', r: '12.5', fill: '#FBBF24', stroke: '#1E293B', 'stroke-width': '2' }),
                mkSvg('circle', { class: 'cat-eye', cx: '19', cy: '22', r: '2.2', fill: '#111827' }),
                mkSvg('circle', { class: 'cat-eye', cx: '28', cy: '22', r: '2.2', fill: '#111827' }),
                mkSvg('path', { d: 'M22 25 L25 25 L23.5 27 Z', fill: '#FB7185' }),
                mkSvg('path', { d: 'M21 28 Q23.5 30 26 28', stroke: '#1E293B', 'stroke-width': '1.4', 'stroke-linecap': 'round' }),
                mkSvg('path', { d: 'M8 23 L14 24 M8 26 L14 26 M33 23 L38 24 M33 26 L38 26', stroke: '#1E293B', 'stroke-width': '1.2', 'stroke-linecap': 'round' })
            ]));

            const bubble = document.createElement('div');
            bubble.className = 'cat-bubble';
            const copy = document.createElement('div');
            copy.className = 'cat-copy';
            const br = document.createElement('span'); br.className = 'cat-brand'; br.textContent = `${platformText} · Meow!`;
            const ti = document.createElement('span'); ti.className = 'cat-title'; ti.textContent = titleText;
            copy.append(br, ti);
            const tm = document.createElement('span'); tm.className = 'cat-time dd-idle-meta'; tm.textContent = secText;
            bubble.append(copy, tm, buildHoverBar());

            scene.append(catWrap, bubble);
            stage.appendChild(scene);
        } else if (styleId === 'shiba') {
            const scene = document.createElement('div');
            scene.className = 'shiba-scene';

            const shibaWrap = document.createElement('div');
            shibaWrap.className = 'shiba-walker';
            shibaWrap.appendChild(mkSvg('svg', { viewBox: '0 0 86 62', width: '82', height: '58', fill: 'none', 'aria-hidden': 'true' }, [
                mkSvg('path', { class: 'shiba-tail', d: 'M20 30 Q8 22 14 13 Q20 9 23 17', stroke: '#EA580C', 'stroke-width': '5.5', 'stroke-linecap': 'round' }),
                mkSvg('rect', { class: 'cat-leg-b', x: '24', y: '38', width: '6.5', height: '16', rx: '3.2', fill: '#EA580C', stroke: '#1E293B', 'stroke-width': '1.6' }),
                mkSvg('rect', { class: 'cat-leg-a', x: '50', y: '38', width: '6.5', height: '16', rx: '3.2', fill: '#EA580C', stroke: '#1E293B', 'stroke-width': '1.6' }),
                mkSvg('ellipse', { cx: '42', cy: '34', rx: '20', ry: '12', fill: '#FB923C', stroke: '#1E293B', 'stroke-width': '2' }),
                mkSvg('ellipse', { cx: '44', cy: '39', rx: '14', ry: '6', fill: '#FFF7ED' }),
                mkSvg('rect', { class: 'cat-leg-a', x: '29', y: '39', width: '6.5', height: '16', rx: '3.2', fill: '#FFF7ED', stroke: '#1E293B', 'stroke-width': '1.6' }),
                mkSvg('rect', { class: 'cat-leg-b', x: '54', y: '39', width: '6.5', height: '16', rx: '3.2', fill: '#FFF7ED', stroke: '#1E293B', 'stroke-width': '1.6' }),
                mkSvg('path', { d: 'M51 15 L53 4 L62 12 Z', fill: '#EA580C', stroke: '#1E293B', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                mkSvg('path', { d: 'M68 15 L75 5 L76 18 Z', fill: '#EA580C', stroke: '#1E293B', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                mkSvg('circle', { cx: '64', cy: '23', r: '13', fill: '#FB923C', stroke: '#1E293B', 'stroke-width': '2' }),
                mkSvg('path', { d: 'M54 26 Q64 21 75 26 Q71 35 64 35 Q57 35 54 26 Z', fill: '#FFF7ED' }),
                mkSvg('circle', { class: 'cat-eye', cx: '60', cy: '21', r: '2.2', fill: '#111827' }),
                mkSvg('circle', { class: 'cat-eye', cx: '69', cy: '21', r: '2.2', fill: '#111827' }),
                mkSvg('ellipse', { cx: '65', cy: '25', rx: '2.8', ry: '1.9', fill: '#1E293B' }),
                mkSvg('path', { class: 'shiba-tongue', d: 'M62.5 27.5 Q65 33 67.5 27.5 Z', fill: '#FB7185', stroke: '#1E293B', 'stroke-width': '1.1' })
            ]));

            const bubble = document.createElement('div');
            bubble.className = 'shiba-bubble';
            const copy = document.createElement('div');
            copy.className = 'cat-copy';
            const br = document.createElement('span'); br.className = 'shiba-brand'; br.textContent = `${platformText} · Woof!`;
            const ti = document.createElement('span'); ti.className = 'cat-title'; ti.textContent = titleText;
            copy.append(br, ti);
            const tm = document.createElement('span'); tm.className = 'shiba-time dd-idle-meta'; tm.textContent = secText;
            bubble.append(copy, tm, buildHoverBar());

            scene.append(shibaWrap, bubble);
            stage.appendChild(scene);
        } else if (styleId === 'ghost') {
            const scene = document.createElement('div');
            scene.className = 'ghost-scene';

            const spirit = document.createElement('div');
            spirit.className = 'ghost-spirit';
            spirit.appendChild(mkSvg('svg', { viewBox: '0 0 48 52', width: '48', height: '52', fill: 'none', 'aria-hidden': 'true' }, [
                mkSvg('path', { d: 'M24 4 C13 4 7 12 7 23 V44 L13 39 L18.5 44.5 L24 39 L29.5 44.5 L35 39 L41 44 V23 C41 12 35 4 24 4 Z', fill: 'rgba(245, 243, 255, 0.94)', stroke: '#A78BFA', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
                mkSvg('circle', { cx: '18.5', cy: '21', r: '2.8', fill: '#1E1B4B' }),
                mkSvg('circle', { cx: '29.5', cy: '21', r: '2.8', fill: '#1E1B4B' }),
                mkSvg('ellipse', { cx: '14.5', cy: '25.5', rx: '2.6', ry: '1.5', fill: '#F472B6', opacity: '0.7' }),
                mkSvg('ellipse', { cx: '33.5', cy: '25.5', rx: '2.6', ry: '1.5', fill: '#F472B6', opacity: '0.7' }),
                mkSvg('path', { d: 'M21 26.5 Q24 29.8 27 26.5', stroke: '#1E1B4B', 'stroke-width': '1.8', 'stroke-linecap': 'round' })
            ]));

            const whisper = document.createElement('div');
            whisper.className = 'ghost-whisper';
            const br = document.createElement('span'); br.className = 'ghost-brand'; br.textContent = platformText;
            const ti = document.createElement('span'); ti.className = 'ghost-title'; ti.textContent = titleText;
            const tm = document.createElement('span'); tm.className = 'ghost-time dd-idle-meta'; tm.textContent = secText;
            whisper.append(br, ti, tm, buildHoverBar());

            scene.append(spirit, whisper);
            stage.appendChild(scene);
        } else if (styleId === 'cartoon') {
            const scene = document.createElement('div');
            scene.className = 'comic-scene';

            const pow = document.createElement('div');
            pow.className = 'comic-pow';
            pow.appendChild(mkSvg('svg', { viewBox: '0 0 64 60', width: '62', height: '58', fill: 'none', 'aria-hidden': 'true' }, [
                mkSvg('path', { d: 'M32 3 L38 15 L52 7 L46 21 L61 23 L48 33 L58 46 L42 43 L38 57 L29 45 L16 55 L19 40 L4 39 L16 29 L6 16 L21 19 Z', fill: '#EF4444', stroke: '#111827', 'stroke-width': '2.8', 'stroke-linejoin': 'round' }),
                mkSvg('text', { x: '32', y: '34', 'text-anchor': 'middle', fill: '#FEF08A', 'font-family': 'Impact, Arial Black, sans-serif', 'font-size': '12', 'font-weight': '900', 'letter-spacing': '0.5', text: 'DING!' })
            ]));

            const card = document.createElement('div');
            card.className = 'comic-card';
            const inner = document.createElement('div');
            inner.className = 'comic-inner';
            const br = document.createElement('span'); br.className = 'comic-brand'; br.textContent = platformText;
            const ti = document.createElement('span'); ti.className = 'comic-title'; ti.textContent = titleText;
            const tm = document.createElement('span'); tm.className = 'comic-time dd-idle-meta'; tm.textContent = secText;
            inner.append(br, ti, tm, buildHoverBar());
            card.appendChild(inner);

            scene.append(pow, card);
            stage.appendChild(scene);
        } else if (styleId === 'emoji') {
            const scene = document.createElement('div');
            scene.className = 'emoji-scene';

            const heroWrap = document.createElement('div');
            heroWrap.className = 'emoji-hero-wrap';
            const heroSpan = document.createElement('span');
            heroSpan.className = 'emoji-hero';
            heroSpan.textContent = chosenEmoji;
            heroWrap.appendChild(heroSpan);
            const sparks = [
                { c: '#F43F5E', ch: '✦', x: '-36px', y: '-18px' },
                { c: '#F59E0B', ch: '●', x: '38px',  y: '-16px' },
                { c: '#38BDF8', ch: '▲', x: '-44px', y: '8px' },
                { c: '#A855F7', ch: '✦', x: '44px',  y: '10px' },
                { c: '#34D399', ch: '●', x: '-22px', y: '-30px' },
                { c: '#FB7185', ch: '★', x: '24px',  y: '-28px' }
            ];
            for (const s of sparks) {
                const sp = document.createElement('span');
                sp.className = 'confetti';
                sp.style.color = s.c;
                sp.style.setProperty('--x', s.x);
                sp.style.setProperty('--y', s.y);
                sp.textContent = s.ch;
                heroWrap.appendChild(sp);
            }

            const cap = document.createElement('div');
            cap.className = 'emoji-caption';
            const br = document.createElement('span'); br.textContent = `${platformText} · ${titleText}`;
            br.style.cssText = 'max-width:220px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';
            const tm = document.createElement('span'); tm.className = 'emoji-time dd-idle-meta'; tm.textContent = secText;
            cap.append(br, tm, buildHoverBar());

            scene.append(heroWrap, cap);
            stage.appendChild(scene);
        } else if (styleId === 'arcade') {
            const box = document.createElement('div');
            box.className = 'arcade-box';

            const trophy = document.createElement('div');
            trophy.className = 'arcade-trophy';
            trophy.appendChild(mkSvg('svg', { viewBox: '0 0 16 16', width: '28', height: '28', 'shape-rendering': 'crispEdges', 'aria-hidden': 'true' }, [
                mkSvg('rect', { x: '4', y: '2', width: '8', height: '6', fill: '#FACC15' }),
                mkSvg('rect', { x: '2', y: '3', width: '2', height: '3', fill: '#F59E0B' }),
                mkSvg('rect', { x: '12', y: '3', width: '2', height: '3', fill: '#F59E0B' }),
                mkSvg('rect', { x: '6', y: '8', width: '4', height: '3', fill: '#F59E0B' }),
                mkSvg('rect', { x: '4', y: '11', width: '8', height: '2', fill: '#FACC15' }),
                mkSvg('rect', { x: '5', y: '3', width: '2', height: '2', fill: '#FEF08A' })
            ]));

            const txt = document.createElement('div');
            txt.className = 'arcade-text';
            const kicker = document.createElement('span'); kicker.className = 'arcade-kicker'; kicker.textContent = '★ QUEST COMPLETE';
            const line = document.createElement('span'); line.className = 'arcade-line';
            const cur = document.createElement('span'); cur.className = 'arcade-cursor'; cur.textContent = '▶';
            line.append(cur, document.createTextNode(`${platformText}: ${titleText}`));
            txt.append(kicker, line);

            const tm = document.createElement('span'); tm.className = 'arcade-time dd-idle-meta'; tm.textContent = secText;
            box.append(trophy, txt, tm, buildHoverBar());
            stage.appendChild(box);
        } else if (styleId === 'matrix') {
            const slab = document.createElement('div');
            slab.className = 'matrix-slab';

            const rain = document.createElement('div');
            rain.className = 'matrix-rain';
            const cols = [
                { l: '4%',  d: '1.5s', dl: '0s',    t: '01ｱ10' },
                { l: '16%', d: '2.0s', dl: '-0.5s', t: '1ｲ0ｳ1' },
                { l: '30%', d: '1.4s', dl: '-0.2s', t: '0ｴ10ｵ' },
                { l: '46%', d: '2.1s', dl: '-0.9s', t: '10ｶ10' },
                { l: '64%', d: '1.6s', dl: '-0.3s', t: '0ｷ1ｸ0' },
                { l: '80%', d: '1.9s', dl: '-0.7s', t: '10ｹ10' },
                { l: '92%', d: '1.5s', dl: '-0.4s', t: '01ｺ01' }
            ];
            for (const c of cols) {
                const colEl = document.createElement('span');
                colEl.className = 'matrix-col';
                colEl.style.left = c.l;
                colEl.style.animationDuration = c.d;
                colEl.style.animationDelay = c.dl;
                colEl.textContent = c.t;
                rain.appendChild(colEl);
            }

            const fg = document.createElement('div');
            fg.className = 'matrix-fg';
            const cmd = document.createElement('span'); cmd.className = 'matrix-cmd'; cmd.textContent = `> ${platformText.toUpperCase()} ::`;
            const msg = document.createElement('span'); msg.className = 'matrix-msg'; msg.textContent = titleText;
            const cur = document.createElement('span'); cur.className = 'matrix-cur';
            msg.appendChild(cur);
            const tm = document.createElement('span'); tm.className = 'matrix-time dd-idle-meta'; tm.textContent = `[${secText}]`;
            fg.append(cmd, msg, tm, buildHoverBar());

            slab.append(rain, fg);
            stage.appendChild(slab);
        } else if (styleId === 'cyber') {
            const wing = document.createElement('div');
            wing.className = 'holo-wing';

            const pulse = document.createElement('span'); pulse.className = 'holo-pulse';
            const br = document.createElement('span'); br.className = 'holo-brand'; br.textContent = platformText;
            const ti = document.createElement('span'); ti.className = 'holo-title'; ti.textContent = titleText;
            const tm = document.createElement('span'); tm.className = 'holo-time dd-idle-meta'; tm.textContent = secText;

            wing.append(pulse, br, ti, tm, buildHoverBar());
            stage.appendChild(wing);
        } else if (styleId === 'rocket') {
            const scene = document.createElement('div');
            scene.className = 'rocket-scene';

            const trail = document.createElement('div');
            trail.className = 'rocket-trail';
            const br = document.createElement('span'); br.className = 'rocket-brand'; br.textContent = platformText;
            const ti = document.createElement('span'); ti.className = 'rocket-title'; ti.textContent = titleText;
            const tm = document.createElement('span'); tm.className = 'rocket-time dd-idle-meta'; tm.textContent = secText;
            trail.append(br, ti, tm, buildHoverBar());

            const ship = document.createElement('div');
            ship.className = 'rocket-ship';
            ship.appendChild(mkSvg('svg', { viewBox: '0 0 64 42', width: '64', height: '42', fill: 'none', 'aria-hidden': 'true' }, [
                mkSvg('path', { class: 'rocket-flame', d: 'M18 16 L4 21 L18 26 L12 21 Z', fill: '#F97316' }),
                mkSvg('path', { class: 'rocket-flame', d: 'M18 18 L9 21 L18 24 Z', fill: '#FDE047' }),
                mkSvg('path', { d: 'M24 12 L16 6 L28 11 Z', fill: '#EF4444', stroke: '#1E293B', 'stroke-width': '1.4' }),
                mkSvg('path', { d: 'M24 30 L16 36 L28 31 Z', fill: '#EF4444', stroke: '#1E293B', 'stroke-width': '1.4' }),
                mkSvg('path', { d: 'M18 14 C28 10 46 11 58 21 C46 31 28 32 18 28 Z', fill: '#F8FAFC', stroke: '#1E293B', 'stroke-width': '1.8' }),
                mkSvg('path', { d: 'M46 14.5 C51 16.5 55 18.6 58 21 C55 23.4 51 25.5 46 27.5 Z', fill: '#EF4444' }),
                mkSvg('circle', { cx: '36', cy: '21', r: '4.5', fill: '#38BDF8', stroke: '#1E293B', 'stroke-width': '1.6' }),
                mkSvg('circle', { cx: '37.3', cy: '19.8', r: '1.3', fill: '#FFFFFF' })
            ]));
            scene.append(trail, ship);
            stage.appendChild(scene);
        } else if (styleId === 'ufo') {
            const scene = document.createElement('div');
            scene.className = 'ufo-scene';

            const saucer = document.createElement('div');
            saucer.className = 'ufo-saucer';
            saucer.appendChild(mkSvg('svg', { viewBox: '0 0 68 30', width: '66', height: '28', fill: 'none', 'aria-hidden': 'true' }, [
                mkSvg('path', { d: 'M22 14 C22 6 46 6 46 14 Z', fill: '#67E8F9', stroke: '#0F172A', 'stroke-width': '1.6' }),
                mkSvg('ellipse', { cx: '34', cy: '16', rx: '28', ry: '7.5', fill: '#94A3B8', stroke: '#0F172A', 'stroke-width': '1.8' }),
                mkSvg('ellipse', { cx: '34', cy: '18', rx: '18', ry: '4', fill: '#334155' }),
                mkSvg('circle', { cx: '18', cy: '16', r: '2', fill: '#FDE047' }),
                mkSvg('circle', { cx: '34', cy: '17.5', r: '2.2', fill: '#34D399' }),
                mkSvg('circle', { cx: '50', cy: '16', r: '2', fill: '#F472B6' })
            ]));
            const beam = document.createElement('div');
            beam.className = 'ufo-beam-box';
            const br = document.createElement('span'); br.className = 'ufo-brand'; br.textContent = platformText;
            const ti = document.createElement('span'); ti.className = 'ufo-title'; ti.textContent = titleText;
            const tm = document.createElement('span'); tm.className = 'ufo-time dd-idle-meta'; tm.textContent = secText;
            beam.append(br, ti, tm, buildHoverBar());

            scene.append(saucer, beam);
            stage.appendChild(scene);
        } else if (styleId === 'vinyl') {
            const scene = document.createElement('div');
            scene.className = 'vinyl-scene';

            const disc = document.createElement('div');
            disc.className = 'vinyl-disc';
            disc.appendChild(mkSvg('svg', { viewBox: '0 0 48 48', width: '46', height: '46', fill: 'none', 'aria-hidden': 'true' }, [
                mkSvg('circle', { cx: '24', cy: '24', r: '22', fill: '#0F172A', stroke: '#334155', 'stroke-width': '1.5' }),
                mkSvg('circle', { cx: '24', cy: '24', r: '17', stroke: 'rgba(255,255,255,0.14)', 'stroke-width': '1' }),
                mkSvg('circle', { cx: '24', cy: '24', r: '13', stroke: 'rgba(255,255,255,0.10)', 'stroke-width': '1' }),
                mkSvg('path', { d: 'M24 4 A20 20 0 0 1 42 16', stroke: 'rgba(255,255,255,0.22)', 'stroke-width': '2.5', 'stroke-linecap': 'round' }),
                mkSvg('circle', { cx: '24', cy: '24', r: '7.5', fill: accent }),
                mkSvg('circle', { cx: '24', cy: '24', r: '2.2', fill: '#0F172A' })
            ]));
            const sleeve = document.createElement('div');
            sleeve.className = 'vinyl-sleeve';
            const br = document.createElement('span'); br.className = 'vinyl-brand'; br.textContent = platformText;
            const ti = document.createElement('span'); ti.className = 'vinyl-title'; ti.textContent = titleText;
            const tm = document.createElement('span'); tm.className = 'vinyl-time dd-idle-meta'; tm.textContent = secText;
            sleeve.append(br, ti, tm, buildHoverBar());

            scene.append(disc, sleeve);
            stage.appendChild(scene);
        } else if (styleId === 'paperplane') {
            const scene = document.createElement('div');
            scene.className = 'plane-scene';

            const note = document.createElement('div');
            note.className = 'plane-note';
            const br = document.createElement('span'); br.className = 'plane-brand'; br.textContent = platformText;
            const ti = document.createElement('span'); ti.className = 'plane-title'; ti.textContent = titleText;
            const tm = document.createElement('span'); tm.className = 'plane-time dd-idle-meta'; tm.textContent = secText;
            note.append(br, ti, tm, buildHoverBar());

            const plane = document.createElement('div');
            plane.className = 'plane-svg';
            plane.appendChild(mkSvg('svg', { viewBox: '0 0 44 36', width: '42', height: '34', fill: 'none', 'aria-hidden': 'true' }, [
                mkSvg('path', { d: 'M3 16 L41 5 L25 32 L18 22 Z', fill: '#F8FAFC', stroke: '#0284C7', 'stroke-width': '1.8', 'stroke-linejoin': 'round' }),
                mkSvg('path', { d: 'M41 5 L18 22 L17 30 L22 25', fill: '#BAE6FD', stroke: '#0284C7', 'stroke-width': '1.6', 'stroke-linejoin': 'round' })
            ]));
            scene.append(note, plane);
            stage.appendChild(scene);
        } else {
            const pill = document.createElement('div');
            pill.className = 'apple-pill';

            const orbWrap = document.createElement('div');
            orbWrap.className = 'apple-orb-wrap';
            const ripple = document.createElement('span'); ripple.className = 'apple-ripple';
            const orb = document.createElement('div'); orb.className = 'apple-orb';
            const bars = document.createElement('div');
            bars.className = 'apple-bars';
            bars.setAttribute('aria-hidden', 'true');
            for (let i = 0; i < 3; i++) {
                const barEl = document.createElement('span');
                barEl.className = 'apple-bar';
                bars.appendChild(barEl);
            }
            const checkSvg = mkSvg('svg', { class: 'apple-check', viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': 'true' }, [
                mkSvg('path', { d: 'M3.5 8.4L6.6 11.5L12.6 4.8', stroke: '#FFFFFF', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
            ]);
            orb.append(bars, checkSvg);
            appleOrb = orb;
            orbWrap.append(ripple, orb);

            const copy = document.createElement('div'); copy.className = 'apple-copy';
            const br = document.createElement('span'); br.className = 'apple-brand'; br.textContent = platformText;
            const dot = document.createElement('span'); dot.className = 'apple-dot'; dot.textContent = '·';
            const ti = document.createElement('span'); ti.className = 'apple-title'; ti.textContent = titleText;
            copy.append(br, dot, ti);

            const right = document.createElement('div'); right.className = 'apple-right';
            const tm = document.createElement('span'); tm.className = 'apple-time dd-idle-meta'; tm.textContent = secText;
            right.append(tm, buildHoverBar());

            pill.append(orbWrap, copy, right);
            stage.appendChild(pill);
        }

        shadow.appendChild(stage);
        document.documentElement.appendChild(host);

        stage.addEventListener('mouseenter', pauseCountdown);
        stage.addEventListener('mouseleave', startCountdown);
        stage.addEventListener('click', openSourceTab);

        requestAnimationFrame(() => {
            stage.classList.add('is-visible');
            startCountdown();
            if (appleOrb) {
                setTimeout(() => {
                    if (!dismissed) appleOrb.classList.add('is-settled');
                }, 1150);
            }
        });
    } catch (e) {}
}

async function broadcastTopBannerAcrossBrowser(bannerPayload) {
    try {
        const activeTabs = await chrome.tabs.query({ active: true });
        const targetTabIds = new Set(activeTabs.map(t => t.id).filter(Boolean));

        await Promise.allSettled(Array.from(targetTabIds).map(async (tid) => {
            try {
                await chrome.scripting.executeScript({
                    target: { tabId: tid },
                    func: injectBrowserWideTopBanner,
                    args: [bannerPayload]
                });
                activeBannerTabIds.add(tid);
            } catch (e) {}
        }));
    } catch (e) {}
}

async function focusTabFromNotification(clickedId) {
    if (!clickedId || !clickedId.startsWith('doneding-os-')) return;
    const parts = clickedId.split('-');
    // Format: doneding-os-<timestamp>-<tabId>-<windowId>
    const targetTabId = Number(parts[3] || 0);
    let targetWindowId = Number(parts[4] || 0);
    if (targetTabId) {
        await ensureRegistryLoaded();
        await clearInjectedBanners(targetTabId);
        try {
            if (!targetWindowId) {
                const tabInfo = await chrome.tabs.get(targetTabId);
                if (tabInfo && tabInfo.windowId) targetWindowId = tabInfo.windowId;
            }
            if (targetWindowId) {
                await chrome.windows.update(targetWindowId, { focused: true });
            }
            await chrome.tabs.update(targetTabId, { active: true });
        } catch (e) {}
        const entry = tabRegistry.get(targetTabId);
        if (entry) {
            entry.unreadDone = false;
            tabRegistry.set(targetTabId, entry);
            persistTabRegistry();
            updateToolbarBadge();
            broadcastRegistryUpdate();
        }
    }
    try { chrome.notifications.clear(clickedId); } catch (e) {}
}

chrome.notifications.onClicked.addListener((clickedId) => {
    focusTabFromNotification(clickedId);
});

chrome.notifications.onButtonClicked.addListener((clickedId) => {
    focusTabFromNotification(clickedId);
});

self.addEventListener('notificationclick', (event) => {
    try {
        event.notification.close();
        const tag = event.notification && event.notification.tag;
        if (tag) {
            event.waitUntil(focusTabFromNotification(tag));
        }
    } catch (e) {}
});

function triggerComputerSystemNotification(title, message, targetTabId = null, targetWindowId = null, silent = false) {
    const notifId = `doneding-os-${Date.now()}-${targetTabId || 0}-${targetWindowId || 0}`;
    const iconUrl = chrome.runtime.getURL('icons/icon128.png');
    const options = {
        type: 'basic',
        iconUrl,
        title,
        message,
        priority: 2,
        requireInteraction: false,
        silent: Boolean(silent)
    };
    if (targetTabId) {
        options.buttons = [{ title: 'Open Tab' }];
    }

    return new Promise((resolve) => {
        try {
            chrome.notifications.create(notifId, options, (createdId) => {
                const err = chrome.runtime.lastError;
                if (err || !createdId) {
                    if (self.registration && self.registration.showNotification) {
                        self.registration.showNotification(title, {
                            body: message,
                            icon: iconUrl,
                            tag: notifId,
                            silent: Boolean(silent)
                        }).then(() => resolve({ ok: true, via: 'sw' }))
                          .catch((swErr) => resolve({ ok: false, error: (err && err.message) || String(swErr) }));
                    } else {
                        resolve({ ok: false, error: (err && err.message) || 'Notification creation failed' });
                    }
                    return;
                }
                resolve({ ok: true, id: createdId, via: 'chrome.notifications' });
            });
        } catch (err) {
            if (self.registration && self.registration.showNotification) {
                self.registration.showNotification(title, {
                    body: message,
                    icon: iconUrl,
                    tag: notifId,
                    silent: Boolean(silent)
                }).then(() => resolve({ ok: true, via: 'sw' }))
                  .catch((swErr) => resolve({ ok: false, error: String(swErr) }));
            } else {
                resolve({ ok: false, error: String(err) });
            }
        }
    });
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (!message || !message.type || message.target === 'offscreen') return false;

    if (message.type === 'TEST_OS_NOTIFICATION') {
        (async () => {
            let permissionLevel = 'granted';
            try {
                permissionLevel = await new Promise((res) => {
                    if (chrome.notifications && chrome.notifications.getPermissionLevel) {
                        chrome.notifications.getPermissionLevel((lvl) => res(lvl || 'granted'));
                    } else {
                        res('granted');
                    }
                });
            } catch (e) {}

            if (permissionLevel !== 'granted') {
                sendResponse({ ok: false, permissionLevel, error: 'Notifications blocked in Chrome settings' });
                return;
            }
            const result = await triggerComputerSystemNotification(
                'DoneDing · Test Notification',
                'Native OS notifications are working. Click to jump to finished AI tabs.',
                null,
                null,
                false
            );
            sendResponse({ ...result, permissionLevel });
        })();
        return true;
    }

    if (message.type === 'PREVIEW_TOP_BANNER') {
        (async () => {
            try {
                const data = await chrome.storage.sync.get(DEFAULT_SETTINGS);
                const activeTabs = await chrome.tabs.query({ active: true, currentWindow: true });
                const targetTab = activeTabs && activeTabs[0];
                if (!targetTab || !targetTab.id || !targetTab.url || /^(chrome|edge|about|chrome-extension):/i.test(targetTab.url)) {
                    sendResponse({ ok: false, error: 'Open any webpage to preview' });
                    return;
                }
                await chrome.scripting.executeScript({
                    target: { tabId: targetTab.id },
                    func: injectBrowserWideTopBanner,
                    args: [{
                        platformName: 'DoneDing',
                        brandColor: '#34D399',
                        title: 'Response finished · Preview',
                        elapsedSec: '2.4',
                        soundDisplay: 'Pro Chime',
                        theme: message.theme || data.theme || 'carbon',
                        bannerStyle: message.bannerStyle || data.bannerStyle || 'apple',
                        bannerAnimation: message.bannerAnimation || data.bannerAnimation || 'spring',
                        sourceTabId: null,
                        sourceWindowId: null
                    }]
                });
                activeBannerTabIds.add(targetTab.id);
                sendResponse({ ok: true });
            } catch (e) {
                sendResponse({ ok: false, error: 'Open a normal webpage to preview' });
            }
        })();
        return true;
    }

    if (message.type === 'TAB_STATE_SYNC') {
        (async () => {
            await ensureRegistryLoaded();
            if (sender && sender.tab && sender.tab.id) {
                const tabId = sender.tab.id;
                const matched = matchPlatformFromUrl(sender.tab.url || '');
                if (!matched) {
                    if (tabRegistry.has(tabId)) {
                        tabRegistry.delete(tabId);
                        persistTabRegistry();
                        updateToolbarBadge();
                        broadcastRegistryUpdate();
                    }
                    sendResponse({ ok: true });
                    return;
                }
                const prev = tabRegistry.get(tabId) || {};
                const updated = {
                    tabId,
                    windowId: sender.tab.windowId,
                    platformId: message.platformId || prev.platformId || matched.id,
                    platformName: message.platformName || prev.platformName || matched.name,
                    brandColor: message.brandColor || prev.brandColor || matched.color,
                    hostname: message.hostname || prev.hostname || matched.hostname,
                    title: message.title || sender.tab.title || prev.title || matched.name,
                    url: sender.tab.url || prev.url || '',
                    isGenerating: Boolean(message.isGenerating),
                    generationStartTime: message.generationStartTime || (message.isGenerating ? Date.now() : null),
                    unreadDone: message.isGenerating ? false : (message.clearUnread ? false : Boolean(prev.unreadDone)),
                    lastCompletedAt: prev.lastCompletedAt || null,
                    lastElapsedMs: prev.lastElapsedMs || null,
                    lastSoundPlayed: prev.lastSoundPlayed || null,
                    firstSeenAt: prev.firstSeenAt || Date.now(),
                    lastUpdated: Date.now()
                };
                tabRegistry.set(tabId, updated);
                persistTabRegistry();
                updateToolbarBadge();
                broadcastRegistryUpdate();
            }
            sendResponse({ ok: true });
        })();
        return true;
    }

    if (message.type === 'GET_ALL_AI_TABS') {
        refreshAllOpenTabs(true).then((tabsList) => {
            sendResponse({ tabs: tabsList });
        });
        return true;
    }

    if (message.type === 'FOCUS_AI_TAB') {
        const targetTabId = Number(message.tabId);
        let targetWindowId = Number(message.windowId);
        if (!targetTabId) {
            sendResponse({ ok: false });
            return false;
        }
        (async () => {
            await ensureRegistryLoaded();
            await clearInjectedBanners(targetTabId);
            try {
                if (!targetWindowId) {
                    const tabInfo = await chrome.tabs.get(targetTabId);
                    if (tabInfo && tabInfo.windowId) targetWindowId = tabInfo.windowId;
                }
                if (targetWindowId) {
                    await chrome.windows.update(targetWindowId, { focused: true });
                }
                await chrome.tabs.update(targetTabId, { active: true });
                const entry = tabRegistry.get(targetTabId);
                if (entry) {
                    entry.unreadDone = false;
                    tabRegistry.set(targetTabId, entry);
                    persistTabRegistry();
                    updateToolbarBadge();
                    broadcastRegistryUpdate();
                }
                sendResponse({ ok: true });
            } catch (e) {
                sendResponse({ ok: false });
            }
        })();
        return true;
    }

    if (message.type === 'MUTE_AI_TAB') {
        const targetTabId = Number(message.tabId);
        if (!targetTabId) {
            sendResponse({ ok: false });
            return false;
        }
        (async () => {
            try { await clearInjectedBanners(targetTabId); } catch (e) {}
            try {
                const data = await chrome.storage.sync.get({ mutedTabs: {} });
                const mutedTabs = { ...(data.mutedTabs || {}), [String(targetTabId)]: true };
                await chrome.storage.sync.set({ mutedTabs });
                broadcastRegistryUpdate();
                sendResponse({ ok: true });
            } catch (e) {
                sendResponse({ ok: false });
            }
        })();
        return true;
    }

    if (message.type === 'PLAY_SOUND_CENTRAL') {
        playChimeCentral(message.preset || 'pro_chime', message.volume ?? 0.85)
            .then((ok) => sendResponse({ ok }));
        return true;
    }

    if (message.type === 'AI_GENERATION_COMPLETED') {
        handleGenerationCompleted(message, sender).then((res) => sendResponse(res));
        return true;
    }

    return false;
});

async function refreshAllOpenTabs(injectIfMissing = false) {
    await ensureRegistryLoaded();
    try {
        const allTabs = await chrome.tabs.query({});
        const activeIds = new Set(allTabs.map(t => t.id));
        const removedIds = [];
        for (const id of Array.from(tabRegistry.keys())) {
            if (!activeIds.has(id)) {
                tabRegistry.delete(id);
                removedIds.push(id);
            }
        }
        if (removedIds.length > 0) {
            cleanupClosedTabStorage(removedIds);
        }
        try {
            const syncMaps = await chrome.storage.sync.get({ tabSounds: {}, mutedTabs: {} });
            const staleIds = [];
            for (const k of Object.keys(syncMaps.tabSounds || {})) {
                if (!activeIds.has(Number(k))) staleIds.push(k);
            }
            for (const k of Object.keys(syncMaps.mutedTabs || {})) {
                if (!activeIds.has(Number(k))) staleIds.push(k);
            }
            if (staleIds.length > 0) cleanupClosedTabStorage(staleIds);
        } catch (e) {}

        await Promise.all(allTabs.map(async (tab) => {
            if (!tab.id || !tab.url) return;
            const matched = matchPlatformFromUrl(tab.url);
            if (!matched) return;

            const prev = tabRegistry.get(tab.id) || {};
            tabRegistry.set(tab.id, {
                tabId: tab.id,
                windowId: tab.windowId,
                platformId: matched.id,
                platformName: matched.name,
                brandColor: matched.color,
                hostname: matched.hostname,
                title: (tab.title || matched.name).replace(/^\[Ready\]\s*/, ''),
                url: tab.url,
                isGenerating: Boolean(prev.isGenerating),
                generationStartTime: prev.generationStartTime || null,
                unreadDone: Boolean(prev.unreadDone && !tab.active),
                lastCompletedAt: prev.lastCompletedAt || null,
                lastElapsedMs: prev.lastElapsedMs || null,
                lastSoundPlayed: prev.lastSoundPlayed || null,
                firstSeenAt: prev.firstSeenAt || Date.now(),
                lastUpdated: prev.lastUpdated || Date.now()
            });

            try {
                const resp = await chrome.tabs.sendMessage(tab.id, { type: 'GET_TAB_STATUS' });
                if (resp && resp.supported) {
                    tabRegistry.set(tab.id, {
                        tabId: tab.id,
                        windowId: tab.windowId,
                        platformId: resp.platformId || matched.id,
                        platformName: resp.platformName || matched.name,
                        brandColor: resp.brandColor || matched.color,
                        hostname: resp.hostname || matched.hostname,
                        title: resp.cleanTitle || (tab.title || matched.name).replace(/^\[Ready\]\s*/, ''),
                        url: tab.url,
                        isGenerating: Boolean(resp.isGenerating),
                        generationStartTime: resp.generationStartTime || null,
                        unreadDone: Boolean(prev.unreadDone && !tab.active),
                        lastCompletedAt: prev.lastCompletedAt || null,
                        lastElapsedMs: prev.lastElapsedMs || null,
                        lastSoundPlayed: prev.lastSoundPlayed || null,
                        firstSeenAt: prev.firstSeenAt || Date.now(),
                        lastUpdated: Date.now()
                    });
                }
            } catch (err) {
                if (injectIfMissing && chrome.scripting) {
                    try {
                        await chrome.scripting.executeScript({
                            target: { tabId: tab.id },
                            files: ['sound_engine.js', 'content.js']
                        });
                    } catch (injectErr) {}
                }
            }
        }));
    } catch (e) {}

    persistTabRegistry();
    updateToolbarBadge();
    return getOrderedTabsList();
}

function resolveSessionSound(tabId, platformId, data, isPro) {
    if (!isPro) return 'pro_chime';
    if (tabId && data.tabSounds && data.tabSounds[tabId]) {
        return data.tabSounds[tabId];
    }
    if (platformId && data.siteSounds && data.siteSounds[platformId]) {
        return data.siteSounds[platformId];
    }
    const found = HOST_CATALOG.find(h => h.id === platformId);
    if (found && found.defaultSound) return found.defaultSound;
    return data.soundPreset || 'pro_chime';
}

async function handleGenerationCompleted(message, sender) {
    await ensureRegistryLoaded();
    const data = await chrome.storage.sync.get(DEFAULT_SETTINGS);
    if (!data.trialStartedAt) {
        data.trialStartedAt = Date.now();
        chrome.storage.sync.set({ trialStartedAt: data.trialStartedAt }).catch(() => {});
    }

    const tabId = sender?.tab?.id;
    const windowId = sender?.tab?.windowId;
    const hostname = message.hostname || '';
    const platformId = message.platformId || 'generic';
    const entitlement = evaluateProEntitlement(data);

    if (tabRegistry.size === 0 || (tabId && !tabRegistry.has(tabId))) {
        await refreshAllOpenTabs(false);
    }

    const orderedTabs = getOrderedTabsList();
    const tabIndex = orderedTabs.findIndex(t => t.tabId === tabId);
    if (!entitlement.isPro && tabIndex > 0) {
        if (tabId) {
            const prev = tabRegistry.get(tabId) || {};
            tabRegistry.set(tabId, {
                ...prev,
                isGenerating: false,
                generationStartTime: null,
                unreadDone: false,
                lastUpdated: Date.now()
            });
            persistTabRegistry();
            updateToolbarBadge();
            broadcastRegistryUpdate();
        }
        // Show a tasteful, rate-limited (12h) multi-tab Pro nudge so Free users know why tab #2 didn't chime
        if (data.enabled !== false && data.inPageTopBanner !== false) {
            try {
                const local = await chrome.storage.local.get({ lastMultiTabNudgeAt: 0 });
                const TWELVE_HOURS = 12 * 60 * 60 * 1000;
                if (Date.now() - (local.lastMultiTabNudgeAt || 0) >= TWELVE_HOURS) {
                    await chrome.storage.local.set({ lastMultiTabNudgeAt: Date.now() });
                    broadcastTopBannerAcrossBrowser({
                        platformName: message.platformName || hostname || 'AI Chat',
                        brandColor: '#E8BC70',
                        title: 'Unlock multi-tab alerts in DoneDing Pro',
                        elapsedSec: ((message.elapsedMs || 0) / 1000).toFixed(1),
                        soundDisplay: 'PRO · 2nd Tab',
                        sourceTabId: tabId || null,
                        sourceWindowId: windowId || null
                    });
                }
            } catch (e) {}
        }
        return { played: false, muted: true, lockedByFreeTier: true };
    }

    const isSessionMuted = Boolean(
        !data.enabled ||
        (tabId && data.mutedTabs && data.mutedTabs[tabId]) ||
        (hostname && data.disabledHosts && data.disabledHosts[hostname])
    );

    if (isSessionMuted) {
        if (tabId) {
            const prev = tabRegistry.get(tabId) || {};
            tabRegistry.set(tabId, {
                ...prev,
                isGenerating: false,
                generationStartTime: null,
                unreadDone: false,
                lastUpdated: Date.now()
            });
            persistTabRegistry();
            updateToolbarBadge();
            broadcastRegistryUpdate();
        }
        return { played: false, muted: true };
    }

    if (data.onlyWhenUnfocused && message.tabFocused) {
        if (tabId) {
            const prev = tabRegistry.get(tabId) || {};
            tabRegistry.set(tabId, {
                ...prev,
                isGenerating: false,
                generationStartTime: null,
                unreadDone: false,
                lastUpdated: Date.now()
            });
            persistTabRegistry();
            updateToolbarBadge();
            broadcastRegistryUpdate();
        }
        return { played: false, muted: true };
    }

    const chosenSound = resolveSessionSound(tabId, platformId, data, entitlement.isPro);
    const chosenSoundLabel = SOUND_LABELS[chosenSound] || 'Pro Chime';
    const isSoundEnabled = data.soundEnabled !== false;
    const soundDisplayText = isSoundEnabled ? chosenSoundLabel : `${chosenSoundLabel} (Muted)`;
    const elapsedSec = ((message.elapsedMs || 0) / 1000).toFixed(1);

    if (tabId) {
        const prev = tabRegistry.get(tabId) || {};
        tabRegistry.set(tabId, {
            ...prev,
            tabId,
            windowId,
            platformId,
            platformName: message.platformName || prev.platformName || 'AI Chat',
            brandColor: message.brandColor || prev.brandColor || '#E05628',
            hostname: hostname || prev.hostname || '',
            title: message.title || sender.tab.title || prev.title || 'AI Chat',
            url: sender.tab.url || prev.url || '',
            isGenerating: false,
            generationStartTime: null,
            unreadDone: !message.tabFocused,
            lastCompletedAt: Date.now(),
            lastElapsedMs: message.elapsedMs || 0,
            lastSoundPlayed: chosenSound,
            lastUpdated: Date.now()
        });
        persistTabRegistry();
        updateToolbarBadge();
    }

    const stats = data.stats || { totalCompletions: 0 };
    stats.totalCompletions = (stats.totalCompletions || 0) + 1;
    stats.lastCompletedSite = message.platformName || hostname;
    stats.lastCompletedSound = chosenSound;
    stats.lastCompletedSoundLabel = soundDisplayText;
    stats.lastCompletedTitle = message.title || 'Conversation';
    stats.lastCompletedElapsedMs = message.elapsedMs || 0;
    stats.lastCompletedAt = Date.now();
    stats.lastCompletedTabId = tabId || null;
    stats.lastCompletedWindowId = windowId || null;

    const recent = Array.isArray(data.recentCompletions) ? data.recentCompletions : [];
    const safeTitle = String(message.title || 'Conversation').slice(0, 80);
    recent.unshift({
        platformId,
        platformName: message.platformName || hostname,
        brandColor: message.brandColor || '#E05628',
        title: safeTitle,
        soundPreset: chosenSound,
        soundLabel: soundDisplayText,
        elapsedMs: message.elapsedMs || 0,
        completedAt: Date.now(),
        tabId: tabId || null,
        windowId: windowId || null
    });
    const trimmedRecent = recent.slice(0, 8);
    try {
        await chrome.storage.sync.set({ stats, recentCompletions: trimmedRecent });
    } catch (storageErr) {
        console.warn('[DoneDing] storage.sync.set failed (continuing alert):', storageErr);
    }

    broadcastRegistryUpdate({
        platformName: stats.lastCompletedSite,
        brandColor: message.brandColor || '#E05628',
        title: stats.lastCompletedTitle,
        soundPreset: chosenSound,
        soundLabel: soundDisplayText,
        elapsedMs: stats.lastCompletedElapsedMs,
        totalCompletions: stats.totalCompletions,
        recentCompletions: trimmedRecent,
        tabId: tabId || null,
        windowId: windowId || null
    });

    if (data.inPageTopBanner !== false) {
        broadcastTopBannerAcrossBrowser({
            platformName: message.platformName || hostname || 'AI Chat',
            brandColor: message.brandColor || '#E05628',
            title: message.title || 'Response finished',
            elapsedSec,
            soundDisplay: soundDisplayText,
            theme: data.theme || 'carbon',
            bannerStyle: entitlement.isPro ? (data.bannerStyle || 'apple') : 'apple',
            sourceTabId: tabId || null,
            sourceWindowId: windowId || null
        });
    }

    if (data.desktopNotification !== false && entitlement.isPro) {
        triggerComputerSystemNotification(
            `DoneDing · ${message.platformName || 'AI Chat'} Ready (${elapsedSec}s)`,
            `${message.title || 'Response finished'} · ${soundDisplayText}`,
            tabId || null,
            windowId || null,
            isSoundEnabled
        );
    }

    let playedCentral = false;
    if (isSoundEnabled) {
        playedCentral = await playChimeCentral(chosenSound, data.volume ?? 0.85);
    }

    return {
        played: playedCentral,
        soundEnabled: isSoundEnabled,
        titleBadgeAlert: data.titleBadgeAlert !== false,
        muted: false,
        soundPreset: chosenSound,
        soundLabel: soundDisplayText,
        volume: data.volume ?? 0.85
    };
}
