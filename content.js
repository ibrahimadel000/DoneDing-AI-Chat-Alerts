// DoneDing v10.0 — Content Script for 27 AI Chat Platforms (with v8.3 Notion AI Chat Detector)
(function() {
    'use strict';

    window.dispatchEvent(new CustomEvent('__doneding_cleanup__'));

    let isActiveInstance = true;
    let pollIntervalId = null;
    let mutationObserver = null;
    let titleFlashTimer = null;
    let stopDebounceTimer = null;
    let evalThrottleTimer = null;
    const cleanupCallbacks = [];

    window.addEventListener('__doneding_cleanup__', () => {
        isActiveInstance = false;
        if (pollIntervalId) clearInterval(pollIntervalId);
        if (mutationObserver) mutationObserver.disconnect();
        if (titleFlashTimer) clearInterval(titleFlashTimer);
        if (stopDebounceTimer) clearTimeout(stopDebounceTimer);
        if (evalThrottleTimer) clearTimeout(evalThrottleTimer);
        while (cleanupCallbacks.length > 0) {
            const fn = cleanupCallbacks.pop();
            try { fn(); } catch (e) {}
        }
    }, { once: true });

    function isElementVisible(el) {
        if (!el || !el.isConnected) return false;
        const style = window.getComputedStyle(el);
        if (!style || style.display === 'none' || style.visibility === 'hidden' || parseFloat(style.opacity || '1') < 0.05) {
            return false;
        }
        const rect = el.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) return true;
        if (style.display === 'contents' && el.firstElementChild) {
            const childRect = el.firstElementChild.getBoundingClientRect();
            return childRect.width > 0 && childRect.height > 0;
        }
        return false;
    }

    function isInsideNavOrMenu(el) {
        if (!el || !el.closest) return false;
        if (el.closest('chat-window, model-response, input-area-v2, .input-area, .send-button-container, ms-prompt-input-wrapper')) {
            return false;
        }
        return Boolean(el.closest(
            'nav, aside, mat-sidenav, side-navigation-v2, .conversations-container, ' +
            '[role="navigation"], [role="menu"], [role="menubar"], [role="listbox"], ' +
            '.cdk-overlay-container, .mat-mdc-menu-panel'
        ));
    }

    function queryAllDeep(selector, root = document) {
        const results = [];
        try {
            results.push(...root.querySelectorAll(selector));
            const hosts = root.querySelectorAll(
                'chat-window, input-area-v2, .input-area, .send-button-container, stop-button, bard-avatar, model-response, ms-prompt-input-wrapper'
            );
            for (const h of hosts) {
                if (h.shadowRoot) {
                    results.push(...h.shadowRoot.querySelectorAll(selector));
                }
            }
        } catch (e) {}
        return results;
    }

    function checkGeminiGenerating() {
        const stopBtns = queryAllDeep(
            'stop-button, ' +
            'button[data-test-id="stop-button"], ' +
            'button[data-testid="stop-button"], ' +
            'button.send-button.stop, ' +
            'button.stop, ' +
            'button[aria-label*="Stop response" i], ' +
            'button[aria-label*="Stop generating" i], ' +
            'button[aria-label*="Stop running" i], ' +
            'button[aria-label*="إيقاف الرد" i], ' +
            'button[aria-label*="إيقاف" i], ' +
            'button[aria-label*="Stop" i]'
        );
        for (const btn of stopBtns) {
            if (isElementVisible(btn) && !isInsideNavOrMenu(btn) && !isLikelyNonAIStopButton(btn)) {
                return true;
            }
        }

        const inputContainers = document.querySelectorAll(
            'input-area-v2, .input-area, .send-button-container, input-container, chat-window, ms-prompt-input-wrapper'
        );
        for (const container of inputContainers) {
            if (!isElementVisible(container) || isInsideNavOrMenu(container)) continue;

            const stopIndicators = queryAllDeep(
                '.stop-icon, mat-icon[fonticon="stop"], mat-icon[data-mat-icon-name="stop"], ' +
                'mat-icon, .google-symbols, .google-material-icons',
                container
            );
            for (const icon of stopIndicators) {
                if (!isElementVisible(icon) || isInsideNavOrMenu(icon)) continue;
                const txt = (
                    (icon.getAttribute('fonticon') || '') + ' ' +
                    (icon.getAttribute('data-mat-icon-name') || '') + ' ' +
                    (icon.textContent || '')
                ).trim().toLowerCase();
                const isExplicitStopEl =
                    icon.classList.contains('stop-icon') ||
                    /\b(stop|stop_circle)\b/.test(txt);
                if (isExplicitStopEl) {
                    const parentBtn = icon.closest('button, [role="button"]');
                    if (!parentBtn || !isLikelyNonAIStopButton(parentBtn)) return true;
                }
            }
        }

        // Fallback: active Gemini response streaming indicators on the latest response only
        const streamingEl = queryAllDeep(
            'bard-avatar[streaming="true"], bard-avatar.streaming, model-response:last-of-type [aria-busy="true"]'
        ).find(el => isElementVisible(el) && !isInsideNavOrMenu(el));
        if (streamingEl) {
            return true;
        }

        return false;
    }

    function checkClaudeGenerating() {
        const stopSelectors = [
            'button[aria-label*="Stop Response" i]',
            'button[aria-label*="Stop generating" i]',
            'button[aria-label*="Stop" i]',
            'button[aria-label*="إيقاف" i]',
            'button[data-testid*="stop" i]',
            '[data-is-streaming="true"]'
        ];
        const els = document.querySelectorAll(stopSelectors.join(', '));
        for (const el of els) {
            if (isElementVisible(el) && !isInsideNavOrMenu(el) && !isLikelyNonAIStopButton(el)) return true;
        }

        const buttons = document.querySelectorAll('fieldset button, form button');
        for (const btn of buttons) {
            if (!isElementVisible(btn) || isInsideNavOrMenu(btn) || isLikelyNonAIStopButton(btn)) continue;
            const label = ((btn.getAttribute('aria-label') || '') + ' ' + (btn.textContent || '')).trim().toLowerCase();
            if (label.includes('stop response') || label === 'stop' || label.includes('إيقاف')) {
                return true;
            }
        }
        return false;
    }

    function checkChatGPTGenerating() {
        const stopBtns = document.querySelectorAll(
            'button[data-testid="stop-button"], ' +
            '#composer-submit-button[data-testid="stop-button"], ' +
            'button[aria-label*="Stop streaming" i], ' +
            'button[aria-label*="Stop generating" i], ' +
            'button[aria-label*="Stop response" i], ' +
            'button[aria-label*="إيقاف" i], ' +
            'button[aria-label*="Arrêter" i], ' +
            'button[aria-label*="Detener" i], ' +
            'button[aria-label*="停止" i], ' +
            'button[aria-label*="Stop" i], ' +
            '.result-streaming, ' +
            '[data-is-streaming="true"]'
        );
        for (const el of stopBtns) {
            if (isElementVisible(el) && !isInsideNavOrMenu(el) && !isLikelyNonAIStopButton(el)) return true;
        }

        // Fallback: inspect ChatGPT's #composer-submit-button for a stop-square SVG or localized stop label
        const submitBtn = document.querySelector('#composer-submit-button, form button[data-testid*="stop" i]');
        if (submitBtn && isElementVisible(submitBtn) && !isInsideNavOrMenu(submitBtn) && !isLikelyNonAIStopButton(submitBtn)) {
            const meta = (
                (submitBtn.getAttribute('aria-label') || '') + ' ' +
                (submitBtn.getAttribute('data-testid') || '') + ' ' +
                (submitBtn.getAttribute('title') || '')
            ).toLowerCase();
            if (/(stop|cancel|إيقاف|ايقاف|arrêter|detener|停止|остановить|parar|durdur)/i.test(meta)) {
                return true;
            }
            const svg = submitBtn.querySelector('svg');
            if (svg && !submitBtn.disabled) {
                const rects = svg.querySelectorAll('rect');
                const paths = svg.querySelectorAll('path');
                if (rects.length === 1 && paths.length === 0) {
                    return true;
                }
            }
        }
        return false;
    }

    const notionIdleSvgByComposer = new WeakMap();

    function isInsideNotionSettings(el) {
        if (!el || el.nodeType !== 1) return false;
        if (el.closest('.notion-settings, [class*="settings-modal" i], [aria-label*="Settings" i], [aria-label*="الإعدادات" i]')) {
            return true;
        }
        const dialog = el.closest('[role="dialog"]');
        if (dialog) {
            const txt = (dialog.textContent || '').slice(0, 400);
            if (/\b(My account|My settings|My notifications|Workspace settings|Billing|Upgrade plan|Security & data|Connections)\b/i.test(txt)) {
                return true;
            }
        }
        return false;
    }

    function getNotionAIChatContainers() {
        const containers = [];
        const inputs = document.querySelectorAll('[contenteditable="true"], textarea, [role="textbox"]');
        for (const inp of inputs) {
            if (!isElementVisible(inp)) continue;
            if (inp.closest('.notion-page-content') && !inp.closest('.notion-overlay-container')) continue;
            if (isInsideNotionSettings(inp)) continue;

            const rect = inp.getBoundingClientRect();
            if (rect.width < 90 || rect.height > 320) continue;

            let composerBox = inp.parentElement;
            for (let i = 0; i < 6 && composerBox && composerBox !== document.body; i++) {
                const r = composerBox.getBoundingClientRect();
                const btns = composerBox.querySelectorAll('button, [role="button"]');
                if (btns.length >= 1 && r.height >= 28 && r.height <= 260 && r.width >= 150 && r.width <= 960) {
                    break;
                }
                composerBox = composerBox.parentElement;
            }
            if (composerBox && composerBox !== document.body) {
                containers.push({ input: inp, composerBox });
            }
        }
        return containers;
    }

    function getComposerPrimaryButton(composerBox) {
        const btns = Array.from(composerBox.querySelectorAll('button, [role="button"]')).filter(b => {
            if (!isElementVisible(b)) return false;
            const r = b.getBoundingClientRect();
            return r.width >= 18 && r.width <= 52 && r.height >= 18 && r.height <= 52 && Boolean(b.querySelector('svg'));
        });
        if (btns.length === 0) return null;
        btns.sort((a, b) => {
            const ra = a.getBoundingClientRect();
            const rb = b.getBoundingClientRect();
            return (rb.right + rb.bottom * 0.5) - (ra.right + ra.bottom * 0.5);
        });
        return btns[0];
    }

    function isButtonDisabledOrDimmed(btn) {
        if (!btn) return true;
        if (btn.disabled || btn.getAttribute('aria-disabled') === 'true') return true;
        const style = window.getComputedStyle(btn);
        if (style.pointerEvents === 'none' || style.cursor === 'not-allowed' || style.cursor === 'default') return true;
        if (parseFloat(style.opacity || '1') < 0.65) return true;
        return false;
    }

    if (location.hostname.includes('notion')) {
        const onNotionInput = () => {
            if (!isActiveInstance) return;
            const chatContainers = getNotionAIChatContainers();
            for (const c of chatContainers) {
                const txt = (c.input.textContent || c.input.value || '').trim();
                if (txt.length > 0) {
                    const primaryBtn = getComposerPrimaryButton(c.composerBox);
                    const svg = primaryBtn?.querySelector('svg');
                    if (svg && !notionIdleSvgByComposer.has(c.composerBox)) {
                        notionIdleSvgByComposer.set(c.composerBox, svg.innerHTML);
                    }
                }
            }
        };
        window.addEventListener('input', onNotionInput, true);
        cleanupCallbacks.push(() => window.removeEventListener('input', onNotionInput, true));
    }

    function checkNotionGenerating() {
        const clickable = document.querySelectorAll(
            'button, [role="button"], [data-testid*="stop" i], [aria-label*="stop" i]'
        );

        for (const el of clickable) {
            if (!isElementVisible(el)) continue;
            if (isInsideNotionSettings(el)) continue;

            const aria = (el.getAttribute('aria-label') || '').trim().toLowerCase();
            const title = (el.getAttribute('title') || '').trim().toLowerCase();
            if (
                aria === 'stop' ||
                aria.includes('stop generating') ||
                aria.includes('stop writing') ||
                aria.includes('stop response') ||
                aria.includes('إيقاف') ||
                title === 'stop' ||
                title.includes('stop generating') ||
                title.includes('esc to stop')
            ) {
                return true;
            }

            const text = (el.textContent || '').trim().toLowerCase();
            if (/^(stop|stop generating|stop writing|esc to stop|إيقاف)$/i.test(text)) {
                return true;
            }
        }

        const overlaysAndPanels = document.querySelectorAll(
            '.notion-overlay-container, [class*="notion-ai" i], [class*="ai-panel" i], [class*="ai-chat" i], aside, [role="complementary"], [role="dialog"]'
        );
        for (const container of overlaysAndPanels) {
            if (!isElementVisible(container) || isInsideNotionSettings(container)) continue;
            const text = container.textContent || '';
            if (/\b(Stop generating|Esc to stop|Writing\.{2,3}|Thinking\.{2,3}|Generating\.{2,3}|Searching\.{2,3}|Reading\.{2,3}|Analyzing\.{2,3})/i.test(text)) {
                return true;
            }
        }

        const chatContainers = getNotionAIChatContainers();
        for (const c of chatContainers) {
            const primaryBtn = getComposerPrimaryButton(c.composerBox);
            if (!primaryBtn) continue;
            const svg = primaryBtn.querySelector('svg');
            if (!svg) continue;

            const inputTxt = (c.input.textContent || c.input.value || '').trim();
            const isDisabled = isButtonDisabledOrDimmed(primaryBtn);

            if (isDisabled && !notionIdleSvgByComposer.has(c.composerBox)) {
                notionIdleSvgByComposer.set(c.composerBox, svg.innerHTML);
            }

            const rects = svg.querySelectorAll('rect');
            const paths = svg.querySelectorAll('path');
            if (rects.length === 1 && paths.length <= 1 && !isDisabled) {
                return true;
            }

            const idleSvg = notionIdleSvgByComposer.get(c.composerBox);
            if (idleSvg && svg.innerHTML !== idleSvg && !isDisabled) {
                return true;
            }

            if (inputTxt.length === 0 && !isDisabled) {
                const aria = (primaryBtn.getAttribute('aria-label') || '').toLowerCase();
                if (!aria.includes('voice') && !aria.includes('audio') && !aria.includes('attach') && !aria.includes('add')) {
                    return true;
                }
            }
        }

        return false;
    }

    function checkDeepSeekGenerating() {
        if (checkGenericAIGenerating()) return true;
        const inputBtns = document.querySelectorAll('[class*="chat-input"] [role="button"], [class*="ds-icon-button"], [role="button"]');
        for (const b of inputBtns) {
            if (!isElementVisible(b) || isInsideNavOrMenu(b) || isLikelyNonAIStopButton(b)) continue;
            const aria = ((b.getAttribute('aria-label') || '') + ' ' + (b.getAttribute('title') || '')).toLowerCase();
            if (/(stop|停止|إيقاف)/i.test(aria)) return true;
            // DeepSeek's active stop button often renders a single <rect> stop square inside a circular icon button
            if (b.closest('[class*="chat-input"], form, [class*="ds-"]') && b.getAttribute('aria-disabled') !== 'true') {
                const svg = b.querySelector('svg');
                if (svg) {
                    const rects = svg.querySelectorAll('rect');
                    const paths = svg.querySelectorAll('path');
                    if (rects.length === 1 && paths.length === 0) return true;
                }
            }
        }
        return false;
    }

    const NON_AI_STOP_RE = /\b(stop sharing|stop recording|stop video|stop audio|stop server|stop preview|stop playing|stop cast|stop screen|stop playback|stop timer|stop listening|stop reading|stop speaking|stop voice|stop dictation)\b/i;

    function isLikelyNonAIStopButton(el) {
        if (!el) return false;
        const combined = (
            (el.getAttribute('aria-label') || '') + ' ' +
            (el.getAttribute('title') || '') + ' ' +
            (el.textContent || '')
        ).trim();
        return NON_AI_STOP_RE.test(combined);
    }

    function checkGenericAIGenerating() {
        const stopBtns = document.querySelectorAll(
            'button[aria-label*="Stop" i], ' +
            'button[data-testid*="stop" i], ' +
            'button[data-test-id*="stop" i], ' +
            'button[title*="Stop" i], ' +
            '[role="button"][aria-label*="Stop" i], ' +
            '[role="button"][title*="Stop" i], ' +
            'button[aria-label*="Cancel" i][class*="stop" i], ' +
            'button[aria-label*="Abort" i], ' +
            'button[aria-label*="إيقاف" i], ' +
            'button[aria-label*="ايقاف" i], ' +
            'button[aria-label*="Arrêter" i], ' +
            'button[aria-label*="Detener" i], ' +
            'button[aria-label*="Stoppen" i], ' +
            'button[aria-label*="停止" i], ' +
            'button[aria-label*="Остановить" i], ' +
            'button[aria-label*="Parar" i], ' +
            'button[aria-label*="Durdur" i], ' +
            '[data-is-streaming="true"], ' +
            '[data-streaming="true"]'
        );
        for (const stopBtn of stopBtns) {
            if (isElementVisible(stopBtn) && !isInsideNavOrMenu(stopBtn) && !isLikelyNonAIStopButton(stopBtn)) {
                return true;
            }
        }

        const buttons = document.querySelectorAll('button, [role="button"]');
        for (const btn of buttons) {
            if (!isElementVisible(btn) || isInsideNavOrMenu(btn) || isLikelyNonAIStopButton(btn)) continue;
            const text = (btn.textContent || '').trim().toLowerCase();
            if (
                text === 'stop' ||
                text === 'stop generating' ||
                text === 'stop responding' ||
                text === 'stop response' ||
                text === 'stop streaming' ||
                text === 'إيقاف' ||
                text === '停止'
            ) {
                return true;
            }
        }
        return false;
    }

    const PLATFORM_CATALOG = [
        { id: 'gemini', match: h => h.includes('gemini.google.com'), name: 'Google Gemini', color: '#D97757', check: checkGeminiGenerating },
        { id: 'aistudio', match: h => h.includes('aistudio.google.com'), name: 'AI Studio', color: '#C26D53', check: checkGeminiGenerating },
        { id: 'notebooklm', match: h => h.includes('notebooklm.google.com'), name: 'NotebookLM', color: '#2E9077', check: checkGeminiGenerating },
        { id: 'claude', match: h => h.includes('claude.ai'), name: 'Claude', color: '#D97757', check: checkClaudeGenerating },
        { id: 'chatgpt', match: h => h.includes('chatgpt.com') || h.includes('openai.com'), name: 'ChatGPT', color: '#10A37F', check: checkChatGPTGenerating },
        { id: 'notion', match: h => /notion\.(com|so|site)$/.test(h) || h.includes('notion'), name: 'Notion AI', color: '#8A847C', check: checkNotionGenerating },
        { id: 'deepseek', match: h => h.includes('deepseek.com'), name: 'DeepSeek', color: '#3B82F6', check: checkDeepSeekGenerating },
        { id: 'perplexity', match: h => h.includes('perplexity.ai'), name: 'Perplexity', color: '#20B2AA', check: checkGenericAIGenerating },
        { id: 'copilot', match: h => h.includes('copilot.microsoft.com') || h.includes('m365.cloud.microsoft'), name: 'Copilot', color: '#D97706', check: checkGenericAIGenerating },
        { id: 'grok', match: (h, path) => h.includes('grok.com') || (h.includes('x.com') && path.startsWith('/i/grok')), name: 'Grok', color: '#E11D48', check: checkGenericAIGenerating },
        { id: 'poe', match: h => h.includes('poe.com'), name: 'Poe', color: '#C084FC', check: checkGenericAIGenerating },
        { id: 'mistral', match: h => h.includes('mistral.ai'), name: 'Mistral Le Chat', color: '#EA580C', check: checkGenericAIGenerating },
        { id: 'qwen', match: h => h.includes('qwen.ai') || h.includes('qwenlm.ai'), name: 'Qwen Chat', color: '#0284C7', check: checkGenericAIGenerating },
        { id: 'kimi', match: h => h.includes('moonshot.cn') || h.includes('kimi.ai') || h.includes('kimi.com'), name: 'Kimi AI', color: '#0D9488', check: checkGenericAIGenerating },
        { id: 'huggingchat', match: (h, path) => h.includes('huggingface.co') && path.startsWith('/chat'), name: 'HuggingChat', color: '#CA8A04', check: checkGenericAIGenerating },
        { id: 'meta', match: h => h.includes('meta.ai'), name: 'Meta AI', color: '#2563EB', check: checkGenericAIGenerating },
        { id: 'phind', match: h => h.includes('phind.com'), name: 'Phind', color: '#16A34A', check: checkGenericAIGenerating },
        { id: 'you', match: h => h.includes('you.com'), name: 'You.com', color: '#0284C7', check: checkGenericAIGenerating },
        { id: 'cohere', match: h => h.includes('cohere.com'), name: 'Cohere Coral', color: '#DB2777', check: checkGenericAIGenerating },
        { id: 'v0', match: h => h.includes('v0.dev') || h.includes('v0.app'), name: 'Vercel v0', color: '#A8A298', check: checkGenericAIGenerating },
        { id: 'bolt', match: h => h.includes('bolt.new'), name: 'Bolt.new', color: '#D97706', check: checkGenericAIGenerating },
        { id: 'lovable', match: h => h.includes('lovable.dev'), name: 'Lovable', color: '#E11D48', check: checkGenericAIGenerating },
        { id: 'replit', match: h => h.includes('replit.com'), name: 'Replit AI', color: '#EA580C', check: checkGenericAIGenerating },
        { id: 'character', match: h => h.includes('character.ai'), name: 'Character.AI', color: '#CA8A04', check: checkGenericAIGenerating },
        { id: 'pi', match: h => h.includes('pi.ai'), name: 'Pi AI', color: '#15803D', check: checkGenericAIGenerating },
        { id: 'duck', match: h => h.includes('duck.ai'), name: 'Duck.ai', color: '#DC2626', check: checkGenericAIGenerating },
        { id: 'blackbox', match: h => h.includes('blackbox.ai'), name: 'Blackbox AI', color: '#78736A', check: checkGenericAIGenerating },
        { id: 'manus', match: h => h.includes('manus.im'), name: 'Manus AI', color: '#18181B', check: checkGenericAIGenerating },
        { id: 'genspark', match: h => h.includes('genspark.ai'), name: 'Genspark', color: '#0EA5E9', check: checkGenericAIGenerating },
        { id: 'zai', match: h => h.includes('z.ai') || h.includes('chatglm.cn'), name: 'Z.ai / GLM', color: '#6366F1', check: checkGenericAIGenerating },
        { id: 't3chat', match: h => h.includes('t3.chat'), name: 'T3 Chat', color: '#EC4899', check: checkGenericAIGenerating },
        { id: 'lmarena', match: h => h.includes('lmarena.ai') || h.includes('arena.ai'), name: 'LMArena', color: '#F59E0B', check: checkGenericAIGenerating },
        { id: 'openrouter', match: (h, path) => h.includes('openrouter.ai') && path.startsWith('/chat'), name: 'OpenRouter Chat', color: '#8B5CF6', check: checkGenericAIGenerating },
        { id: 'minimax', match: h => h.includes('minimax.io'), name: 'MiniMax', color: '#EF4444', check: checkGenericAIGenerating },
        { id: 'typingmind', match: h => h.includes('typingmind.com'), name: 'TypingMind', color: '#2563EB', check: checkGenericAIGenerating },
        { id: 'abacus', match: h => h.includes('abacus.ai'), name: 'Abacus ChatLLM', color: '#14B8A6', check: checkGenericAIGenerating },
        { id: 'venice', match: h => h.includes('venice.ai'), name: 'Venice AI', color: '#DC2626', check: checkGenericAIGenerating },
        { id: 'kagi', match: (h, path) => h.includes('kagi.com') && path.startsWith('/assistant'), name: 'Kagi Assistant', color: '#F59E0B', check: checkGenericAIGenerating }
    ];

    function getPlatformInfo() {
        const host = location.hostname.toLowerCase();
        const path = (location.pathname || '').toLowerCase();
        for (const p of PLATFORM_CATALOG) {
            if (p.match(host, path)) return p;
        }
        return null;
    }

    function getCleanTabTitle() {
        const platform = getPlatformInfo();
        return (document.title || '').replace(/^\[Ready\]\s*/, '').replace(/^🔔\s*(\[Done\]\s*)?/, '').trim() || (platform ? platform.name : 'AI Chat');
    }

    function checkIsGenerating() {
        const platform = getPlatformInfo();
        return platform ? platform.check() : false;
    }

    let originalTitle = null;

    function triggerTitleAlert() {
        if (document.hasFocus()) return;
        if (titleFlashTimer) return;
        originalTitle = getCleanTabTitle();
        let toggle = true;
        titleFlashTimer = setInterval(() => {
            if (!isActiveInstance || document.hasFocus()) {
                clearTitleAlert();
                return;
            }
            document.title = toggle ? `[Ready] ${originalTitle}` : originalTitle;
            toggle = !toggle;
        }, 1200);
    }

    function clearTitleAlert() {
        if (titleFlashTimer) {
            clearInterval(titleFlashTimer);
            titleFlashTimer = null;
            if (originalTitle) {
                document.title = originalTitle;
            }
        }
        syncStateWithBackground(false, true);
    }

    const onVisibilityChange = () => {
        if (!document.hidden) clearTitleAlert();
    };
    window.addEventListener('focus', clearTitleAlert);
    document.addEventListener('visibilitychange', onVisibilityChange);
    cleanupCallbacks.push(() => {
        window.removeEventListener('focus', clearTitleAlert);
        document.removeEventListener('visibilitychange', onVisibilityChange);
    });

    let isGenerating = false;
    let generationStartTime = 0;

    function syncStateWithBackground(currentlyGenerating, clearUnread = false) {
        if (!isActiveInstance) return;
        if (typeof chrome === 'undefined' || !chrome.runtime || !chrome.runtime.sendMessage) return;
        const platform = getPlatformInfo();
        if (!platform) return;
        try {
            chrome.runtime.sendMessage({
                type: 'TAB_STATE_SYNC',
                platformId: platform.id,
                platformName: platform.name,
                brandColor: platform.color,
                hostname: location.hostname,
                title: getCleanTabTitle(),
                isGenerating: Boolean(currentlyGenerating),
                generationStartTime: currentlyGenerating ? generationStartTime : null,
                clearUnread
            });
        } catch (e) {}
    }

    function onGenerationComplete(elapsedMs) {
        if (!isActiveInstance) return;
        const platform = getPlatformInfo();
        if (!platform) return;
        const tabFocused = document.hasFocus() && !document.hidden;

        if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.sendMessage) {
            try {
                chrome.runtime.sendMessage({
                    type: 'AI_GENERATION_COMPLETED',
                    platformId: platform.id,
                    platformName: platform.name,
                    brandColor: platform.color,
                    hostname: location.hostname,
                    title: getCleanTabTitle(),
                    elapsedMs,
                    tabFocused
                }, (resp) => {
                    if (chrome.runtime.lastError || !resp || resp.muted) return;

                    if (resp.soundEnabled && !resp.played && window.AIChimeAudio && resp.soundPreset) {
                        window.AIChimeAudio.playChime(resp.soundPreset, resp.volume ?? 0.85);
                    }

                    if (resp.titleBadgeAlert !== false) {
                        triggerTitleAlert();
                    }
                });
            } catch (e) {}
        }
    }

    let userCancelledAt = 0;

    function isStopControlElement(el) {
        if (!el || el.nodeType !== 1) return false;
        const target = el.closest
            ? el.closest('stop-button, button, [role="button"]')
            : el;
        if (!target) return false;

        if (target.tagName === 'STOP-BUTTON') return true;
        if (target.matches && target.matches('.send-button.stop, button.stop')) return true;
        if (target.closest && target.closest('stop-button')) return true;

        const cls = typeof target.className === 'string' ? target.className : '';
        const iconEl = target.querySelector ? target.querySelector('mat-icon, .google-symbols, .google-material-icons') : null;
        const iconMeta = iconEl
            ? ((iconEl.getAttribute('fonticon') || '') + ' ' + (iconEl.getAttribute('data-mat-icon-name') || '') + ' ' + (iconEl.textContent || ''))
            : '';

        const meta = (
            (target.getAttribute('aria-label') || '') + ' ' +
            (target.getAttribute('title') || '') + ' ' +
            (target.getAttribute('data-testid') || '') + ' ' +
            (target.getAttribute('data-test-id') || '') + ' ' +
            cls + ' ' +
            iconMeta + ' ' +
            (target.textContent || '')
        ).toLowerCase();

        return (
            meta.includes('stop') ||
            meta.includes('cancel') ||
            meta.includes('إيقاف') ||
            meta.includes('ايقاف') ||
            meta.includes('arrêter') ||
            meta.includes('detener')
        );
    }

    const onCancelPointer = (e) => {
        if (!isActiveInstance || !isGenerating) return;
        if ((Date.now() - generationStartTime) < 350) return;
        const path = typeof e.composedPath === 'function' ? e.composedPath() : [e.target];
        for (const node of path) {
            if (node && node.nodeType === 1 && isStopControlElement(node)) {
                userCancelledAt = Date.now();
                return;
            }
        }
    };

    const onCancelKeyDown = (e) => {
        if (!isActiveInstance || !isGenerating) return;
        if ((Date.now() - generationStartTime) < 350) return;
        if (e.key === 'Escape') {
            userCancelledAt = Date.now();
        } else if ((e.key === 'Enter' || e.key === ' ') && e.target && isStopControlElement(e.target)) {
            userCancelledAt = Date.now();
        }
    };

    window.addEventListener('pointerdown', onCancelPointer, true);
    window.addEventListener('mousedown', onCancelPointer, true);
    window.addEventListener('click', onCancelPointer, true);
    window.addEventListener('keydown', onCancelKeyDown, true);
    cleanupCallbacks.push(() => {
        window.removeEventListener('pointerdown', onCancelPointer, true);
        window.removeEventListener('mousedown', onCancelPointer, true);
        window.removeEventListener('click', onCancelPointer, true);
        window.removeEventListener('keydown', onCancelKeyDown, true);
    });

    function evaluateState() {
        if (!isActiveInstance) return;
        const currentlyRunning = checkIsGenerating();

        if (currentlyRunning) {
            if (stopDebounceTimer) {
                clearTimeout(stopDebounceTimer);
                stopDebounceTimer = null;
            }
            if (!isGenerating) {
                isGenerating = true;
                generationStartTime = Date.now();
                userCancelledAt = 0;
                clearTitleAlert();
                syncStateWithBackground(true, true);
            }
        } else if (!currentlyRunning && isGenerating && !stopDebounceTimer) {
            stopDebounceTimer = setTimeout(() => {
                stopDebounceTimer = null;
                if (!isActiveInstance || checkIsGenerating()) return;

                const elapsed = Date.now() - generationStartTime;
                const wasManualCancel = userCancelledAt > 0 && (Date.now() - userCancelledAt) < 5000;
                isGenerating = false;

                if (elapsed >= 500 && !wasManualCancel) {
                    onGenerationComplete(elapsed);
                } else {
                    syncStateWithBackground(false);
                }
            }, location.hostname.includes('notion') ? 1500 : 400);
        }
    }

    function scheduleEvaluate() {
        if (!isActiveInstance || evalThrottleTimer) return;
        evalThrottleTimer = setTimeout(() => {
            evalThrottleTimer = null;
            evaluateState();
        }, 150);
    }

    setTimeout(() => syncStateWithBackground(checkIsGenerating()), 150);

    let lastSentTitle = '';
    pollIntervalId = setInterval(() => {
        if (!isActiveInstance) return;
        if (!getPlatformInfo()) {
            isGenerating = false;
            return;
        }
        evaluateState();
        const curTitle = getCleanTabTitle();
        if (curTitle !== lastSentTitle) {
            lastSentTitle = curTitle;
            syncStateWithBackground(isGenerating);
        }
    }, 650);

    mutationObserver = new MutationObserver(scheduleEvaluate);
    mutationObserver.observe(document.documentElement, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['aria-label', 'disabled', 'aria-disabled', 'data-is-streaming', 'data-testid', 'data-test-id', 'class', 'style']
    });

    if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.onMessage) {
        const onRuntimeMessage = (msg, sender, sendResponse) => {
            if (!isActiveInstance) return false;
            if (msg && msg.type === 'GET_TAB_STATUS') {
                const platform = getPlatformInfo();
                if (!platform) {
                    sendResponse({ supported: false });
                    return false;
                }
                sendResponse({
                    supported: true,
                    platformId: platform.id,
                    platformName: platform.name,
                    brandColor: platform.color,
                    hostname: location.hostname,
                    cleanTitle: getCleanTabTitle(),
                    isGenerating: checkIsGenerating(),
                    generationStartTime: isGenerating ? generationStartTime : null
                });
                return false;
            }
            return false;
        };
        chrome.runtime.onMessage.addListener(onRuntimeMessage);
        cleanupCallbacks.push(() => chrome.runtime.onMessage.removeListener(onRuntimeMessage));
    }
})();
