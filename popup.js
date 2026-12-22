// DoneDing v10.1 — Architectural Popup Controller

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
    stats: { totalCompletions: 0 },
    recentCompletions: []
};

const SOUND_OPTIONS = [
    { key: 'pro_chime', label: 'Pro Chime' },
    { key: 'warm_marimba', label: 'Warm Marimba' },
    { key: 'crystal_triad', label: 'Crystal Triad' },
    { key: 'double_pulse', label: 'Studio Pulse' },
    { key: 'soft_harp', label: 'Celestial Harp' },
    { key: 'gentle_zen', label: 'Resonant Bowl' },
    { key: 'soft_glass', label: 'Soft Glass' },
    { key: 'woodblock_tap', label: 'Woodblock Tap' },
    { key: 'warm_rhodes', label: 'Warm Rhodes' },
    { key: 'crisp_ping', label: 'Crisp Ping' }
];

let liveTabsCache = [];
let currentSettings = { ...DEFAULT_SETTINGS };
let topBarLastSound = 'pro_chime';

function getEntitlement(settings) {
    const status = settings.planStatus || 'early_access';
    if (status === 'early_access' || settings.earlyAccessMember === true) {
        return { isPro: true, mode: 'early_access', label: 'Early Access', chipText: 'Active' };
    }
    if (status === 'pro_lifetime') {
        return { isPro: true, mode: 'pro_lifetime', label: 'PRO Lifetime', chipText: 'Lifetime License Active' };
    }
    if (status === 'pro_monthly') {
        return { isPro: true, mode: 'pro_monthly', label: 'PRO Monthly', chipText: 'Monthly Pass Active' };
    }
    if (status === 'free') {
        return { isPro: false, mode: 'free', label: 'Free · 1 Tab', chipText: 'Free Tier (1 Tab Limit)' };
    }
    const started = Number(settings.trialStartedAt) || Date.now();
    const elapsed = Date.now() - started;
    if (elapsed < TRIAL_DURATION_MS) {
        const daysLeft = Math.max(1, Math.ceil((TRIAL_DURATION_MS - elapsed) / (24 * 60 * 60 * 1000)));
        return { isPro: true, mode: 'trial', label: `Trial · ${daysLeft}d`, chipText: `7-Day Trial · ${daysLeft}d left` };
    }
    return { isPro: false, mode: 'free', label: 'Free · 1 Tab', chipText: 'Trial Ended · Free Tier' };
}

document.addEventListener('DOMContentLoaded', async () => {
    const hasChromeStorage = typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync;

    const workbenchRoot = document.getElementById('workbenchRoot');
    const standbyPill = document.getElementById('standbyPill');
    const enabledToggle = document.getElementById('enabledToggle');
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const planBadgeBtn = document.getElementById('planBadgeBtn');
    const volumeSlider = document.getElementById('volumeSlider');
    const volumeLabel = document.getElementById('volumeLabel');

    const desktopNotificationToggle = document.getElementById('desktopNotificationToggle');
    const testOsNotifBtn = document.getElementById('testOsNotifBtn');
    const osNotifDetailText = document.getElementById('osNotifDetailText');
    const inPageTopBannerToggle = document.getElementById('inPageTopBannerToggle');
    const previewBannerBtn = document.getElementById('previewBannerBtn');
    const bannerDetailText = document.getElementById('bannerDetailText');
    const armedStyleBadge = document.getElementById('armedStyleBadge');
    const bannerStudioRow = document.getElementById('bannerStudioRow');
    const bannerStyleGrid = document.getElementById('bannerStyleGrid');
    const soundEnabledToggle = document.getElementById('soundEnabledToggle');
    const titleBadgeAlertToggle = document.getElementById('titleBadgeAlertToggle');
    const onlyWhenUnfocusedToggle = document.getElementById('onlyWhenUnfocusedToggle');

    const headerStatusLed = document.getElementById('headerStatusLed');
    const headerTelemetry = document.getElementById('headerTelemetry');
    const navSessionsCount = document.getElementById('navSessionsCount');
    const footerStatusText = document.getElementById('footerStatusText');
    const footerCompletionsCount = document.getElementById('footerCompletionsCount');

    const topNotifBar = document.getElementById('topNotifBar');
    const topNotifAccent = document.getElementById('topNotifAccent');
    const topNotifSite = document.getElementById('topNotifSite');
    const topNotifTime = document.getElementById('topNotifTime');
    const topNotifSound = document.getElementById('topNotifSound');

    const multiTabList = document.getElementById('multiTabList');
    const recentHistoryList = document.getElementById('recentHistoryList');
    const refreshTabsBtn = document.getElementById('refreshTabsBtn');
    const clearHistoryBtn = document.getElementById('clearHistoryBtn');

    const proHeadlineText = document.getElementById('proHeadlineText');
    const proCurrentStatusChip = document.getElementById('proCurrentStatusChip');

    function switchTab(tabId) {
        document.querySelectorAll('.nav-link').forEach(b => {
            const match = b.dataset.tab === tabId;
            b.classList.toggle('active', match);
            b.setAttribute('aria-selected', match ? 'true' : 'false');
        });
        document.querySelectorAll('.view').forEach(v => {
            v.classList.toggle('active', v.id === tabId);
        });
    }

    document.querySelectorAll('.nav-link').forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    document.addEventListener('keydown', (e) => {
        const tag = (e.target && e.target.tagName) || '';
        if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        if (e.key === '1') switchTab('view-sessions');
        else if (e.key === '2') switchTab('view-alerts');
        else if (e.key === '3') switchTab('view-pro');
    });

    planBadgeBtn.addEventListener('click', () => switchTab('view-pro'));

    const stored = hasChromeStorage ? await chrome.storage.sync.get(DEFAULT_SETTINGS) : {};
    const trialStart = stored.trialStartedAt || Date.now();
    if (hasChromeStorage && !stored.trialStartedAt) {
        chrome.storage.sync.set({ trialStartedAt: trialStart });
    }
    currentSettings = {
        ...DEFAULT_SETTINGS,
        ...stored,
        trialStartedAt: trialStart,
        siteSounds: { ...DEFAULT_SETTINGS.siteSounds, ...(stored.siteSounds || {}) },
        tabSounds: { ...(stored.tabSounds || {}) }
    };

    function applyTheme(themeName) {
        const t = themeName === 'paper' ? 'paper' : 'carbon';
        document.documentElement.setAttribute('data-theme', t);
    }
    applyTheme(currentSettings.theme || 'carbon');

    themeToggleBtn.addEventListener('click', () => {
        const next = document.documentElement.getAttribute('data-theme') === 'paper' ? 'carbon' : 'paper';
        applyTheme(next);
        currentSettings.theme = next;
        if (hasChromeStorage) chrome.storage.sync.set({ theme: next });
    });

    function syncSliderFill(val) {
        const min = Number(volumeSlider.min) || 5;
        const max = Number(volumeSlider.max) || 100;
        const pctFill = Math.max(0, Math.min(100, ((Number(val) - min) / (max - min)) * 100));
        volumeSlider.style.setProperty('--fill-pct', `${pctFill}%`);
    }

    enabledToggle.checked = currentSettings.enabled !== false;
    const pct = Math.round((currentSettings.volume ?? 0.85) * 100);
    volumeSlider.value = pct;
    volumeLabel.textContent = `${pct}%`;
    syncSliderFill(pct);

    function getStyleLabel(styleKey) {
        if (!bannerStyleGrid) return 'Apple Island';
        const el = bannerStyleGrid.querySelector(`.style-tile[data-style="${styleKey || 'apple'}"]`);
        return (el && el.getAttribute('data-label')) || 'Apple Island';
    }

    function syncBannerStyleTiles(activeStyle) {
        if (!bannerStyleGrid) return;
        const key = activeStyle || 'apple';
        let activeLabel = 'Apple Island';
        bannerStyleGrid.querySelectorAll('.style-tile').forEach(tile => {
            const isMatch = tile.getAttribute('data-style') === key;
            tile.classList.toggle('is-selected', isMatch);
            tile.setAttribute('aria-checked', isMatch ? 'true' : 'false');
            if (isMatch) activeLabel = tile.getAttribute('data-label') || activeLabel;
        });
        if (armedStyleBadge) armedStyleBadge.textContent = activeLabel;
        if (bannerDetailText) bannerDetailText.textContent = `Armed: ${activeLabel} · Click any style to preview`;
    }

    desktopNotificationToggle.checked = getEntitlement(currentSettings).isPro && currentSettings.desktopNotification !== false;
    inPageTopBannerToggle.checked = currentSettings.inPageTopBanner !== false;
    syncBannerStyleTiles(currentSettings.bannerStyle || 'apple');
    if (bannerStudioRow) bannerStudioRow.classList.toggle('is-disabled', !inPageTopBannerToggle.checked);
    soundEnabledToggle.checked = currentSettings.soundEnabled !== false;
    if (titleBadgeAlertToggle) titleBadgeAlertToggle.checked = currentSettings.titleBadgeAlert !== false;
    onlyWhenUnfocusedToggle.checked = Boolean(currentSettings.onlyWhenUnfocused);

    const totalDone = currentSettings.stats?.totalCompletions || 0;
    footerCompletionsCount.textContent = `${totalDone} completed`;

    let vuTimer = null;
    function auditionSound(presetKey) {
        if (window.AIChimeAudio) {
            window.AIChimeAudio.playChime(presetKey, Number(volumeSlider.value) / 100);
        }
        if (topNotifBar) {
            topNotifBar.classList.remove('is-playing');
            void topNotifBar.offsetWidth;
            topNotifBar.classList.add('is-playing');
            if (vuTimer) clearTimeout(vuTimer);
            vuTimer = setTimeout(() => topNotifBar.classList.remove('is-playing'), 460);
        }
    }

    function refreshPlanBadgeAndProView() {
        const ent = getEntitlement(currentSettings);
        planBadgeBtn.textContent = ent.label;
        planBadgeBtn.classList.remove('is-trial', 'is-pro', 'is-free');
        if (ent.mode === 'early_access' || ent.mode === 'pro_lifetime' || ent.mode === 'pro_monthly') {
            planBadgeBtn.classList.add('is-pro');
            proHeadlineText.textContent = 'DoneDing Pro';
            proCurrentStatusChip.textContent = ent.chipText;
            proCurrentStatusChip.classList.add('is-pro');
        } else if (ent.mode === 'trial') {
            planBadgeBtn.classList.add('is-trial');
            proHeadlineText.textContent = 'DoneDing Pro';
            proCurrentStatusChip.textContent = ent.chipText;
            proCurrentStatusChip.classList.remove('is-pro');
        } else {
            planBadgeBtn.classList.add('is-free');
            proHeadlineText.textContent = 'Upgrade to DoneDing Pro';
            proCurrentStatusChip.textContent = ent.chipText;
            proCurrentStatusChip.classList.remove('is-pro');
        }

        desktopNotificationToggle.checked = ent.isPro && currentSettings.desktopNotification !== false;
    }
    refreshPlanBadgeAndProView();

    function updateTopNotificationBar(bannerData) {
        if (bannerData && bannerData.platformName) {
            const sec = bannerData.elapsedMs ? `${(bannerData.elapsedMs / 1000).toFixed(1)}s` : 'Done';
            topNotifAccent.style.backgroundColor = bannerData.brandColor || '#D97757';
            topNotifSite.textContent = `${bannerData.platformName} finished`;
            topNotifTime.textContent = sec;
            topNotifSound.textContent = bannerData.soundLabel || 'Pro Chime';
            topBarLastSound = bannerData.soundPreset || 'pro_chime';
            topNotifBar.classList.add('is-fresh');
        } else if (currentSettings.stats && currentSettings.stats.lastCompletedSite) {
            const st = currentSettings.stats;
            const sec = st.lastCompletedElapsedMs ? `${(st.lastCompletedElapsedMs / 1000).toFixed(1)}s` : 'Done';
            topNotifSite.textContent = `${st.lastCompletedSite} finished`;
            topNotifTime.textContent = sec;
            topNotifSound.textContent = st.lastCompletedSoundLabel || 'Pro Chime';
            topBarLastSound = st.lastCompletedSound || 'pro_chime';
        } else {
            topNotifSite.textContent = 'Listening for AI sessions';
            topNotifTime.textContent = 'Live';
            topNotifSound.textContent = currentSettings.soundEnabled !== false ? 'Pro Chime' : 'Muted';
            topBarLastSound = 'pro_chime';
        }
    }
    updateTopNotificationBar(null);

    topNotifBar.addEventListener('click', () => {
        auditionSound(topBarLastSound);
    });

    function updateStatusIndicators() {
        const isOn = enabledToggle.checked;
        const genCount = liveTabsCache.filter(t => t.isGenerating).length;
        headerStatusLed.classList.toggle('paused', !isOn);
        headerStatusLed.classList.toggle('generating', isOn && genCount > 0);
        headerStatusLed.title = !isOn ? 'Monitor Standby' : (genCount > 0 ? 'AI Generating' : 'Monitor Active');
        if (workbenchRoot) workbenchRoot.classList.toggle('is-standby', !isOn);
        if (standbyPill) standbyPill.setAttribute('aria-hidden', isOn ? 'true' : 'false');
        footerStatusText.textContent = isOn ? '27 AI hosts' : 'Standby mode';
    }
    updateStatusIndicators();

    enabledToggle.addEventListener('change', () => {
        const enabled = enabledToggle.checked;
        currentSettings.enabled = enabled;
        updateStatusIndicators();
        if (hasChromeStorage) chrome.storage.sync.set({ enabled });
    });

    let volumeSaveTimer = null;
    volumeSlider.addEventListener('input', () => {
        volumeLabel.textContent = `${volumeSlider.value}%`;
        syncSliderFill(volumeSlider.value);
        currentSettings.volume = Number(volumeSlider.value) / 100;
        if (hasChromeStorage) {
            if (volumeSaveTimer) clearTimeout(volumeSaveTimer);
            volumeSaveTimer = setTimeout(() => {
                chrome.storage.sync.set({ volume: currentSettings.volume });
            }, 250);
        }
    });

    volumeSlider.addEventListener('change', () => {
        if (volumeSaveTimer) {
            clearTimeout(volumeSaveTimer);
            volumeSaveTimer = null;
        }
        currentSettings.volume = Number(volumeSlider.value) / 100;
        if (hasChromeStorage) chrome.storage.sync.set({ volume: currentSettings.volume });
        if (currentSettings.soundEnabled !== false) {
            auditionSound(topBarLastSound);
        }
    });

    desktopNotificationToggle.addEventListener('change', () => {
        const ent = getEntitlement(currentSettings);
        if (!ent.isPro && desktopNotificationToggle.checked) {
            desktopNotificationToggle.checked = false;
            switchTab('view-pro');
            return;
        }
        currentSettings.desktopNotification = desktopNotificationToggle.checked;
        if (hasChromeStorage) chrome.storage.sync.set({ desktopNotification: desktopNotificationToggle.checked });
    });

    if (testOsNotifBtn) {
        testOsNotifBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            testOsNotifBtn.textContent = 'Sending...';
            testOsNotifBtn.classList.remove('is-sent', 'is-err');
            if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.sendMessage) {
                chrome.runtime.sendMessage({ type: 'TEST_OS_NOTIFICATION' }, (resp) => {
                    if (chrome.runtime.lastError || !resp || !resp.ok) {
                        testOsNotifBtn.textContent = 'Blocked';
                        testOsNotifBtn.classList.add('is-err');
                        if (osNotifDetailText) {
                            osNotifDetailText.textContent = (resp && resp.error) || 'Enable Chrome notifications in Windows/macOS settings';
                        }
                    } else {
                        testOsNotifBtn.textContent = 'Sent';
                        testOsNotifBtn.classList.add('is-sent');
                    }
                    setTimeout(() => {
                        testOsNotifBtn.textContent = 'Test';
                        testOsNotifBtn.classList.remove('is-sent', 'is-err');
                    }, 2600);
                });
            }
        });
    }

    function triggerBannerPreview(btnEl) {
        if (btnEl) {
            btnEl.textContent = 'Showing...';
            btnEl.classList.remove('is-sent', 'is-err');
        }
        if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.sendMessage) {
            chrome.runtime.sendMessage({
                type: 'PREVIEW_TOP_BANNER',
                theme: currentSettings.theme || 'carbon',
                bannerStyle: currentSettings.bannerStyle || 'apple'
            }, (resp) => {
                if (!btnEl) return;
                if (chrome.runtime.lastError || !resp || !resp.ok) {
                    btnEl.textContent = 'Webpage only';
                    btnEl.classList.add('is-err');
                    if (bannerDetailText && resp && resp.error) {
                        bannerDetailText.textContent = resp.error;
                    }
                } else {
                    btnEl.textContent = 'Shown';
                    btnEl.classList.add('is-sent');
                    if (bannerDetailText) {
                        bannerDetailText.textContent = `Armed: ${getStyleLabel(currentSettings.bannerStyle)} · Click any style to preview`;
                    }
                }
                setTimeout(() => {
                    btnEl.textContent = 'Preview ↗';
                    btnEl.classList.remove('is-sent', 'is-err');
                }, 2200);
            });
        }
    }

    inPageTopBannerToggle.addEventListener('change', () => {
        currentSettings.inPageTopBanner = inPageTopBannerToggle.checked;
        if (bannerStudioRow) bannerStudioRow.classList.toggle('is-disabled', !inPageTopBannerToggle.checked);
        if (hasChromeStorage) chrome.storage.sync.set({ inPageTopBanner: inPageTopBannerToggle.checked });
    });

    if (previewBannerBtn) {
        previewBannerBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            triggerBannerPreview(previewBannerBtn);
        });
    }

    if (bannerStyleGrid) {
        bannerStyleGrid.querySelectorAll('.style-tile').forEach(tile => {
            tile.addEventListener('click', () => {
                const entNow = getEntitlement(currentSettings);
                const chosen = tile.getAttribute('data-style') || 'apple';
                if (!entNow.isPro && chosen !== 'apple') {
                    if (inPageTopBannerToggle.checked) {
                        const prev = currentSettings.bannerStyle || 'apple';
                        currentSettings.bannerStyle = chosen;
                        triggerBannerPreview(previewBannerBtn);
                        currentSettings.bannerStyle = prev;
                    }
                    syncBannerStyleTiles('apple');
                    switchTab('view-pro');
                    return;
                }
                currentSettings.bannerStyle = chosen;
                syncBannerStyleTiles(chosen);
                if (hasChromeStorage) chrome.storage.sync.set({ bannerStyle: chosen });
                if (inPageTopBannerToggle.checked) triggerBannerPreview(previewBannerBtn);
            });
        });
    }



    soundEnabledToggle.addEventListener('change', () => {
        currentSettings.soundEnabled = soundEnabledToggle.checked;
        if (hasChromeStorage) chrome.storage.sync.set({ soundEnabled: soundEnabledToggle.checked });
    });

    if (titleBadgeAlertToggle) {
        titleBadgeAlertToggle.addEventListener('change', () => {
            currentSettings.titleBadgeAlert = titleBadgeAlertToggle.checked;
            if (hasChromeStorage) chrome.storage.sync.set({ titleBadgeAlert: titleBadgeAlertToggle.checked });
        });
    }

    onlyWhenUnfocusedToggle.addEventListener('change', () => {
        currentSettings.onlyWhenUnfocused = onlyWhenUnfocusedToggle.checked;
        if (hasChromeStorage) chrome.storage.sync.set({ onlyWhenUnfocused: onlyWhenUnfocusedToggle.checked });
    });

    clearHistoryBtn.addEventListener('click', () => {
        currentSettings.recentCompletions = [];
        if (hasChromeStorage) chrome.storage.sync.set({ recentCompletions: [] });
        renderRecentHistory([]);
    });

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function getSoundForTab(tab, isPro) {
        if (!isPro) return 'pro_chime';
        if (tab.tabId && currentSettings.tabSounds && currentSettings.tabSounds[tab.tabId]) {
            return currentSettings.tabSounds[tab.tabId];
        }
        const pid = tab.platformId || 'generic';
        if (currentSettings.siteSounds && currentSettings.siteSounds[pid]) {
            return currentSettings.siteSounds[pid];
        }
        if (window.AIChimeAudio && window.AIChimeAudio.PLATFORM_DEFAULT_SOUNDS[pid]) {
            return window.AIChimeAudio.PLATFORM_DEFAULT_SOUNDS[pid];
        }
        return currentSettings.soundPreset || 'pro_chime';
    }

    function renderOpenTabs(tabs) {
        liveTabsCache = Array.isArray(tabs) ? tabs : [];
        const openCount = liveTabsCache.length;
        const genCount = liveTabsCache.filter(t => t.isGenerating).length;
        const ent = getEntitlement(currentSettings);

        navSessionsCount.textContent = String(openCount);
        headerTelemetry.textContent = genCount > 0
            ? `${openCount} open · ${genCount} generating`
            : `${openCount} ${openCount === 1 ? 'session' : 'sessions'} open`;
        updateStatusIndicators();

        if (openCount === 0) {
            multiTabList.innerHTML = `
              <div class="empty-state-card">
                <div class="empty-state-title">No AI sessions open</div>
                <div class="empty-state-copy">Open ChatGPT, Claude, Gemini, DeepSeek, Notion, or Perplexity — DoneDing monitors every tab automatically.</div>
                <div class="empty-actions">
                  <button type="button" class="empty-preview-btn" id="emptyPreviewBtn">
                    <svg class="svg-icon-xs" viewBox="0 0 16 16" fill="currentColor"><path d="M4.5 3.4c0-.62.68-1 1.2-.68l7.1 4.6c.48.31.48 1.05 0 1.36l-7.1 4.6c-.52.33-1.2-.06-1.2-.68V3.4Z"/></svg>
                    <span>Preview Chime</span>
                  </button>
                  <button type="button" class="empty-secondary-btn" id="emptyBannerBtn">Banner Styles →</button>
                </div>
              </div>
            `;
            const previewBtn = document.getElementById('emptyPreviewBtn');
            if (previewBtn) { previewBtn.addEventListener('click', () => auditionSound(topBarLastSound)); }
            const bannerBtn = document.getElementById('emptyBannerBtn');
            if (bannerBtn) { bannerBtn.addEventListener('click', () => switchTab('view-alerts')); }
            return;
        }

        const disabledHosts = currentSettings.disabledHosts || {};
        const mutedTabs = currentSettings.mutedTabs || {};

        multiTabList.innerHTML = liveTabsCache.map((tab, index) => {
            const isLockedMultiTab = !ent.isPro && index >= 1;
            const elapsedSec = tab.isGenerating && tab.generationStartTime
                ? Math.max(1, Math.round((Date.now() - tab.generationStartTime) / 1000))
                : null;

            const isChecked = !disabledHosts[tab.hostname] && !mutedTabs[tab.tabId];
            const selectedSound = getSoundForTab(tab, ent.isPro);

            if (isLockedMultiTab) {
                return `
                  <div class="session-row" role="listitem">
                    <div class="session-main">
                      <div class="session-text">
                        <div class="session-host-line">
                          <span class="host-marker" style="background-color: ${escapeHtml(tab.brandColor || '#E05628')}"></span>
                          <span class="session-host">${escapeHtml(tab.platformName)}</span>
                        </div>
                        <div class="session-doc-title" title="${escapeHtml(tab.title)}">${escapeHtml(tab.title)}</div>
                      </div>
                    </div>
                    <div class="session-controls">
                      <button class="unlock-multi-link" title="Unlock multi-tab monitoring in DoneDing Pro">
                        Unlock Multi-Tab →
                      </button>
                      <button class="jump-icon-btn" data-tab-id="${tab.tabId}" data-win-id="${tab.windowId}" title="Switch to tab" aria-label="Switch to tab">
                        <svg class="svg-icon-sm" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                          <path d="M4.5 11.5L11.5 4.5"></path>
                          <polyline points="6 4.5 11.5 4.5 11.5 10"></polyline>
                        </svg>
                      </button>
                    </div>
                  </div>
                `;
            }

            let inlineStateHtml = '';
            if (!isChecked) {
                inlineStateHtml = `<span class="stream-state is-muted">Muted</span>`;
            } else if (tab.isGenerating) {
                inlineStateHtml = `<span class="stream-state" data-gen-start="${tab.generationStartTime || Date.now()}">${elapsedSec || 1}s</span>`;
            } else if (tab.unreadDone) {
                inlineStateHtml = `<span class="stream-state is-ready">Ready</span>`;
            }

            const optionsHtml = SOUND_OPTIONS.map(opt => {
                const proSuffix = (!ent.isPro && opt.key !== 'pro_chime') ? ' · Pro' : '';
                return `<option value="${opt.key}" ${opt.key === selectedSound ? 'selected' : ''}>${opt.label}${proSuffix}</option>`;
            }).join('');

            const bellSvg = isChecked
                ? `<svg class="svg-icon-xs" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2.4a3.6 3.6 0 0 0-3.6 3.6v1.9c0 .6-.2 1.1-.55 1.55l-.5.6c-.26.32-.04.8.37.8h8.56c.41 0 .63-.48.37-.8l-.5-.6a2.3 2.3 0 0 1-.55-1.55V6A3.6 3.6 0 0 0 8 2.4Z"/><path d="M6.6 12.6a1.5 1.5 0 0 0 2.8 0"/></svg>`
                : `<svg class="svg-icon-xs" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.2 2.2l11.6 11.6"/><path d="M6.2 3.1A3.6 3.6 0 0 1 11.6 6v1.9c0 .45.12.88.34 1.25M4.4 6.5v1.4c0 .6-.2 1.1-.55 1.55l-.5.6c-.26.32-.04.8.37.8h6.7"/><path d="M6.6 12.6a1.5 1.5 0 0 0 2.8 0"/></svg>`;

            return `
              <div class="session-row ${isChecked ? '' : 'is-muted'}" role="listitem">
                <div class="session-main">
                  <button type="button" class="mute-icon-btn session-mute-btn ${isChecked ? '' : 'is-muted'}" data-tab-id="${tab.tabId}" data-host="${escapeHtml(tab.hostname)}" data-active="${isChecked ? '1' : '0'}" title="${isChecked ? 'Mute alerts for this session' : 'Unmute alerts for this session'}" aria-label="Toggle session alerts">
                    ${bellSvg}
                  </button>
                  <div class="session-text">
                    <div class="session-host-line">
                      <span class="host-marker" style="background-color: ${escapeHtml(tab.brandColor || '#E6B86A')}"></span>
                      <span class="session-host">${escapeHtml(tab.platformName)}</span>
                      ${inlineStateHtml}
                    </div>
                    <div class="session-doc-title" title="${escapeHtml(tab.title)}">${escapeHtml(tab.title)}</div>
                  </div>
                </div>
                <div class="session-controls">
                  <div class="sound-select-wrap">
                    <select class="site-sound-select" data-tab-id="${tab.tabId}" data-platform-id="${escapeHtml(tab.platformId)}" data-platform-name="${escapeHtml(tab.platformName)}" data-brand-color="${escapeHtml(tab.brandColor || '#E6B86A')}" title="Select tone for ${escapeHtml(tab.platformName)}">
                      ${optionsHtml}
                    </select>
                    <svg class="select-chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                      <polyline points="4.5 6.5 8 10 11.5 6.5"></polyline>
                    </svg>
                  </div>
                  <button class="jump-icon-btn" data-tab-id="${tab.tabId}" data-win-id="${tab.windowId}" title="Switch to tab" aria-label="Switch to tab">
                    <svg class="svg-icon-sm" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M4.5 11.5L11.5 4.5"></path>
                      <polyline points="6 4.5 11.5 4.5 11.5 10"></polyline>
                    </svg>
                  </button>
                </div>
              </div>
            `;
        }).join('');

        multiTabList.querySelectorAll('.unlock-multi-link').forEach(btn => {
            btn.addEventListener('click', () => switchTab('view-pro'));
        });

        multiTabList.querySelectorAll('.session-mute-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const host = btn.getAttribute('data-host');
                const tabId = btn.getAttribute('data-tab-id');
                const wasActive = btn.getAttribute('data-active') === '1';
                const disabledMap = { ...(currentSettings.disabledHosts || {}) };
                const mutedMap = { ...(currentSettings.mutedTabs || {}) };
                if (!wasActive) {
                    delete disabledMap[host];
                    delete mutedMap[tabId];
                } else {
                    mutedMap[tabId] = true;
                }
                currentSettings.disabledHosts = disabledMap;
                currentSettings.mutedTabs = mutedMap;
                if (hasChromeStorage) {
                    chrome.storage.sync.set({ disabledHosts: disabledMap, mutedTabs: mutedMap });
                }
                renderOpenTabs(liveTabsCache);
            });
        });

        multiTabList.querySelectorAll('.site-sound-select').forEach(sel => {
            sel.addEventListener('change', () => {
                const entNow = getEntitlement(currentSettings);
                const chosen = sel.value;

                if (!entNow.isPro && chosen !== 'pro_chime') {
                    auditionSound(chosen);
                    sel.value = 'pro_chime';
                    switchTab('view-pro');
                    return;
                }

                const tabId = sel.getAttribute('data-tab-id');
                const pid = sel.getAttribute('data-platform-id');
                const pname = sel.getAttribute('data-platform-name');
                const bcolor = sel.getAttribute('data-brand-color') || '#D97757';

                const siteMap = { ...(currentSettings.siteSounds || {}) };
                const tabMap = { ...(currentSettings.tabSounds || {}) };
                siteMap[pid] = chosen;
                if (tabId) tabMap[tabId] = chosen;

                currentSettings.siteSounds = siteMap;
                currentSettings.tabSounds = tabMap;

                if (hasChromeStorage) {
                    chrome.storage.sync.set({ siteSounds: siteMap, tabSounds: tabMap });
                }

                const soundObj = SOUND_OPTIONS.find(s => s.key === chosen);
                topBarLastSound = chosen;
                topNotifAccent.style.backgroundColor = bcolor;
                topNotifSite.textContent = `${pname} tone updated`;
                topNotifTime.textContent = 'Saved';
                topNotifSound.textContent = soundObj ? soundObj.label : chosen;
                topNotifBar.classList.add('is-fresh');

                auditionSound(chosen);
            });
        });

        multiTabList.querySelectorAll('.jump-icon-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const tabId = Number(btn.getAttribute('data-tab-id'));
                const windowId = Number(btn.getAttribute('data-win-id'));
                if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.sendMessage) {
                    chrome.runtime.sendMessage({ type: 'FOCUS_AI_TAB', tabId, windowId }, () => {
                        window.close();
                    });
                }
            });
        });
    }

    function renderRecentHistory(items) {
        const list = Array.isArray(items) ? items : [];
        if (list.length === 0) {
            recentHistoryList.innerHTML = `<div class="empty-notice">No completed responses logged yet.</div>`;
            return;
        }
        recentHistoryList.innerHTML = list.slice(0, 6).map(item => {
            const sec = ((item.elapsedMs || 0) / 1000).toFixed(1);
            const sLabel = item.soundLabel || 'Pro Chime';
            const clickable = item.tabId ? 'is-clickable' : '';
            return `
              <div class="log-row ${clickable}" role="listitem" data-tab-id="${item.tabId || ''}" data-win-id="${item.windowId || ''}" title="${item.tabId ? 'Click to focus tab' : ''}">
                <div class="log-left">
                  <span class="host-marker" style="background-color: ${escapeHtml(item.brandColor || '#E6B86A')}"></span>
                  <span class="log-host">${escapeHtml(item.platformName)}</span>
                  <span class="log-sound-tag">${escapeHtml(sLabel)}</span>
                </div>
                <span class="log-duration">${sec}s</span>
              </div>
            `;
        }).join('');

        recentHistoryList.querySelectorAll('.log-row.is-clickable').forEach(row => {
            row.addEventListener('click', () => {
                const tabId = Number(row.getAttribute('data-tab-id'));
                const windowId = Number(row.getAttribute('data-win-id'));
                if (tabId && typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.sendMessage) {
                    chrome.runtime.sendMessage({ type: 'FOCUS_AI_TAB', tabId, windowId }, () => {
                        window.close();
                    });
                }
            });
        });
    }

    function fetchOpenTabs() {
        if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.sendMessage) {
            chrome.runtime.sendMessage({ type: 'GET_ALL_AI_TABS' }, (resp) => {
                if (resp && Array.isArray(resp.tabs)) {
                    renderOpenTabs(resp.tabs);
                }
            });
        }
    }

    refreshTabsBtn.addEventListener('click', fetchOpenTabs);

    if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.onMessage) {
        chrome.runtime.onMessage.addListener((msg) => {
            if (msg && msg.type === 'TAB_REGISTRY_UPDATED') {
                renderOpenTabs(msg.tabs);
                if (msg.banner) {
                    updateTopNotificationBar(msg.banner);
                    if (typeof msg.banner.totalCompletions === 'number') {
                        currentSettings.stats = { ...(currentSettings.stats || {}), totalCompletions: msg.banner.totalCompletions };
                        footerCompletionsCount.textContent = `${msg.banner.totalCompletions} completed`;
                    }
                    if (Array.isArray(msg.banner.recentCompletions)) {
                        currentSettings.recentCompletions = msg.banner.recentCompletions;
                        renderRecentHistory(msg.banner.recentCompletions);
                    }
                }
            }
            return false;
        });
    }

    // Update generating timers in-place so open sound <select> menus never close
    setInterval(() => {
        const timers = multiTabList.querySelectorAll('.stream-state[data-gen-start]');
        if (timers.length === 0) return;
        const now = Date.now();
        timers.forEach((el) => {
            const started = Number(el.getAttribute('data-gen-start'));
            if (started) {
                const sec = Math.max(1, Math.round((now - started) / 1000));
                el.textContent = `${sec}s`;
            }
        });
    }, 1000);

    renderRecentHistory(currentSettings.recentCompletions || []);
    fetchOpenTabs();
});
