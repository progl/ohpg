/**
 * OHPG v2 - Application Entry Point
 * Django переменные передаются через window.OHPG_CONFIG
 */

const CONFIG = window.OHPG_CONFIG || {};
const PROFILE_ID = CONFIG.profileId;
const BUNDLE_URL = CONFIG.bundleUrl;
const TWA_MODULE_URL = CONFIG.twaModuleUrl;
const LANG = CONFIG.lang || 'ru';

let IS_AUTHENTICATED = CONFIG.isAuthenticated || false;
let isJournalPublic = CONFIG.isJournalPublic || false;
let isJournalModerated = CONFIG.isJournalModerated || false;
const TWA_MODE = CONFIG.twaMode || false;
const TWA_BOT = CONFIG.twaBot || '';

const TRANSLATIONS = CONFIG.translations || {};
function t(key) { return TRANSLATIONS[key] || key; }


async function init() {
    const OHPG = await import(new URL(BUNDLE_URL, document.baseURI).href);
    const {initI18n} = OHPG;
    initI18n(LANG);

    const {initController, getController, round} = OHPG;
    const {showPresetsModal, closePresetsModal, applyPreset, initPresetTabs, initPresetSearch, filterCommunityTab} = OHPG;
    const {loadJournal, getJournalEntries, setJournalState, updateJournalPublicUI, loadBoxesAndMixers, prefillJournalMetrics, setProfileContext, loadJournalFromServer, initPhotoInput} = OHPG;
    const addJournalEntryModule = OHPG.addJournalEntry;
    const deleteJournalEntryModule = OHPG.deleteJournalEntry;
    const loadJournalSnapshotModule = OHPG.loadJournalSnapshot;
    const renderJournalEntriesModule = OHPG.renderJournalEntries;
    const toggleJournalPublicModule = OHPG.toggleJournalPublic;
    const {loadServerTemplates, setAuthenticated} = OHPG;
    const loadCommunityProfilesModule = OHPG.loadCommunityProfiles;
    const applyCommunityProfileModule = OHPG.applyCommunityProfile;
    const saveAsTemplateModule = OHPG.saveAsTemplate;
    const deleteTemplateModule = OHPG.deleteTemplate;
    const selectTemplateModule = OHPG.selectTemplate;
    const loadSelectedTemplateModule = OHPG.loadSelectedTemplate;
    const saveTemplateToPonicsModule = OHPG.saveTemplateToPonics;
    const cancelTemplateLoadModule = OHPG.cancelTemplateLoad;
    const renderTemplatesListModule = OHPG.renderTemplatesList;
    const {closeResetModal, renderResetJournalList, updateJournalBadge, setProfileState, initSaveButtonCheck} = OHPG;
    const resetMacroPPMModule = OHPG.resetMacroPPM;
    const resetSaltPercentsModule = OHPG.resetSaltPercents;
    const resetAllToDefaultsModule = OHPG.resetAllToDefaults;
    const openProfileSettingsModule = OHPG.openProfileSettings;
    const closeProfileSettingsModule = OHPG.closeProfileSettings;
    const openResetModalModule = OHPG.openResetModal;
    const filterResetJournalEntriesModule = OHPG.filterResetJournalEntries;
    const resetToServerStateModule = OHPG.resetToServerState;
    const resetToJournalEntryModule = OHPG.resetToJournalEntry;
    const quickSaveProfileModule = OHPG.quickSaveProfile;
    const saveProfileSettingsModule = OHPG.saveProfileSettings;
    const switchProfileTabModule = OHPG.switchProfileTab;
    const setProfileGetController = OHPG.setProfileGetController;
    const {showToast, toggleWaterAcidsSection, restoreWaterAcidsSection, updateHistoryUI, checkAntagonisms, initPanelButtons} = OHPG;
    const toggleStaffPanelModule = OHPG.toggleStaffPanel;
    const copyFullHistoryModule = OHPG.copyFullHistory;
    const setUIGetController = OHPG.setUIGetController;
    const initButtonsModule = OHPG.initButtons;
    const setInitGetController = OHPG.setInitGetController;
    const {setUpdateSectionContent} = OHPG;
    const {initUnits} = OHPG;
    const setUnitsGetController = OHPG.setUnitsGetController;
    const {initMicroMode} = OHPG;
    const setMicroGetController = OHPG.setMicroGetController;
    const {initRatios, updateSectionContent} = OHPG;
    const setRatiosGetController = OHPG.setRatiosGetController;
    const {initShareButton, restoreFromHash} = OHPG;
    const {initExtras} = OHPG;
    const {initWheelPicker} = OHPG;
    const {initNH4RatioToggle, updateNH4RatioText} = OHPG;

    let twaModule = null;
    if (TWA_MODE && TWA_MODULE_URL) {
        try {
            twaModule = await import(TWA_MODULE_URL);
        } catch (err) {
            console.error('[TWA] Failed:', err);
        }
    }

    setAuthenticated(IS_AUTHENTICATED);
    setProfileGetController(getController);
    setUIGetController(getController);
    setInitGetController(getController);
    setUnitsGetController(getController);
    setMicroGetController(getController);
    setRatiosGetController(getController);
    setUpdateSectionContent(updateSectionContent);

    window.getController = getController;
    window.currentProfileId = PROFILE_ID;

    function loadCommunityProfiles() { if (loadCommunityProfilesModule) loadCommunityProfilesModule(); }
    function applyCommunityProfile(profileString) { if (applyCommunityProfileModule) applyCommunityProfileModule(profileString, getController); }
    function openProfileSettings() { openProfileSettingsModule(renderTemplatesList, loadServerTemplates); loadCommunityProfiles(); }
    function closeProfileSettings() { closeProfileSettingsModule(cancelTemplateLoad); }
    function openResetModal() { openResetModalModule(renderResetJournalList); }
    function quickSaveProfile() { quickSaveProfileModule(showToast, openProfileSettings); }
    function saveProfileSettings() { saveProfileSettingsModule(showToast, closeProfileSettings); }
    function resetToServerState() { resetToServerStateModule(PROFILE_ID, showToast); }
    function resetToJournalEntry(entryId) { resetToJournalEntryModule(entryId, showToast); }
    function switchProfileTab(tab) { switchProfileTabModule(tab, renderJournalEntries, prefillJournalMetrics); }
    function filterResetJournalEntries() { filterResetJournalEntriesModule(); }
    function resetMacroPPM() { resetMacroPPMModule(showToast); closeResetModal(); }
    function resetSaltPercents() { resetSaltPercentsModule(showToast); closeResetModal(); }
    function resetAllToDefaults() { resetAllToDefaultsModule(showToast); closeResetModal(); }
    function renderTemplatesList() { renderTemplatesListModule(); }
    function saveAsTemplate(toServer) { saveAsTemplateModule(toServer, getController); }
    function selectTemplate(id, source) { selectTemplateModule(id, source); }
    function deleteTemplate(id, source) { deleteTemplateModule(id, source); }
    function loadSelectedTemplate() { loadSelectedTemplateModule(getController, closeProfileSettings); }
    function saveTemplateToPonics() { saveTemplateToPonicsModule(); }
    function cancelTemplateLoad() { cancelTemplateLoadModule(); }
    function renderJournalEntries() { setJournalState(isJournalPublic, isJournalModerated, round); renderJournalEntriesModule(updateJournalBadge); }
    function addJournalEntry() { addJournalEntryModule(getController, () => {}, prefillJournalMetrics); }
    function deleteJournalEntry(id) { deleteJournalEntryModule(id, isJournalPublic, isJournalModerated, () => {}); }
    function loadJournalSnapshot(id) { loadJournalSnapshotModule(id, getController, closeProfileSettings); }
    function toggleJournalPublic() { toggleJournalPublicModule(PROFILE_ID, (isPublic) => { isJournalPublic = isPublic; renderJournalEntries(); }); }
    function toggleStaffPanel(panelName) { toggleStaffPanelModule(panelName); }
    function copyFullHistory() { copyFullHistoryModule(); }

    // Загрузить профиль цитрусовых для обучающего тура
    window.loadCitrusProfile = function() {
        const ctrl = getController();
        if (!ctrl || !ctrl.model) return;
        const citrusData = {
            ec: 2.0, ppm: 1120, litres: 10, micro_litres: 1000,
            calc_mode: 'k', micro_calc_mode: 'u',
            n: 200, no3: 185, nh4: 15, p: 40, k: 280, ca: 200, mg: 70, s: 60, cl: 0,
            fe: 3, mn: 0.5, b: 0.3, zn: 0.1, cu: 0.05, mo: 0.05,
            dfe: 13, dfe_2: 11, dfe_3: 6,
            dmn: 13, db: 17, dzn: 22, dcu: 25, dmo: 39, dco: 20, dsi: 23
        };
        if (ctrl.model.loadFromHist) {
            ctrl.model.loadFromHist(citrusData);
        } else {
            Object.assign(ctrl.model, citrusData);
            ctrl.model.recalc?.('n', 200);
        }
        if (ctrl.setDOMFromFields) ctrl.setDOMFromFields();
    };

    window.openProfileSettings = openProfileSettings;
    window.closeProfileSettings = closeProfileSettings;
    window.switchProfileTab = (tab) => switchProfileTab(tab, renderJournalEntries, prefillJournalMetrics);
    window.showPresetsModal = showPresetsModal;
    window.closePresetsModal = closePresetsModal;
    window.applyPreset = (presetKey) => applyPreset(presetKey, getController, checkAntagonisms);
    window.filterCommunityTab = (q) => filterCommunityTab(q);
    window.toggleStaffPanel = toggleStaffPanel;
    window.toggleWaterAcidsSection = toggleWaterAcidsSection;
    window.updateHistoryUI = updateHistoryUI;
    window.copyFullHistory = () => copyFullHistoryModule();

    async function initApp() {
        if (TWA_MODE && twaModule) {
            try {
                const { user } = await twaModule.initTWA(TWA_BOT || 'ohpg');
                if (user) { IS_AUTHENTICATED = true; setAuthenticated(true); }
            } catch (err) { console.error('[TWA] init error:', err); }
        }

        initButtonsModule();
        initUnits();
        initMicroMode();
        initRatios();
        initPanelButtons();
        initPresetTabs();
        initPresetSearch();
        initSaveButtonCheck();
        initExtras();
        initWheelPicker(getController);

        setProfileState(getJournalEntries(), isJournalPublic, isJournalModerated);
        setProfileContext(PROFILE_ID, IS_AUTHENTICATED);
        if (IS_AUTHENTICATED && PROFILE_ID) {
            await loadJournalFromServer(PROFILE_ID);
        } else {
            loadJournal();
        }
        initPhotoInput();
        loadBoxesAndMixers(IS_AUTHENTICATED);

        const pageActions = {
            showPresetsModal: () => showPresetsModal(),
            closePresetsModal: () => closePresetsModal(),
            closeProfileSettings: () => closeProfileSettings(),
            closeResetModal: () => closeResetModal(),
            openPublishModal: () => window.openPublishModal?.(),
            closePublishModal: () => window.closePublishModal?.(),
            closeModalOverlay: (e, el) => { if (e.target === el) el.classList.add('d-none'); },
            openProfileSettingsModal: () => openProfileSettings(),
            openJournalTab: () => { openProfileSettings(); setTimeout(() => switchProfileTab('journal'), 100); },
            openConcentratesModal: () => { openProfileSettings(); setTimeout(() => switchProfileTab('concentrates'), 50); },
            quickSaveProfile: () => quickSaveProfile(),
            openResetModal: () => openResetModal(),
            saveProfileSettings: () => saveProfileSettings(),
            resetToServerState: () => { resetToServerState(); closeResetModal(); },
            resetMacroPPM: () => resetMacroPPM(),
            resetSaltPercents: () => resetSaltPercents(),
            resetAllToDefaults: () => resetAllToDefaults(),
            startCitrusTour: () => window.WelcomeTour?.startCitrusTour?.(),
            switchProfileTab: (e, el) => switchProfileTab(el.dataset.tab),
            saveAsTemplate: (e, el) => saveAsTemplate(el.dataset.toServer === 'true'),
            loadSelectedTemplate: () => loadSelectedTemplate(),
            saveTemplateToPonics: () => saveTemplateToPonics(),
            cancelTemplateLoad: () => cancelTemplateLoad(),
            selectTemplate: (e, el) => { e.stopPropagation(); selectTemplate(el.dataset.id, el.dataset.source); },
            deleteTemplate: (e, el) => { e.stopPropagation(); deleteTemplate(el.dataset.id, el.dataset.source); },
            applyCommunityProfile: (e, el) => { applyCommunityProfile(el.dataset.communityProfile); closeProfileSettings(); },
            applyCommunityFromPresets: (e, el) => { applyCommunityProfile(el.dataset.communityProfile); closePresetsModal(); },
            applyPreset: (e, el) => window.applyPreset(el.dataset.preset),
            toggleJournalPublic: () => toggleJournalPublic(),
            addJournalEntry: () => addJournalEntry(),
            renderJournalEntries: () => renderJournalEntries(),
            filterResetJournalEntries: () => filterResetJournalEntries(),
            loadJournalSnapshot: (e, el) => loadJournalSnapshot(el.dataset.entryId),
            deleteJournalEntry: (e, el) => deleteJournalEntry(el.dataset.entryId),
            resetToJournalEntry: (e, el) => { resetToJournalEntry(el.dataset.entryId); closeResetModal(); },
            toggleWaterAcidsSection: () => toggleWaterAcidsSection(),
            toggleStaffPanel: (e, el) => toggleStaffPanel(el.dataset.panel),
            clearHistory: () => { window.hpgController?.clearHistory(); updateHistoryUI(); },
            copyFullHistory: () => copyFullHistory(),
            copyToClipboard: async (e, el) => {
                const target = document.getElementById(el.dataset.target || el.dataset.copyTarget);
                if (!target) return;
                const text = target.value !== undefined ? target.value : target.textContent;
                try {
                    await navigator.clipboard?.writeText(text) || (() => {
                        const ta = document.createElement('textarea');
                        ta.value = text; document.body.appendChild(ta); ta.select();
                        document.execCommand('copy'); document.body.removeChild(ta);
                    })();
                    el.classList.add('copied');
                    setTimeout(() => el.classList.remove('copied'), 1000);
                    showToast(t('copied'), 'success');
                } catch (err) { console.error('Copy failed:', err); }
            },
            removeParent: (e, el) => el.parentElement.remove(),
            toggleSaltDone: (e, el) => {
                el.classList.toggle('done');
                const key = 'conc_done_' + (PROFILE_ID || 0);
                let doneList = JSON.parse(localStorage.getItem(key) || '[]');
                if (el.classList.contains('done')) {
                    if (!doneList.includes(el.dataset.salt)) doneList.push(el.dataset.salt);
                } else {
                    doneList = doneList.filter(s => s !== el.dataset.salt);
                }
                localStorage.setItem(key, JSON.stringify(doneList));
            }
        };

        document.addEventListener('click', (e) => {
            const el = e.target.closest('[data-action]');
            if (el && pageActions[el.dataset.action]) pageActions[el.dataset.action](e, el);
        });
        document.addEventListener('change', (e) => {
            const el = e.target.closest('[data-action]');
            if (el && pageActions[el.dataset.action]) pageActions[el.dataset.action](e, el);
        });
        document.addEventListener('input', (e) => {
            const el = e.target.closest('[data-action]');
            if (el && pageActions[el.dataset.action]) pageActions[el.dataset.action](e, el);
        });

        try {
            const ctrl = await initController();
            window.hpgController = ctrl;

            window._shareDebug = restoreFromHash(ctrl, window.__INITIAL_HASH__ || '');

            const profileString = new URLSearchParams(window.location.search).get('profile_string');
            if (profileString) {
                const fieldMap = {n:'n',no3:'no3',nh4:'nh4',p:'p',k:'k',ca:'ca',mg:'mg',s:'s',cl:'cl',fe:'fe',mn:'mn',b:'b',zn:'zn',cu:'cu',mo:'mo'};
                // Микроэлементы в profile_string задаются в ppb (µg/л), модель хранит ppm (mg/л)
                const microFieldsSet = new Set(['fe','mn','b','zn','cu','mo','co','si']);
                profileString.split(/\s+/).forEach(pair => {
                    const [key, val] = pair.split('=');
                    const field = fieldMap[key?.toLowerCase()];
                    if (field && ctrl.model[field] !== undefined) {
                        const v = parseFloat(val);
                        ctrl.model[field] = microFieldsSet.has(field) ? v / 1000 : v;
                    }
                });
                ctrl.model.recalc('n', ctrl.model.n);
                ctrl.binder.updateAll();
            }

            const doneList = JSON.parse(localStorage.getItem('conc_done_' + (PROFILE_ID || 0)) || '[]');
            doneList.forEach(salt => document.querySelector('.conc-salt-item[data-salt="' + salt + '"]')?.classList.add('done'));

            ctrl.model.onChange(() => {
                setTimeout(() => {
                    const countEl = document.getElementById('history-count');
                    if (countEl) countEl.textContent = ctrl.getHistory().length;
                    const hp = document.getElementById('staff-panel-history');
                    if (hp && hp.style.display !== 'none') updateHistoryUI();
                }, 600);
                if (typeof window.updateUnitsDisplay === 'function') window.updateUnitsDisplay();
                updateNH4RatioText();
            });

            if (typeof window.updateUnitsDisplay === 'function') window.updateUnitsDisplay();
            initNH4RatioToggle(getController);
            document.querySelectorAll('.collapsible-section.visible').forEach(s => updateSectionContent(s.id.replace('section-', '')));
            if (typeof updateJournalPublicUI === 'function') updateJournalPublicUI();
            if (typeof updateJournalBadge === 'function') updateJournalBadge();
            console.log('[App] Ready');
        } catch (err) { console.error('[App] Error:', err); }
    }

    await initApp();

    // Восстанавливаем состояние вода/кислоты из localStorage (или сворачиваем на мобиле по умолчанию)
    if (localStorage.getItem('ohpg_water_acids_collapsed') !== null) {
        restoreWaterAcidsSection();
    } else if (window.innerWidth <= 600) {
        const waterContent = document.getElementById('water-acids-content');
        const waterIcon = document.getElementById('water-acids-toggle-icon');
        if (waterContent) waterContent.style.display = 'none';
        if (waterIcon) waterIcon.style.transform = 'rotate(-90deg)';
    }

    // Пульс кнопки «Обучение» (🎓) — менять ключ при обновлении тура
    const TOUR_PULSE_KEY = 'ohpg_tour_pulse_v1';
    const tourBtn = document.getElementById('start-tour-btn');

    function markTourPulseSeen() {
        try { localStorage.setItem(TOUR_PULSE_KEY, '1'); } catch {}
        tourBtn?.classList.remove('instr-pulse');
    }

    function initTourPulse() {
        if (!tourBtn) return;
        try { if (localStorage.getItem(TOUR_PULSE_KEY)) return; } catch { return; }
        setTimeout(() => {
            tourBtn.classList.add('instr-pulse');
            // 3 пульсации по 1.2s, потом убираем класс
            setTimeout(() => tourBtn.classList.remove('instr-pulse'), 3800);
        }, 1500);
    }
    initTourPulse();

    tourBtn?.addEventListener('click', markTourPulseSeen);

    document.getElementById('instructions-btn')?.addEventListener('click', () => document.getElementById('instructions-modal').classList.add('show'));
    document.getElementById('instructions-modal')?.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-overlay') || e.target.classList.contains('modal-close'))
            document.getElementById('instructions-modal').classList.remove('show');
    });
    document.getElementById('percent-help-btn')?.addEventListener('click', () => document.getElementById('percent-help-modal').classList.add('show'));
    document.getElementById('percent-help-modal')?.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-overlay') || e.target.classList.contains('modal-close'))
            document.getElementById('percent-help-modal').classList.remove('show');
    });
    document.getElementById('reset-modal')?.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-overlay')) closeResetModal();
    });

    initShareButton(getController, showToast, IS_AUTHENTICATED);
    initPercentHints();
    initGlMaxHints();

    // Overflow menu actions (mobile toolbar)
    document.querySelectorAll('[data-overflow-action]').forEach(item => {
        item.addEventListener('click', (e) => {
            const action = e.currentTarget.dataset.overflowAction;
            switch (action) {
                case 'instructions':
                    e.preventDefault();
                    document.getElementById('instructions-btn')?.click();
                    break;
                case 'tour':
                    e.preventDefault();
                    document.getElementById('start-tour-btn')?.click();
                    break;
                case 'journal':
                    e.preventDefault();
                    document.getElementById('journal-btn')?.click();
                    break;
                case 'concentrates':
                    e.preventDefault();
                    openProfileSettings();
                    setTimeout(() => switchProfileTab('concentrates'), 50);
                    break;
                case 'print':
                    e.preventDefault();
                    document.getElementById('btn-print-instructions')?.click();
                    break;
                // 'compatibility' handled by data-bs-toggle on the element itself
            }
        });
    });

    document.getElementById('pin-salt-column')?.addEventListener('click', function() {
        const table = document.getElementById('salts-table');
        const isPinned = table.classList.toggle('column-pinned');
        this.querySelector('i').className = isPinned ? 'bi bi-pin-angle-fill' : 'bi bi-pin-angle';
        this.title = isPinned ? t('unpin_column') : t('pin_column');
    });
    document.getElementById('compact-salt-column')?.addEventListener('click', function() {
        const table = document.getElementById('salts-table');
        const isCompact = table.classList.toggle('column-compact');
        this.querySelector('i').className = isCompact ? 'bi bi-arrows-expand' : 'bi bi-arrows-collapse';
        this.title = isCompact ? t('expand_column') : t('compact_mode');
    });
}


function initPercentHints() {
    const OXIDE = {ca:{o:'CaO',f:1.3992},k:{o:'K₂O',f:1.2046},mg:{o:'MgO',f:1.6583},p:{o:'P₂O₅',f:2.2914},s:{o:'SO₃',f:2.4972}};
    const SALT = {cano3:{n:true},kno3:{n:true},nh4no3:{n:true},mgno3:{n:true},mgso4:{n:false},kh2po4:{n:false},k2so4:{n:false},cacl2:{n:false}};
    function hint(salt, el, val) {
        const h = [];
        if ((el === 'no3' || el === 'nh4') && SALT[salt]?.n) {
            const no3 = parseFloat(document.querySelector('[data-field="' + salt + '_no3"]')?.value) || 0;
            const nh4 = parseFloat(document.querySelector('[data-field="' + salt + '_nh4"]')?.value) || 0;
            h.push('N = ' + (no3 + nh4).toFixed(2) + '%');
        }
        if (OXIDE[el] && val > 0) h.push(OXIDE[el].o + ' = ' + (val * OXIDE[el].f).toFixed(1) + '%');
        return h.length ? h.join(' · ') : null;
    }
    function show(inp, txt) {
        inp.parentElement.querySelector('.percent-oxide-hint')?.remove();
        if (!txt) return;
        const d = document.createElement('div');
        d.className = 'percent-oxide-hint';
        d.textContent = txt;
        inp.parentElement.appendChild(d);
    }
    document.querySelectorAll('#salts-table .percent-input').forEach(inp => {
        const f = inp.dataset.field; if (!f) return;
        const [salt, el] = f.split('_'); if (!el) return;
        inp.addEventListener('focus', function() { show(this, hint(salt, el, parseFloat(this.value) || 0)); });
        inp.addEventListener('input', function() { show(this, hint(salt, el, parseFloat(this.value) || 0)); });
        inp.addEventListener('blur', function() { this.parentElement.querySelector('.percent-oxide-hint')?.remove(); });
    });
}

function initGlMaxHints() {
    // Растворимость по формуле соли (г/л, ~20°C)
    const SOL = {
        'Ca(NO₃)₂·4H₂O': 1850, 'Ca(NO₃)₂': 1290,
        'KNO₃': 316,
        'NH₄NO₃': 1900,
        'MgSO₄·7H₂O': 690, 'MgSO₄': 337,
        'KH₂PO₄': 230,
        'K₂SO₄': 111,
        'Mg(NO₃)₂·6H₂O': 725, 'Mg(NO₃)₂': 420,
        'CaCl₂·2H₂O': 985, 'CaCl₂·6H₂O': 1470, 'CaCl₂': 745,
    };
    const WARN_THRESHOLD = 150; // г/л — ниже этого — ⚠️

    function getMax(saltName) {
        const sel = document.querySelector(`[data-salt="${saltName}"]`);
        const formula = sel?.options[sel.selectedIndex]?.dataset.formula;
        return formula && SOL[formula] != null ? SOL[formula] : null;
    }

    function updateHint(inp, saltName) {
        const td = inp.parentElement;
        td.querySelector('.gl-max-hint')?.remove();
        if (document.activeElement !== inp) return;
        const max = getMax(saltName);
        if (max == null) return;
        const warn = max <= WARN_THRESHOLD;
        const d = document.createElement('div');
        d.className = 'gl-max-hint' + (warn ? ' gl-max-hint--warn' : '');
        d.textContent = `макс ~${max} г/л (20°C)` + (warn ? ' ⚠️' : '');
        td.style.position = 'relative';
        td.appendChild(d);
    }

    document.querySelectorAll('#salts-table [data-field^="gl_"]').forEach(inp => {
        const saltName = inp.dataset.field.replace('gl_', '');
        inp.addEventListener('focus', () => updateHint(inp, saltName));
        inp.addEventListener('blur', () => inp.parentElement.querySelector('.gl-max-hint')?.remove());

        // Обновить хинт если поле в фокусе и поменяли форму соли
        const sel = document.querySelector(`[data-salt="${saltName}"]`);
        sel?.addEventListener('change', () => updateHint(inp, saltName));
    });
}

init().catch(err => console.error('[OHPG App] Error:', err));
