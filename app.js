const STORAGE_KEY = 'fieldnotes.spy-tracker.v1';
const DIVIDEND_STORAGE_KEY = 'fieldnotes.spy-tracker.dividends.v1';
const SYNC_OWNER_STORAGE_KEY = 'fieldnotes.spy-tracker.sync-owner.v1';
const PLANNER_STORAGE_KEY = 'fieldnotes.spy-tracker.planner.v1';
const FIRESTORE_TIMEOUT_MS = 10000;
const hasLocalQuoteApi = ['localhost', '127.0.0.1'].includes(window.location.hostname);
let stateWritable = true;
let dividendsWritable = true;

const elements = {
  form: document.querySelector('#buy-form'),
  shares: document.querySelector('#shares'),
  buyPrice: document.querySelector('#buy-price'),
  buyDate: document.querySelector('#buy-date'),
  buyExchangeRate: document.querySelector('#buy-exchange-rate'),
  buyFee: document.querySelector('#buy-fee'),
  buyFeeCurrency: document.querySelector('#buy-fee-currency'),
  buyFeeCurrencySymbol: document.querySelector('#buy-fee-currency-symbol'),
  currentPrice: document.querySelector('#current-price'),
  exchangeRate: document.querySelector('#exchange-rate'),
  spyQuoteStatus: document.querySelector('#spy-quote-status'),
  fxQuoteStatus: document.querySelector('#fx-quote-status'),
  refreshQuote: document.querySelector('#refresh-quote'),
  list: document.querySelector('#buy-list'),
  emptyState: document.querySelector('#empty-state'),
  toggleBuyList: document.querySelector('#toggle-buy-list'),
  clearAll: document.querySelector('#clear-all'),
  exportBackup: document.querySelector('#export-backup'),
  importBackup: document.querySelector('#import-backup'),
  backupFile: document.querySelector('#backup-file'),
  saveStatus: document.querySelector('#save-status'),
  dividendForm: document.querySelector('#dividend-form'),
  dividendDate: document.querySelector('#dividend-date'),
  dividendAmount: document.querySelector('#dividend-amount'),
  dividendReinvested: document.querySelector('#dividend-reinvested'),
  dividendSharesField: document.querySelector('#dividend-shares-field'),
  dividendShares: document.querySelector('#dividend-shares'),
  dividendWithholding: document.querySelector('#dividend-withholding'),
  dividendList: document.querySelector('#dividend-list'),
  dividendEmpty: document.querySelector('#dividend-empty'),
  chartTooltip: document.querySelector('#chart-tooltip'),
  returnDirection: document.querySelector('#return-direction'),
  breakEvenEmpty: document.querySelector('#break-even-empty'),
  breakEvenContent: document.querySelector('#break-even-content'),
  breakEvenGauge: document.querySelector('#break-even-gauge'),
  breakEvenPercent: document.querySelector('#break-even-percent'),
  breakEvenCaption: document.querySelector('#break-even-caption'),
  gaugeAverageLabel: document.querySelector('#gauge-average-label'),
  gaugeMarketLabel: document.querySelector('#gauge-market-label'),
  gaugeRange: document.querySelector('#gauge-range'),
  gaugeAverageMarker: document.querySelector('#gauge-average-marker'),
  gaugeMarketMarker: document.querySelector('#gauge-market-marker'),
  safetyCushion: document.querySelector('#safety-cushion'),
  safetyCaption: document.querySelector('#safety-caption'),
  returnBar: document.querySelector('#return-bar'),
  returnBarInvested: document.querySelector('#return-bar-invested'),
  returnBarGain: document.querySelector('#return-bar-gain'),
  returnBarDividends: document.querySelector('#return-bar-dividends'),
  breakdownInvested: document.querySelector('#breakdown-invested'),
  breakdownGain: document.querySelector('#breakdown-gain'),
  breakdownTotal: document.querySelector('#breakdown-total'),
  breakdownIls: document.querySelector('#breakdown-ils'),
  returnBreakdownEmpty: document.querySelector('#return-breakdown-empty'),
  dividendBars: document.querySelector('#dividend-bars'),
  dividendCalendarEmpty: document.querySelector('#dividend-calendar-empty'),
  dividendCalendarTitle: document.querySelector('#dividend-calendar-title'),
  dividendYearSwitcher: document.querySelector('#dividend-year-switcher'),
  dividendYearPrevious: document.querySelector('#dividend-year-previous'),
  dividendYearNext: document.querySelector('#dividend-year-next'),
  dividendCalendarYear: document.querySelector('#dividend-calendar-year'),
  dividendReceived: document.querySelector('#dividend-received'),
  dividendPayoutCount: document.querySelector('#dividend-payout-count'),
  nextPayout: document.querySelector('#next-payout'),
  nextPayoutDate: document.querySelector('#next-payout-date'),
  buyHeatmap: document.querySelector('#buy-heatmap'),
  buyingStreakEmpty: document.querySelector('#buying-streak-empty'),
  buyStreak: document.querySelector('#buy-streak'),
  buyMonthsCount: document.querySelector('#buy-months-count'),
  buyCountCaption: document.querySelector('#buy-count-caption'),
  goalEmpty: document.querySelector('#goal-empty'),
  goalProgress: document.querySelector('#goal-progress'),
  goalRing: document.querySelector('#goal-ring'),
  goalRingValue: document.querySelector('#goal-ring-value'),
  goalPercent: document.querySelector('#goal-percent'),
  goalCurrentValue: document.querySelector('#goal-current-value'),
  goalTargetValue: document.querySelector('#goal-target-value'),
  goalReached: document.querySelector('#goal-reached'),
  goalLeftLabel: document.querySelector('#goal-left-label'),
  goalLeftValue: document.querySelector('#goal-left-value'),
  goalSetButton: document.querySelector('#goal-set-button'),
  goalEditButton: document.querySelector('#goal-edit-button'),
  goalForm: document.querySelector('#goal-form'),
  goalAmount: document.querySelector('#goal-amount'),
  goalCancelButton: document.querySelector('#goal-cancel-button'),
  goalSaveButton: document.querySelector('.goal-save-button'),
  toastRegion: document.querySelector('#toast-region'),
  signInButton: document.querySelector('#sign-in-button'),
  signInMessage: document.querySelector('#sign-in-message'),
  syncStatus: document.querySelector('#sync-status'),
  syncConflictDialog: document.querySelector('#sync-conflict-dialog'),
  installAppButton: document.querySelector('#install-app-button'),
  buyEditDialog: document.querySelector('#buy-edit-dialog'),
  buyEditForm: document.querySelector('#buy-edit-form'),
  buyEditShares: document.querySelector('#buy-edit-shares'),
  buyEditPrice: document.querySelector('#buy-edit-price'),
  buyEditDate: document.querySelector('#buy-edit-date'),
  buyEditRate: document.querySelector('#buy-edit-rate'),
  buyEditFee: document.querySelector('#buy-edit-fee'),
  buyEditFeeCurrency: document.querySelector('#buy-edit-fee-currency'),
  buyEditCancel: document.querySelector('#buy-edit-cancel'),
  dividendEditDialog: document.querySelector('#dividend-edit-dialog'),
  dividendEditForm: document.querySelector('#dividend-edit-form'),
  dividendEditDate: document.querySelector('#dividend-edit-date'),
  dividendEditAmount: document.querySelector('#dividend-edit-amount'),
  dividendEditReinvested: document.querySelector('#dividend-edit-reinvested'),
  dividendEditSharesLabel: document.querySelector('#dividend-edit-shares-label'),
  dividendEditShares: document.querySelector('#dividend-edit-shares'),
  dividendEditWithholding: document.querySelector('#dividend-edit-withholding'),
  dividendEditCancel: document.querySelector('#dividend-edit-cancel'),
  plannerForm: document.querySelector('#planner-form'),
  plannerContribution: document.querySelector('#planner-contribution'),
  plannerTarget: document.querySelector('#planner-target'),
  plannerTargetDate: document.querySelector('#planner-target-date'),
  plannerReturn: document.querySelector('#planner-return'),
  plannerYield: document.querySelector('#planner-yield'),
  plannerPriceGrowth: document.querySelector('#planner-price-growth'),
  plannerRequiredContribution: document.querySelector('#planner-required-contribution'),
  plannerRequiredCaption: document.querySelector('#planner-required-caption'),
  plannerEstimatedDate: document.querySelector('#planner-estimated-date'),
  plannerEstimatedCaption: document.querySelector('#planner-estimated-caption'),
  plannerChart: document.querySelector('#planner-chart'),
  plannerChartEmpty: document.querySelector('#planner-chart-empty'),
};

let firebaseAuth = null;
let firestore = null;
let currentUser = null;
let userDocument = null;
let unsubscribeCloud = null;
let cloudInitialResolved = false;
let cloudInitialResolution = null;
let cloudSyncTimer = null;
let syncPausedForConflict = false;
let cloudSyncInProgress = false;
let cloudWriteQueued = false;
let cloudWriteFingerprint = null;
let lastSyncedCloudFingerprint = null;
let cloudInitialReadTimer = null;
let cloudListenerGeneration = 0;
let pendingCloudSnapshot = null;
let accountSwitchApproved = false;
let selectedDividendYear = null;

function setSyncStatus(message, stateName = 'idle', title = '') {
  elements.syncStatus.textContent = message;
  elements.syncStatus.dataset.state = stateName;
  elements.syncStatus.title = title;
  const canReopenChoice = stateName === 'choose';
  elements.syncStatus.tabIndex = canReopenChoice ? 0 : -1;
  elements.syncStatus.setAttribute('role', canReopenChoice ? 'button' : 'status');
  if (canReopenChoice) elements.syncStatus.setAttribute('aria-label', 'Choose sync option. Activate to open the first-sync choices.');
  else elements.syncStatus.removeAttribute('aria-label');
}

function reportSyncError(context, error, fallbackCode = 'firestore/unknown') {
  const code = error?.code || fallbackCode;
  const message = error?.message || String(error);
  console.error(`[Fieldnotes sync] ${context}`, { code, message });
  setSyncStatus('Sync error', 'error', `${code}: ${message}`);
}

function setSignInMessage(message = '', stateName = 'info') {
  elements.signInMessage.textContent = message;
  elements.signInMessage.dataset.state = stateName;
  elements.signInMessage.hidden = !message;
}

function isInAppBrowser() {
  return /FBAN|FBAV|Instagram|\bLine\b|Telegram|WhatsApp|\bwv\b/i.test(navigator.userAgent);
}

function showGoogleSignInError(error) {
  const code = error?.code || 'auth/sign-in-failed';
  const explanations = {
    'auth/popup-blocked': 'Your browser blocked the Google sign-in window. Allow pop-ups and try again.',
    'auth/popup-closed-by-user': 'The Google sign-in window was closed before sign-in finished. Try again.',
  };
  const explanation = explanations[code] || 'Google sign-in could not be completed. Please try again.';
  reportSyncError('Google sign-in', error, 'firebase/sign-in-failed');
  setSignInMessage(`${code}: ${explanation}`, 'error');
}

function firebaseConfigError() {
  const config = window.FIELDNOTES_FIREBASE_CONFIG;
  const requiredKeys = ['apiKey', 'authDomain', 'projectId', 'appId'];
  const missingKeys = requiredKeys.filter((key) => (
    typeof config?.[key] !== 'string'
    || !config[key].trim()
    || config[key].startsWith('PASTE_')
  ));
  const error = new Error(`Missing or placeholder Firebase config value(s): ${missingKeys.join(', ')}`);
  error.code = 'firebase/config-missing';
  return error;
}

function withTimeout(promise, timeoutMs, code, message) {
  let timeoutId;
  const timeout = new Promise((_, reject) => {
    timeoutId = window.setTimeout(() => {
      const error = new Error(message);
      error.code = code;
      reject(error);
    }, timeoutMs);
  });
  return Promise.race([promise, timeout]).finally(() => window.clearTimeout(timeoutId));
}

function firebaseConfigIsReady() {
  const config = window.FIELDNOTES_FIREBASE_CONFIG;
  return Boolean(config && ['apiKey', 'authDomain', 'projectId', 'appId'].every((key) => (
    typeof config[key] === 'string' && config[key].trim() && !config[key].startsWith('PASTE_')
  )));
}

function rememberSyncOwner(uid) {
  try {
    localStorage.setItem(SYNC_OWNER_STORAGE_KEY, uid);
    return true;
  } catch (error) {
    setSyncStatus('Sync warning: account could not be remembered', 'error', error.message);
    return false;
  }
}

function loadState() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const saved = JSON.parse(stored);
    if (stored !== null && (!saved || typeof saved !== 'object' || Array.isArray(saved))) throw new Error('Invalid saved tracker data');
    if (saved?.buys !== undefined && !Array.isArray(saved.buys)) throw new Error('Invalid saved buy lots');
    const buys = Array.isArray(saved?.buys) ? saved.buys.filter(isValidBuy) : [];
    if (buys.length !== (saved?.buys?.length ?? 0)) throw new Error('Some saved buy lots could not be read');
    if (!isValidQuote(saved?.currentPrice) || !isValidQuote(saved?.exchangeRate)) throw new Error('Invalid saved market values');
    if (!isValidGoal(saved?.goalAmount)) throw new Error('Invalid saved portfolio goal');
    return {
      buys,
      currentPrice: saved?.currentPrice ?? '',
      exchangeRate: saved?.exchangeRate ?? '',
      ...(saved?.goalAmount === undefined ? {} : { goalAmount: saved.goalAmount }),
      quoteUpdatedAt: Number.isFinite(saved?.quoteUpdatedAt) ? saved.quoteUpdatedAt : null,
      exchangeRateUpdatedAt: Number.isFinite(saved?.exchangeRateUpdatedAt) ? saved.exchangeRateUpdatedAt : null,
      updatedAt: Number.isFinite(saved?.updatedAt) ? saved.updatedAt : 0,
    };
  } catch {
    stateWritable = false;
    return { buys: [], currentPrice: '', exchangeRate: '' };
  }
}

let state = loadState();

function loadDividends() {
  try {
    const stored = localStorage.getItem(DIVIDEND_STORAGE_KEY);
    if (stored === null) return [];
    const saved = JSON.parse(stored);
    if (!Array.isArray(saved) || saved.some((entry) => !isValidDividend(entry))) throw new Error('Invalid saved dividends');
    return saved;
  } catch {
    dividendsWritable = false;
    return [];
  }
}

let dividends = loadDividends();
let showAllBuys = false;
const DEFAULT_PLANNER_SETTINGS = {
  monthlyContribution: 0,
  targetValue: 0,
  targetDate: '',
  annualReturn: 11,
  dividendYield: 1.05,
  currency: 'USD',
};

function loadPlannerSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(PLANNER_STORAGE_KEY));
    if (saved === null) return { ...DEFAULT_PLANNER_SETTINGS };
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) throw new Error('Invalid saved planner settings');
    return {
      monthlyContribution: Number.isFinite(saved.monthlyContribution) && saved.monthlyContribution >= 0 ? saved.monthlyContribution : 0,
      targetValue: Number.isFinite(saved.targetValue) && saved.targetValue > 0 ? saved.targetValue : 0,
      targetDate: isValidDate(saved.targetDate) ? saved.targetDate : '',
      annualReturn: Number.isFinite(saved.annualReturn) && saved.annualReturn >= 0 ? saved.annualReturn : 11,
      dividendYield: Number.isFinite(saved.dividendYield) && saved.dividendYield >= 0 ? saved.dividendYield : 1.05,
      currency: saved.currency === 'ILS' ? 'ILS' : 'USD',
    };
  } catch {
    return { ...DEFAULT_PLANNER_SETTINGS };
  }
}

function normalizePlannerSettings(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return { ...DEFAULT_PLANNER_SETTINGS };
  return {
    monthlyContribution: Number.isFinite(value.monthlyContribution) && value.monthlyContribution >= 0 ? value.monthlyContribution : 0,
    targetValue: Number.isFinite(value.targetValue) && value.targetValue > 0 ? value.targetValue : 0,
    targetDate: isValidDate(value.targetDate) ? value.targetDate : '',
    annualReturn: Number.isFinite(value.annualReturn) && value.annualReturn >= 0 ? value.annualReturn : 11,
    dividendYield: Number.isFinite(value.dividendYield) && value.dividendYield >= 0 ? value.dividendYield : 1.05,
    currency: value.currency === 'ILS' ? 'ILS' : 'USD',
  };
}

let plannerSettings = loadPlannerSettings();

function saveState() {
  if (!stateWritable) return false;
  try {
    state.updatedAt = nextUpdatedAt(state.updatedAt);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    scheduleCloudWrite();
    return true;
  } catch {
    stateWritable = false;
    updateSaveStatus();
    return false;
  }
}

function saveDividends() {
  if (!dividendsWritable) return false;
  state.updatedAt = nextUpdatedAt(state.updatedAt);
  return persistLocalTrackerData(currentTrackerData(), { sync: true });
}

function savePlannerSettings() {
  try {
    localStorage.setItem(PLANNER_STORAGE_KEY, JSON.stringify(plannerSettings));
  } catch (error) {
    setSyncStatus(`Sync blocked: ${error.message}`, 'error');
    return false;
  }
  state.updatedAt = nextUpdatedAt(state.updatedAt);
  return persistLocalTrackerData(currentTrackerData(), { sync: true });
}

function updateSaveStatus() {
  const canWrite = stateWritable && dividendsWritable;
  elements.saveStatus.lastChild.textContent = canWrite
    ? ' Saved on this device'
    : ' Saved data could not be read or written. Import a valid backup to continue.';
  elements.saveStatus.classList.toggle('save-error', !canWrite);
  elements.exportBackup.disabled = false;
  elements.form.querySelector('button[type="submit"]').disabled = !stateWritable;
  elements.dividendForm.querySelector('button[type="submit"]').disabled = !dividendsWritable;
  for (const input of elements.form.querySelectorAll('input')) input.disabled = !stateWritable;
  for (const select of elements.form.querySelectorAll('select')) select.disabled = !stateWritable;
  for (const input of elements.dividendForm.querySelectorAll('input')) input.disabled = !dividendsWritable;
  for (const input of [elements.currentPrice, elements.exchangeRate]) input.disabled = !stateWritable;
  for (const control of [elements.goalSetButton, elements.goalEditButton, elements.goalAmount, elements.goalSaveButton, elements.goalCancelButton]) {
    control.disabled = !stateWritable;
  }
  for (const control of [
    elements.plannerContribution,
    elements.plannerTarget,
    elements.plannerTargetDate,
    elements.plannerReturn,
    elements.plannerYield,
  ]) control.disabled = !stateWritable;
  for (const button of document.querySelectorAll('.currency-button')) button.disabled = !stateWritable;
  elements.clearAll.disabled = !stateWritable;
}

function timestampValue(value) {
  if (Number.isFinite(value)) return value;
  if (value && typeof value.toMillis === 'function') return value.toMillis();
  return 0;
}

function nextUpdatedAt(previous = 0) {
  return Math.max(Date.now(), (Number.isFinite(previous) ? previous : 0) + 1);
}

function currentTrackerData() {
  const recordUpdatedAt = Number.isFinite(state.updatedAt) && state.updatedAt > 0 ? state.updatedAt : 1;
  return {
    buys: state.buys.map((buy) => Number.isFinite(buy.updatedAt) ? buy : { ...buy, updatedAt: recordUpdatedAt }),
    dividends: dividends.map((dividend) => Number.isFinite(dividend.updatedAt) ? dividend : { ...dividend, updatedAt: recordUpdatedAt }),
    currentPrice: state.currentPrice,
    exchangeRate: state.exchangeRate,
    ...(state.goalAmount === undefined ? {} : { goalAmount: state.goalAmount }),
    quoteUpdatedAt: state.quoteUpdatedAt,
    exchangeRateUpdatedAt: state.exchangeRateUpdatedAt,
    plannerSettings,
    updatedAt: Number.isFinite(state.updatedAt) ? state.updatedAt : 0,
  };
}

function normalizeCloudData(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('The cloud tracker document is not a valid object.');
  const rawBuys = data.buys === undefined ? [] : data.buys;
  const rawDividends = data.dividends === undefined ? [] : data.dividends;
  if (!Array.isArray(rawBuys) || !rawBuys.every(isValidBuy)) throw new Error('The cloud tracker contains invalid buy lots.');
  if (!Array.isArray(rawDividends) || !rawDividends.every(isValidDividend)) throw new Error('The cloud tracker contains invalid dividends.');
  if (!isValidQuote(data.currentPrice) || !isValidQuote(data.exchangeRate)) throw new Error('The cloud tracker contains invalid market settings.');
  if (!isValidGoal(data.goalAmount)) throw new Error('The cloud tracker contains an invalid portfolio goal.');
  const updatedAt = timestampValue(data.updatedAt) || timestampValue(data.clientUpdatedAt);
  const recordUpdatedAt = updatedAt || 1;
  return {
    buys: rawBuys.map((buy) => Number.isFinite(buy.updatedAt) ? buy : { ...buy, updatedAt: recordUpdatedAt }),
    dividends: rawDividends.map((dividend) => Number.isFinite(dividend.updatedAt) ? dividend : { ...dividend, updatedAt: recordUpdatedAt }),
    currentPrice: data.currentPrice ?? '',
    exchangeRate: data.exchangeRate ?? '',
    ...(data.goalAmount === undefined ? {} : { goalAmount: data.goalAmount }),
    plannerSettings: normalizePlannerSettings(data.plannerSettings),
    quoteUpdatedAt: Number.isFinite(data.quoteUpdatedAt) ? data.quoteUpdatedAt : null,
    exchangeRateUpdatedAt: Number.isFinite(data.exchangeRateUpdatedAt) ? data.exchangeRateUpdatedAt : null,
    updatedAt,
  };
}

function trackerDataHasRecords(data) {
  return data.buys.length > 0 || data.dividends.length > 0;
}

function trackerDataHasContent(data) {
  return trackerDataHasRecords(data) || Boolean(data.currentPrice || data.exchangeRate);
}

function localNeedsRecordMetadata() {
  return state.buys.some((buy) => !Number.isFinite(buy.updatedAt))
    || dividends.some((dividend) => !Number.isFinite(dividend.updatedAt));
}

function buySignature(buy) {
  return `${buy.date}|${Number(buy.shares)}|${Number(buy.price)}`;
}

function mergeRecordLists(first, second, kind) {
  const records = new Map();
  for (const item of [...first, ...second]) {
    const previous = records.get(item.id);
    const itemTime = Number.isFinite(item.updatedAt) ? item.updatedAt : 0;
    const previousTime = Number.isFinite(previous?.updatedAt) ? previous.updatedAt : 0;
    if (!previous || itemTime > previousTime || (itemTime === previousTime && item.deleted && !previous.deleted)) {
      records.set(item.id, item);
    }
  }

  return [...records.values()];
}

function chooseRecords(preferred, other, kind) {
  const records = new Map(preferred.map((item) => [item.id, item]));
  for (const item of other) {
    if (!item.deleted) continue;
    const previous = records.get(item.id);
    const itemTime = Number.isFinite(item.updatedAt) ? item.updatedAt : 0;
    const previousTime = Number.isFinite(previous?.updatedAt) ? previous.updatedAt : 0;
    if (!previous || itemTime >= previousTime) records.set(item.id, item);
  }
  return kind === 'buy' ? mergeRecordLists([...records.values()], [], kind) : [...records.values()];
}

function mergeTrackerData(local, remote, preference = 'newest') {
  const settings = preference === 'cloud'
    ? remote
    : preference === 'device'
      ? local
      : (local.updatedAt >= remote.updatedAt ? local : remote);
  let buys;
  let mergedDividends;
  if (preference === 'cloud') {
    buys = chooseRecords(remote.buys, local.buys, 'buy');
    mergedDividends = chooseRecords(remote.dividends, local.dividends, 'dividend');
  } else if (preference === 'device') {
    buys = chooseRecords(local.buys, remote.buys, 'buy');
    mergedDividends = chooseRecords(local.dividends, remote.dividends, 'dividend');
  } else {
    buys = mergeRecordLists(local.buys, remote.buys, 'buy');
    mergedDividends = mergeRecordLists(local.dividends, remote.dividends, 'dividend');
  }
  return {
    ...settings,
    buys,
    dividends: mergedDividends,
    updatedAt: Math.max(local.updatedAt || 0, remote.updatedAt || 0),
  };
}

function stableTrackerData(data) {
  const sortObjectKeys = (value) => {
    if (Array.isArray(value)) return value.map(sortObjectKeys);
    if (value && typeof value === 'object') {
      return Object.fromEntries(Object.keys(value).sort().map((key) => [key, sortObjectKeys(value[key])]));
    }
    return value;
  };
  return JSON.stringify(sortObjectKeys({
    currentPrice: data.currentPrice,
    exchangeRate: data.exchangeRate,
    ...(data.goalAmount === undefined ? {} : { goalAmount: data.goalAmount }),
    quoteUpdatedAt: data.quoteUpdatedAt,
    exchangeRateUpdatedAt: data.exchangeRateUpdatedAt,
    plannerSettings: data.plannerSettings || DEFAULT_PLANNER_SETTINGS,
    buys: [...data.buys].sort((first, second) => first.id.localeCompare(second.id)),
    dividends: [...data.dividends].sort((first, second) => first.id.localeCompare(second.id)),
  }));
}

function persistLocalTrackerData(data, options = {}) {
  if (!stateWritable || !dividendsWritable) {
    const error = new Error('Local tracker storage is not writable.');
    error.code = 'local/storage-unavailable';
    if (options.firstSyncChoice) reportSyncError('Apply first-sync choice', error);
    else setSyncStatus('Sync blocked by local storage error', 'error');
    return false;
  }
  const shouldRender = stableTrackerData(data) !== stableTrackerData(currentTrackerData());
  let previousState;
  let previousDividends;
  let previousPlanner;
  try {
    previousState = localStorage.getItem(STORAGE_KEY);
    previousDividends = localStorage.getItem(DIVIDEND_STORAGE_KEY);
    previousPlanner = localStorage.getItem(PLANNER_STORAGE_KEY);
    const nextState = {
      buys: data.buys,
      currentPrice: data.currentPrice,
      exchangeRate: data.exchangeRate,
      ...(data.goalAmount === undefined ? {} : { goalAmount: data.goalAmount }),
      quoteUpdatedAt: data.quoteUpdatedAt,
      exchangeRateUpdatedAt: data.exchangeRateUpdatedAt,
      updatedAt: data.updatedAt,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    localStorage.setItem(DIVIDEND_STORAGE_KEY, JSON.stringify(data.dividends));
    if (data.plannerSettings) localStorage.setItem(PLANNER_STORAGE_KEY, JSON.stringify(data.plannerSettings));
  } catch (error) {
    try {
      if (previousState === null) localStorage.removeItem(STORAGE_KEY);
      else if (previousState !== undefined) localStorage.setItem(STORAGE_KEY, previousState);
      if (previousDividends === null) localStorage.removeItem(DIVIDEND_STORAGE_KEY);
      else if (previousDividends !== undefined) localStorage.setItem(DIVIDEND_STORAGE_KEY, previousDividends);
      if (previousPlanner === null) localStorage.removeItem(PLANNER_STORAGE_KEY);
      else if (previousPlanner !== undefined) localStorage.setItem(PLANNER_STORAGE_KEY, previousPlanner);
    } catch {
      stateWritable = false;
      dividendsWritable = false;
    }
    stateWritable = false;
    dividendsWritable = false;
    updateSaveStatus();
    if (options.firstSyncChoice) reportSyncError('Apply first-sync choice', error, 'local/storage-write-failed');
    else if (options.sync === false) setSyncStatus(`Sync blocked: ${error.message}`, 'error');
    return false;
  }

  state = {
    buys: data.buys,
    currentPrice: data.currentPrice,
    exchangeRate: data.exchangeRate,
    ...(data.goalAmount === undefined ? {} : { goalAmount: data.goalAmount }),
    quoteUpdatedAt: data.quoteUpdatedAt,
    exchangeRateUpdatedAt: data.exchangeRateUpdatedAt,
    updatedAt: data.updatedAt,
  };
  dividends = data.dividends;
  if (data.plannerSettings) plannerSettings = normalizePlannerSettings(data.plannerSettings);
  elements.currentPrice.value = state.currentPrice;
  elements.exchangeRate.value = state.exchangeRate;
  updateSaveStatus();
  if (shouldRender) {
    const scrollLeft = window.scrollX;
    const scrollTop = window.scrollY;
    render();
    window.scrollTo(scrollLeft, scrollTop);
  }
  if (options.sync !== false) scheduleCloudWrite();
  return true;
}

function scheduleCloudWrite(delay = 1000) {
  if (!currentUser || !userDocument || !cloudInitialResolved || syncPausedForConflict || accountSwitchApproved) return;
  const data = currentTrackerData();
  const fingerprint = stableTrackerData(data);
  if (fingerprint === lastSyncedCloudFingerprint) {
    setSyncStatus('Synced ✓', 'synced');
    return;
  }
  if (cloudSyncInProgress && fingerprint === cloudWriteFingerprint) return;
  if (cloudSyncInProgress) {
    cloudWriteQueued = true;
    return;
  }
  if (cloudSyncTimer !== null) window.clearTimeout(cloudSyncTimer);
  setSyncStatus(navigator.onLine ? 'Syncing…' : 'Offline', navigator.onLine ? 'syncing' : 'offline');
  if (!navigator.onLine) {
    cloudWriteQueued = true;
    return;
  }
  cloudSyncTimer = window.setTimeout(() => {
    cloudSyncTimer = null;
    void writeCloudData(currentTrackerData());
  }, delay);
}

async function writeCloudData(data) {
  if (!currentUser || !userDocument || !cloudInitialResolved || syncPausedForConflict || accountSwitchApproved) return false;
  const fingerprint = stableTrackerData(data);
  if (fingerprint === lastSyncedCloudFingerprint) {
    setSyncStatus('Synced ✓', 'synced');
    return true;
  }
  if (!stateWritable || !dividendsWritable) {
    setSyncStatus('Sync blocked by local storage error', 'error');
    return false;
  }
  if (!navigator.onLine) {
    cloudWriteQueued = true;
    setSyncStatus('Offline', 'offline');
    return false;
  }
  if (cloudSyncInProgress) {
    cloudWriteQueued = true;
    return false;
  }
  const generation = cloudListenerGeneration;
  const targetDocument = userDocument;
  cloudSyncInProgress = true;
  cloudWriteFingerprint = fingerprint;
  cloudWriteQueued = false;
  setSyncStatus('Syncing…', 'syncing');
  try {
    await withTimeout(
      targetDocument.set({
        ...data,
        clientUpdatedAt: data.updatedAt,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
      }),
      FIRESTORE_TIMEOUT_MS,
      'firestore/write-timeout',
      `The Firestore write did not finish within ${FIRESTORE_TIMEOUT_MS / 1000} seconds.`,
    );
    if (generation === cloudListenerGeneration) {
      lastSyncedCloudFingerprint = fingerprint;
      if (rememberSyncOwner(currentUser.uid)) setSyncStatus('Synced ✓', 'synced');
    }
    return true;
  } catch (error) {
    cloudWriteQueued = false;
    if (generation === cloudListenerGeneration) reportSyncError('Firestore write', error, 'firestore/write-failed');
    return false;
  } finally {
    if (generation === cloudListenerGeneration) {
      cloudSyncInProgress = false;
      cloudWriteFingerprint = null;
      if (cloudWriteQueued && navigator.onLine) scheduleCloudWrite(0);
    }
  }
}

function requestSyncChoice() {
  return new Promise((resolve) => {
    const dialog = elements.syncConflictDialog;
    setSyncStatus('Choose sync option', 'choose', 'Choose which tracker data to use for the first sync.');
    const handleClose = () => resolve(dialog.returnValue || 'cancel');
    dialog.addEventListener('close', handleClose, { once: true });
    dialog.showModal();
  });
}

async function resolveInitialCloudData(snapshot, generation) {
  let remote = snapshot.exists ? normalizeCloudData(snapshot.data()) : {
    buys: [],
    dividends: [],
    currentPrice: '',
    exchangeRate: '',
    quoteUpdatedAt: null,
    exchangeRateUpdatedAt: null,
    plannerSettings: { ...DEFAULT_PLANNER_SETTINGS },
    updatedAt: 0,
  };
  lastSyncedCloudFingerprint = stableTrackerData(remote);
  const local = currentTrackerData();
  const localHasRecords = trackerDataHasRecords(local);
  const remoteHasRecords = trackerDataHasRecords(remote);

  if (accountSwitchApproved) {
    cloudInitialResolved = true;
    if (persistLocalTrackerData(remote, { sync: false })) {
      accountSwitchApproved = false;
      if (rememberSyncOwner(currentUser.uid)) setSyncStatus('Synced ✓', 'synced');
    }
    return;
  }

  if (localHasRecords && remoteHasRecords) {
    const choice = await requestSyncChoice();
    if (generation !== cloudListenerGeneration) return;
    if (choice === 'cancel') {
      syncPausedForConflict = true;
      pendingCloudSnapshot = pendingCloudSnapshot || snapshot;
      setSyncStatus('Choose sync option', 'choose', 'Click to reopen the first-sync choices.');
      return;
    }
    syncPausedForConflict = false;
    setSyncStatus('Syncing…', 'syncing');
    if (pendingCloudSnapshot) {
      const latest = pendingCloudSnapshot;
      pendingCloudSnapshot = null;
      remote = latest.exists ? normalizeCloudData(latest.data()) : {
        buys: [],
        dividends: [],
        currentPrice: '',
        exchangeRate: '',
        quoteUpdatedAt: null,
        exchangeRateUpdatedAt: null,
        plannerSettings: { ...DEFAULT_PLANNER_SETTINGS },
        updatedAt: 0,
      };
      lastSyncedCloudFingerprint = stableTrackerData(remote);
    }
    const merged = mergeTrackerData(currentTrackerData(), remote, choice);
    cloudInitialResolved = true;
    if (persistLocalTrackerData(merged, { sync: false, firstSyncChoice: true })) {
      if (stableTrackerData(merged) !== stableTrackerData(remote)) {
        await writeCloudData(currentTrackerData());
      } else {
        if (rememberSyncOwner(currentUser.uid)) setSyncStatus('Synced ✓', 'synced');
      }
    }
    return;
  }

  const merged = mergeTrackerData(local, remote);
  cloudInitialResolved = true;
  if (!snapshot.exists && trackerDataHasContent(local)) {
    if (!persistLocalTrackerData(local, { sync: false })) return;
    await writeCloudData(local);
    return;
  }
  if (stableTrackerData(merged) !== stableTrackerData(local)
    || merged.updatedAt > local.updatedAt
    || localNeedsRecordMetadata()) {
    if (!persistLocalTrackerData(merged, { sync: false })) return;
  }
  if (stableTrackerData(merged) !== stableTrackerData(remote)) {
    await writeCloudData(currentTrackerData());
  } else {
    if (rememberSyncOwner(currentUser.uid)) setSyncStatus('Synced ✓', 'synced');
  }
}

function startInitialCloudResolution(snapshot, generation) {
  if (cloudInitialResolution) return;
  cloudInitialResolution = resolveInitialCloudData(snapshot, generation)
    .catch((error) => {
      if (generation === cloudListenerGeneration) reportSyncError('Initial Firestore read', error, 'firestore/initial-read-failed');
    })
    .finally(() => {
      if (generation !== cloudListenerGeneration) return;
      cloudInitialResolution = null;
      if (pendingCloudSnapshot && cloudInitialResolved) {
        const pending = pendingCloudSnapshot;
        pendingCloudSnapshot = null;
        handleCloudSnapshot(pending, generation);
      } else if (!syncPausedForConflict) {
        pendingCloudSnapshot = null;
      }
    });
}

function resumePendingSyncChoice() {
  if (elements.syncStatus.dataset.state !== 'choose'
    || !syncPausedForConflict
    || cloudInitialResolved
    || cloudInitialResolution
    || !pendingCloudSnapshot
    || !currentUser) return;
  const snapshot = pendingCloudSnapshot;
  pendingCloudSnapshot = null;
  syncPausedForConflict = false;
  startInitialCloudResolution(snapshot, cloudListenerGeneration);
}

function handleCloudSnapshot(snapshot, generation = cloudListenerGeneration) {
  if (generation !== cloudListenerGeneration || !currentUser || syncPausedForConflict) return;
  if (!cloudInitialResolved) {
    if (snapshot.metadata?.fromCache) {
      setSyncStatus(navigator.onLine ? 'Syncing…' : 'Offline', navigator.onLine ? 'syncing' : 'offline');
      return;
    }
    if (cloudInitialReadTimer !== null) window.clearTimeout(cloudInitialReadTimer);
    cloudInitialReadTimer = null;
    if (cloudInitialResolution) {
      pendingCloudSnapshot = snapshot;
      return;
    }
    startInitialCloudResolution(snapshot, generation);
    return;
  }
  if (snapshot.metadata?.hasPendingWrites) return;
  if (!snapshot.exists) {
    setSyncStatus('Cloud data unavailable', 'error', 'The signed-in tracker document was removed.');
    return;
  }
  try {
    const remote = normalizeCloudData(snapshot.data());
    lastSyncedCloudFingerprint = stableTrackerData(remote);
    const local = currentTrackerData();
    const merged = mergeTrackerData(local, remote);
    const localChanged = stableTrackerData(merged) !== stableTrackerData(local);
    const localTimestampBehind = merged.updatedAt > local.updatedAt;
    const cloudChanged = stableTrackerData(merged) !== stableTrackerData(remote);
    if ((localChanged || localTimestampBehind || localNeedsRecordMetadata())
      && !persistLocalTrackerData(merged, { sync: false })) return;
    if (cloudChanged) {
      scheduleCloudWrite();
    } else {
      setSyncStatus('Synced ✓', 'synced');
    }
  } catch (error) {
    reportSyncError('Firestore snapshot', error, 'firestore/snapshot-invalid');
  }
}

function connectCloudListener() {
  if (!currentUser || !firestore || userDocument) return;
  const generation = cloudListenerGeneration;
  try {
    userDocument = firestore.doc(`users/${currentUser.uid}/tracker/data`);
    cloudInitialReadTimer = window.setTimeout(() => {
      cloudInitialReadTimer = null;
      if (generation !== cloudListenerGeneration || cloudInitialResolved) return;
      const error = new Error(`The first Firestore snapshot did not arrive within ${FIRESTORE_TIMEOUT_MS / 1000} seconds.`);
      error.code = 'firestore/initial-read-timeout';
      reportSyncError('Initial Firestore read', error);
    }, FIRESTORE_TIMEOUT_MS);
    unsubscribeCloud = userDocument.onSnapshot(
      (snapshot) => handleCloudSnapshot(snapshot, generation),
      (error) => {
        if (generation !== cloudListenerGeneration) return;
        if (cloudInitialReadTimer !== null) window.clearTimeout(cloudInitialReadTimer);
        cloudInitialReadTimer = null;
        reportSyncError('Firestore read', error, 'firestore/read-failed');
      },
    );
  } catch (error) {
    if (cloudInitialReadTimer !== null) window.clearTimeout(cloudInitialReadTimer);
    cloudInitialReadTimer = null;
    reportSyncError('Firestore setup', error, 'firestore/setup-failed');
  }
}

function handleAuthStateChange(user) {
  cloudListenerGeneration += 1;
  if (unsubscribeCloud) unsubscribeCloud();
  if (cloudSyncTimer !== null) window.clearTimeout(cloudSyncTimer);
  if (cloudInitialReadTimer !== null) window.clearTimeout(cloudInitialReadTimer);
  cloudSyncTimer = null;
  cloudInitialReadTimer = null;
  currentUser = user;
  userDocument = null;
  cloudInitialResolved = false;
  cloudInitialResolution = null;
  syncPausedForConflict = false;
  cloudWriteQueued = false;
  cloudSyncInProgress = false;
  cloudWriteFingerprint = null;
  lastSyncedCloudFingerprint = null;
  pendingCloudSnapshot = null;
  accountSwitchApproved = false;
  elements.signInButton.textContent = user ? 'Sign out' : 'Sign in with Google';
  setSignInMessage(user || !isInAppBrowser()
    ? ''
    : 'Open this page in Chrome or Safari to sign in with Google.');
  if (!user) {
    setSyncStatus(firebaseConfigIsReady() ? 'Not signed in' : 'Sync setup needed', 'idle');
    return;
  }
  try {
    const previousOwner = localStorage.getItem(SYNC_OWNER_STORAGE_KEY);
    if (previousOwner && previousOwner !== user.uid) {
      const useCloud = window.confirm(
        'This browser has tracker data previously synced to a different Google account. Continuing will replace this browser’s local data with the selected account’s cloud data. Export a backup first if you need the current local data. Continue?',
      );
      if (!useCloud) {
        syncPausedForConflict = true;
        setSyncStatus('Sync paused', 'error', 'Sign out to keep using the current local data.');
        return;
      }
      accountSwitchApproved = true;
    }
  } catch (error) {
    syncPausedForConflict = true;
    reportSyncError('Local sync account check', error, 'sync/account-check-failed');
    return;
  }
  if (!navigator.onLine) {
    setSyncStatus('Offline', 'offline');
    return;
  }
  setSyncStatus('Syncing…', 'syncing');
  connectCloudListener();
}

function initializeCloudSync() {
  if (isInAppBrowser()) {
    setSignInMessage('Open this page in Chrome or Safari to sign in with Google.');
  }
  if (!firebaseConfigIsReady()) {
    reportSyncError('Firebase setup', firebaseConfigError());
    return;
  }
  if (typeof firebase === 'undefined') {
    const error = new Error('The Firebase SDK could not be loaded from the official CDN.');
    error.code = 'firebase/sdk-unavailable';
    reportSyncError('Firebase setup', error);
    return;
  }
  try {
    const app = firebase.apps.length ? firebase.app() : firebase.initializeApp(window.FIELDNOTES_FIREBASE_CONFIG);
    firebaseAuth = app.auth();
    firestore = app.firestore();
    firebaseAuth.onAuthStateChanged(handleAuthStateChange, (error) => {
      reportSyncError('Firebase authentication setup', error, 'firebase/auth-state-failed');
    });
  } catch (error) {
    reportSyncError('Firebase setup', error, 'firebase/initialization-failed');
  }
}

function toggleGoogleSignIn() {
  setSignInMessage('');
  if (!firebaseConfigIsReady()) {
    reportSyncError('Firebase setup', firebaseConfigError());
    window.alert('Add your Firebase web app config to firebase-config.js before signing in.');
    return;
  }
  if (!firebaseAuth) {
    const error = new Error('Firebase could not initialize. Check your Firebase config and network connection.');
    error.code = 'firebase/not-initialized';
    reportSyncError('Firebase setup', error);
    window.alert('Firebase could not initialize. Check your Firebase config and network connection.');
    return;
  }
  if (firebaseAuth.currentUser) {
    elements.signInButton.disabled = true;
    firebaseAuth.signOut()
      .catch((error) => {
        reportSyncError('Google sign-out', error, 'firebase/sign-out-failed');
      })
      .finally(() => {
        elements.signInButton.disabled = false;
      });
    return;
  }

  if (isInAppBrowser()) {
    setSignInMessage('Open this page in Chrome or Safari to sign in with Google.');
    return;
  }

  elements.signInButton.disabled = true;
  try {
    const provider = new firebase.auth.GoogleAuthProvider();
    const signInAttempt = firebaseAuth.signInWithPopup(provider);
    signInAttempt
      .then(() => setSignInMessage(''))
      .catch(showGoogleSignInError)
      .finally(() => {
        elements.signInButton.disabled = false;
      });
  } catch (error) {
    showGoogleSignInError(error);
    elements.signInButton.disabled = false;
  }
}

window.addEventListener('offline', () => {
  if (currentUser) setSyncStatus('Offline', 'offline');
});
window.addEventListener('online', () => {
  if (!currentUser) return;
  if (!userDocument) connectCloudListener();
  else if (cloudInitialResolved) scheduleCloudWrite(0);
});

function numberFrom(input) {
  const value = Number.parseFloat(input.value);
  return Number.isFinite(value) && value > 0 ? value : 0;
}

function money(value, currency = 'USD') {
  const symbol = currency === 'ILS' ? '₪' : '$';
  return `${symbol}${Math.abs(value).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function signedMoney(value, currency = 'USD') {
  return `${value < 0 ? '−' : value > 0 ? '+' : ''}${money(value, currency)}`;
}

function formatDate(date) {
  if (!date) return '—';
  const parsed = new Date(`${date}T00:00:00`);
  return Number.isNaN(parsed.getTime()) ? '—' : new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(parsed);
}

function showQuoteStatus(element, message, isError = false) {
  element.textContent = message;
  element.classList.toggle('error', isError);
}

function quoteTime(timestamp) {
  return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }).format(new Date(timestamp * 1000));
}

function fxQuoteTime(timestamp) {
  if (hasLocalQuoteApi) return quoteTime(timestamp);
  return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(timestamp * 1000));
}

function isValidDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function isValidBuy(buy) {
  return Boolean(
    buy
    && typeof buy === 'object'
    && typeof buy.id === 'string'
    && buy.id
    && Number.isFinite(buy.shares)
    && buy.shares > 0
    && Number.isFinite(buy.price)
    && buy.price > 0
    && isValidDate(buy.date)
    && (buy.purchaseExchangeRate === undefined || (Number.isFinite(buy.purchaseExchangeRate) && buy.purchaseExchangeRate > 0))
    && (buy.fee === undefined || (Number.isFinite(buy.fee) && buy.fee >= 0))
    && (buy.feeCurrency === undefined || buy.feeCurrency === 'USD' || buy.feeCurrency === 'ILS')
    && (buy.updatedAt === undefined || (Number.isFinite(buy.updatedAt) && buy.updatedAt >= 0))
    && (buy.deleted === undefined || typeof buy.deleted === 'boolean'),
  );
}

function isValidDividend(dividend) {
  return Boolean(
    dividend
    && typeof dividend === 'object'
    && typeof dividend.id === 'string'
    && dividend.id
    && isValidDate(dividend.date)
    && Number.isFinite(dividend.amount)
    && dividend.amount > 0
    && (dividend.reinvested === undefined || typeof dividend.reinvested === 'boolean')
    && (dividend.shares === undefined || (Number.isFinite(dividend.shares) && dividend.shares > 0))
    && (dividend.withholding === undefined || (Number.isFinite(dividend.withholding) && dividend.withholding >= 0))
    && (dividend.updatedAt === undefined || (Number.isFinite(dividend.updatedAt) && dividend.updatedAt >= 0))
    && (dividend.deleted === undefined || typeof dividend.deleted === 'boolean'),
  );
}

function createId() {
  return crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
}

function svgElement(name, attributes = {}) {
  const element = document.createElementNS('http://www.w3.org/2000/svg', name);
  for (const [attribute, value] of Object.entries(attributes)) element.setAttribute(attribute, value);
  return element;
}

function drawPriceChart() {
  const svg = document.querySelector('#price-chart');
  const empty = document.querySelector('#chart-empty');
  const buys = state.buys.filter((buy) => !buy.deleted).sort((first, second) => (first.date || '').localeCompare(second.date || ''));
  svg.replaceChildren(svg.querySelector('desc'));
  elements.chartTooltip.hidden = true;
  svg.hidden = buys.length === 0;
  empty.hidden = buys.length > 0;
  if (!buys.length) return;

  const plot = { left: 62, right: 760, top: 24, bottom: 244 };
  const values = buys.map((buy) => buy.price);
  const currentPrice = numberFrom(elements.currentPrice);
  if (currentPrice) values.push(currentPrice);
  const low = Math.min(...values);
  const high = Math.max(...values);
  const padding = Math.max((high - low) * 0.12, high * 0.015, 0.5);
  const minPrice = Math.max(0, low - padding);
  const maxPrice = high + padding;
  const dateValues = buys.map((buy) => isValidDate(buy.date) ? new Date(`${buy.date}T00:00:00Z`).getTime() : NaN);
  const validDates = dateValues.every(Number.isFinite);
  const firstDate = validDates ? Math.min(...dateValues) : 0;
  const lastDate = validDates ? Math.max(...dateValues) : Math.max(buys.length - 1, 1);
  const xFor = (index) => {
    const time = validDates ? dateValues[index] : index;
    return firstDate === lastDate ? (plot.left + plot.right) / 2 : plot.left + ((time - firstDate) / (lastDate - firstDate)) * (plot.right - plot.left);
  };
  const yFor = (price) => plot.bottom - ((price - minPrice) / (maxPrice - minPrice)) * (plot.bottom - plot.top);

  for (let tick = 0; tick <= 4; tick += 1) {
    const y = plot.top + ((plot.bottom - plot.top) * tick) / 4;
    const amount = maxPrice - ((maxPrice - minPrice) * tick) / 4;
    svg.append(svgElement('line', { x1: plot.left, x2: plot.right, y1: y, y2: y, class: 'chart-gridline' }));
    const label = svgElement('text', { x: plot.left - 10, y: y + 4, 'text-anchor': 'end', class: 'chart-axis-label' });
    label.textContent = `$${amount.toFixed(0)}`;
    svg.append(label);
  }

  if (currentPrice) {
    const y = yFor(currentPrice);
    svg.append(svgElement('line', { x1: plot.left, x2: plot.right, y1: y, y2: y, class: 'chart-market-line' }));
    const pillY = Math.max(plot.top + 2, Math.min(y - 27, plot.bottom - 24));
    svg.append(svgElement('rect', {
      x: plot.left + 8,
      y: pillY,
      width: 132,
      height: 21,
      rx: 5,
      class: 'chart-market-pill',
    }));
    const label = svgElement('text', { x: plot.left + 16, y: pillY + 15, class: 'chart-market-label' });
    label.textContent = `Market $${currentPrice.toFixed(2)}`;
    svg.append(label);
  }

  let runningShares = 0;
  let runningCost = 0;
  const averagePoints = buys.map((buy, index) => {
    runningShares += buy.shares;
    runningCost += buy.shares * buy.price;
    return { x: xFor(index), y: yFor(runningCost / runningShares) };
  });
  const path = averagePoints.map((point, index) => `${index ? 'L' : 'M'} ${point.x} ${point.y}`).join(' ');
  svg.append(svgElement('path', { d: path, class: 'chart-average-line' }));
  for (const point of averagePoints) svg.append(svgElement('circle', { cx: point.x, cy: point.y, r: 3, class: 'chart-average-point' }));

  const activeDotLayer = svgElement('g', { 'aria-hidden': 'true' });
  for (let index = 0; index < buys.length; index += 1) {
    const buy = buys[index];
    const x = xFor(index);
    const y = yFor(buy.price);
    const buyValue = buy.shares * buy.price;
    const lotReturn = currentPrice && buyValue ? ((buy.shares * currentPrice - buyValue) / buyValue) * 100 : null;
    const returnText = lotReturn === null ? '—' : `${lotReturn > 0 ? '+' : ''}${lotReturn.toFixed(2)}%`;
    const shareLabel = buy.shares === 1 ? 'share' : 'shares';
    const details = `${formatDate(buy.date)} · ${buy.shares.toLocaleString('en-US', { maximumFractionDigits: 6 })} ${shareLabel}\nBuy price ${money(buy.price)} · Return ${returnText}`;
    const mark = svgElement('g', {
      class: 'chart-purchase-mark',
      tabindex: '0',
      role: 'img',
      'aria-label': details.replace('\n', '. '),
      'aria-describedby': 'chart-tooltip',
    });
    const hit = svgElement('circle', { cx: x, cy: y, r: 24, class: 'chart-purchase-hit' });
    const dot = svgElement('circle', { cx: x, cy: y, r: 4, class: 'chart-purchase-point' });
    const title = svgElement('title');
    title.textContent = details.replace('\n', ' · ');
    mark.append(hit, dot, title);

    const showTooltip = () => {
      elements.chartTooltip.textContent = details;
      elements.chartTooltip.hidden = false;
      mark.classList.add('is-active');
      activeDotLayer.replaceChildren(svgElement('circle', { cx: x, cy: y, r: 8, class: 'chart-purchase-active' }));
      const point = svg.createSVGPoint();
      point.x = x;
      point.y = y;
      const transform = svg.getScreenCTM();
      if (!transform) return;
      const screenPoint = point.matrixTransform(transform);
      const cardRect = svg.parentElement.getBoundingClientRect();
      const tooltipRect = elements.chartTooltip.getBoundingClientRect();
      const left = Math.max(8, Math.min(
        screenPoint.x - cardRect.left - tooltipRect.width / 2,
        cardRect.width - tooltipRect.width - 8,
      ));
      const above = screenPoint.y - cardRect.top - tooltipRect.height - 12;
      const top = above >= 8 ? above : Math.min(cardRect.height - tooltipRect.height - 8, screenPoint.y - cardRect.top + 12);
      elements.chartTooltip.style.left = `${left}px`;
      elements.chartTooltip.style.top = `${Math.max(8, top)}px`;
    };
    const hideTooltip = () => {
      mark.classList.remove('is-active');
      activeDotLayer.replaceChildren();
      elements.chartTooltip.hidden = true;
    };
    mark.addEventListener('pointerenter', showTooltip);
    mark.addEventListener('pointerleave', () => {
      if (!mark.matches(':focus')) hideTooltip();
    });
    mark.addEventListener('focus', showTooltip);
    mark.addEventListener('blur', hideTooltip);
    svg.append(mark);
  }
  svg.append(activeDotLayer);

  const firstLabel = svgElement('text', { x: plot.left, y: 272, 'text-anchor': 'start', class: 'chart-axis-label' });
  firstLabel.textContent = formatDate(buys[0].date);
  svg.append(firstLabel);
  if (buys.length > 1) {
    const lastLabel = svgElement('text', { x: plot.right, y: 272, 'text-anchor': 'end', class: 'chart-axis-label' });
    lastLabel.textContent = formatDate(buys[buys.length - 1].date);
    svg.append(lastLabel);
  }
}

async function refreshQuote() {
  elements.refreshQuote.disabled = true;
  if (hasLocalQuoteApi) showQuoteStatus(elements.spyQuoteStatus, 'Getting SPY quote…');
  showQuoteStatus(elements.fxQuoteStatus, 'Getting USD / ILS rate…');
  const spyQuoteRequest = (async () => {
    if (hasLocalQuoteApi) {
      const response = await fetch('/api/spy-price', { cache: 'no-store' });
      if (!response.ok) throw new Error('SPY quote request failed');
      return response.json();
    }

    try {
      const response = await fetch('https://query1.finance.yahoo.com/v8/finance/chart/SPY?range=1d&interval=1m', { cache: 'no-store' });
      if (!response.ok) throw new Error('Live SPY quote request failed');
      const payload = await response.json();
      const metadata = payload.chart?.result?.[0]?.meta;
      if (!metadata) throw new Error('Live SPY quote is unavailable');
      return {
        price: Number(metadata.regularMarketPrice),
        currency: metadata.currency,
        timestamp: Number(metadata.regularMarketTime),
      };
    } catch (liveError) {
      const response = await fetch(`./spy-price.json?${Date.now()}`, { cache: 'no-store' });
      if (!response.ok) throw liveError;
      return response.json();
    }
  })();
  const fxQuoteRequest = hasLocalQuoteApi
    ? fetch('/api/usd-ils', { cache: 'no-store' }).then(async (response) => {
      if (!response.ok) throw new Error('USD / ILS quote request failed');
      return response.json();
    })
    : fetch('https://open.er-api.com/v6/latest/USD', { cache: 'no-store' }).then(async (response) => {
      if (!response.ok) throw new Error('USD / ILS quote request failed');
      const quote = await response.json();
      return {
        price: quote.rates?.ILS,
        currency: quote.result === 'success' && quote.base_code === 'USD' ? 'ILS' : '',
        timestamp: quote.time_last_update_unix,
      };
    });
  const requests = await Promise.allSettled([spyQuoteRequest, fxQuoteRequest]);

  const [spyResult, fxResult] = requests;
  if (spyResult?.status === 'fulfilled' && spyResult.value.currency === 'USD' && Number.isFinite(spyResult.value.price) && spyResult.value.price > 0 && Number.isFinite(spyResult.value.timestamp)) {
    elements.currentPrice.value = spyResult.value.price.toFixed(2);
    state.currentPrice = elements.currentPrice.value;
    state.quoteUpdatedAt = spyResult.value.timestamp;
    showQuoteStatus(elements.spyQuoteStatus, `SPY · ${quoteTime(spyResult.value.timestamp)}`);
  } else if (spyResult) {
    const savedTime = state.quoteUpdatedAt ? ` · saved ${quoteTime(state.quoteUpdatedAt)}` : '';
    showQuoteStatus(elements.spyQuoteStatus, `SPY unavailable${savedTime} · enter manually`, true);
  }

  if (fxResult.status === 'fulfilled' && fxResult.value.currency === 'ILS' && Number.isFinite(fxResult.value.price) && fxResult.value.price > 0 && Number.isFinite(fxResult.value.timestamp)) {
    elements.exchangeRate.value = fxResult.value.price.toString();
    state.exchangeRate = elements.exchangeRate.value;
    state.exchangeRateUpdatedAt = fxResult.value.timestamp;
    showQuoteStatus(elements.fxQuoteStatus, `USD / ILS · ${fxQuoteTime(fxResult.value.timestamp)}`);
  } else {
    const savedTime = state.exchangeRateUpdatedAt ? ` · saved ${fxQuoteTime(state.exchangeRateUpdatedAt)}` : '';
    showQuoteStatus(elements.fxQuoteStatus, `USD / ILS unavailable${savedTime} · enter manually`, true);
  }

  saveState();
  render();
  elements.refreshQuote.disabled = false;
}

function showUndoToast(kind, message, undo) {
  const toast = document.createElement('div');
  toast.className = 'undo-toast';
  toast.dataset.kind = kind;
  toast.setAttribute('role', 'status');
  const label = document.createElement('span');
  label.textContent = message;
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Undo';
  const timeout = window.setTimeout(() => toast.remove(), 6000);
  button.addEventListener('click', () => {
    window.clearTimeout(timeout);
    toast.remove();
    undo();
  });
  toast.append(label, button);
  elements.toastRegion.append(toast);
}

function dismissUndoToasts(kind) {
  const selector = kind ? `[data-kind="${kind}"]` : '.undo-toast';
  for (const toast of elements.toastRegion.querySelectorAll(selector)) toast.remove();
}

function render() {
  const currentPrice = numberFrom(elements.currentPrice);
  const exchangeRate = numberFrom(elements.exchangeRate);
  const activeBuys = state.buys.filter((buy) => !buy.deleted);
  const activeDividends = dividends.filter((dividend) => !dividend.deleted);
  const buyShares = activeBuys.reduce((total, buy) => total + buy.shares, 0);
  const reinvestedShares = activeDividends.reduce(
    (total, dividend) => total + (dividend.reinvested === true && Number.isFinite(dividend.shares) ? dividend.shares : 0),
    0,
  );
  const totalShares = buyShares + reinvestedShares;
  const invested = activeBuys.reduce((total, buy) => {
    const fee = Number.isFinite(buy.fee) ? buy.fee : 0;
    return total + buy.shares * buy.price + (buy.feeCurrency === 'ILS' ? fee / (numberFrom(elements.exchangeRate) || 1) : fee);
  }, 0);
  const dividendsTotal = activeDividends.reduce((total, dividend) => total + dividend.amount, 0);
  const cashDividends = activeDividends.reduce(
    (total, dividend) => total + (dividend.reinvested === true ? 0 : dividend.amount),
    0,
  );
  const holdingsValue = currentPrice ? totalShares * currentPrice : 0;
  const currentValue = holdingsValue + cashDividends;
  const shareGain = holdingsValue - invested;
  const totalMadeUsd = currentValue - invested;
  const returnPercent = invested ? (totalMadeUsd / invested) * 100 : 0;
  const investedIls = activeBuys.reduce((total, buy) => {
    const purchaseRate = Number.isFinite(buy.purchaseExchangeRate) && buy.purchaseExchangeRate > 0 ? buy.purchaseExchangeRate : exchangeRate;
    const fee = Number.isFinite(buy.fee) ? buy.fee : 0;
    const feeIls = buy.feeCurrency === 'ILS' ? fee : fee * purchaseRate;
    return total + buy.shares * buy.price * purchaseRate + feeIls;
  }, 0);
  const currentValueIls = currentPrice ? totalShares * currentPrice * exchangeRate : 0;
  const profitIls = currentValueIls - investedIls;
  const fxAdjustment = activeBuys.reduce((total, buy) => {
    const purchaseRate = Number.isFinite(buy.purchaseExchangeRate) && buy.purchaseExchangeRate > 0 ? buy.purchaseExchangeRate : exchangeRate;
    return total + buy.shares * buy.price * Math.max(exchangeRate - purchaseRate, 0);
  }, 0);
  const taxableRealGainIls = Math.max(0, profitIls - fxAdjustment);
  const estimatedTaxIls = taxableRealGainIls * 0.25;
  const totalProfitIls = profitIls + cashDividends * exchangeRate;
  const withholdingIls = activeDividends.reduce((total, dividend) => {
    const withholding = Number.isFinite(dividend.withholding) ? dividend.withholding : 0;
    return total + withholding * exchangeRate;
  }, 0);
  const withholdingCreditIls = Math.min(estimatedTaxIls, withholdingIls);
  const netProfitIls = totalProfitIls - Math.max(0, estimatedTaxIls - withholdingCreditIls);

  document.querySelector('#return-percent').textContent = `${returnPercent.toFixed(2)}%`;
  document.querySelector('#return-percent').classList.toggle('negative', returnPercent < 0);
  elements.returnDirection.textContent = returnPercent < 0 ? '▼' : '▲';
  elements.returnDirection.classList.toggle('negative', returnPercent < 0);
  elements.returnDirection.title = returnPercent < 0 ? 'Negative total return' : 'Positive total return';
  document.querySelector('#profit-usd').textContent = signedMoney(totalMadeUsd);
  document.querySelector('#profit-usd').classList.toggle('negative', totalMadeUsd < 0);
  document.querySelector('#profit-ils').textContent = signedMoney(totalProfitIls, 'ILS');
  document.querySelector('#profit-ils').classList.toggle('negative', totalProfitIls < 0);
  document.querySelector('#net-profit-ils').textContent = signedMoney(netProfitIls, 'ILS');
  document.querySelector('#net-profit-ils').classList.toggle('negative', netProfitIls < 0);
  document.querySelector('#average-price').textContent = money(totalShares ? invested / totalShares : 0);
  document.querySelector('#shares-caption').textContent = `Across ${totalShares.toLocaleString('en-US', { maximumFractionDigits: 6 })} ${totalShares === 1 ? 'share' : 'shares'}`;
  document.querySelector('#invested-value').textContent = money(invested);
  document.querySelector('#current-value').textContent = money(currentValue);
  document.querySelector('#dividend-total').textContent = money(dividendsTotal);
  document.querySelector('#lot-count').textContent = activeBuys.length.toString();
  document.querySelector('#heading-count').textContent = `(${activeBuys.length})`;
  document.querySelector('#dividend-count').textContent = `(${activeDividends.length})`;

  elements.list.replaceChildren();
  const sortedBuys = [...activeBuys].sort((first, second) => (second.date || '').localeCompare(first.date || ''));
  if (activeBuys.length <= 8) showAllBuys = false;
  const visibleBuys = showAllBuys ? sortedBuys : sortedBuys.slice(0, 8);
  for (const buy of visibleBuys) {
    const row = document.createElement('tr');
    const buyFee = Number.isFinite(buy.fee) ? buy.fee : 0;
    const buyFeeCurrency = buy.feeCurrency === 'ILS' ? 'ILS' : 'USD';
    const buyFeeUsd = buyFeeCurrency === 'ILS'
      ? buyFee / (numberFrom(elements.exchangeRate) || 1)
      : buyFee;
    const buyValue = buy.shares * buy.price + buyFeeUsd;
    const buyFeeText = buyFee
      ? `${buyFeeCurrency === 'ILS' ? '₪' : '$'}${buyFee.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
      : '—';
    const lotValue = currentPrice ? buy.shares * currentPrice : 0;
    const lotProfit = currentPrice ? lotValue - buyValue : 0;
    const lotReturn = buyValue && currentPrice ? (lotProfit / buyValue) * 100 : 0;
    const cells = [
      { text: formatDate(buy.date), className: 'date-cell' },
      { text: buy.shares.toFixed(4), className: 'numeric' },
      { text: money(buy.price), className: 'numeric' },
      { text: money(buyValue), className: 'numeric' },
      { text: buyFeeText, className: 'numeric' },
      { text: currentPrice ? money(lotValue) : '—', className: 'numeric' },
      { text: currentPrice ? `${lotReturn > 0 ? '+' : ''}${lotReturn.toFixed(2)}%` : '—', className: `numeric return-cell ${lotReturn < 0 ? 'negative' : 'positive'}` },
    ];
    for (const cell of cells) {
      const td = document.createElement('td');
      td.textContent = cell.text;
      td.className = cell.className;
      row.append(td);
    }
    const actionCell = document.createElement('td');
    const rowActions = document.createElement('div');
    rowActions.className = 'row-actions';
    const edit = document.createElement('button');
    edit.type = 'button';
    edit.className = 'edit-button';
    edit.textContent = '✎';
    edit.disabled = !stateWritable;
    edit.setAttribute('aria-label', `Edit buy of ${buy.shares} shares at ${money(buy.price)}`);
    edit.addEventListener('click', () => openBuyEditDialog(buy));
    rowActions.append(edit);
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'remove-button';
    remove.textContent = '×';
    remove.disabled = !stateWritable;
    remove.setAttribute('aria-label', `Remove buy of ${buy.shares} shares at ${money(buy.price)}`);
    remove.addEventListener('click', () => {
      if (!window.confirm(`Remove this buy of ${buy.shares} shares at ${money(buy.price)}?`)) return;
      state.buys = state.buys.map((item) => item.id === buy.id
        ? { ...item, deleted: true, updatedAt: nextUpdatedAt(item.updatedAt) }
        : item);
      saveState();
      render();
      showUndoToast('buy', 'Buy lot deleted.', () => {
        state.buys = state.buys.map((item) => item.id === buy.id
          ? { ...item, deleted: false, updatedAt: nextUpdatedAt(item.updatedAt) }
          : item);
        saveState();
        render();
      });
    });
    rowActions.append(remove);
    actionCell.append(rowActions);
    row.append(actionCell);
    elements.list.append(row);
  }

  const isEmpty = activeBuys.length === 0;
  elements.emptyState.classList.toggle('visible', isEmpty);
  elements.list.hidden = isEmpty;
  elements.clearAll.hidden = isEmpty;
  elements.toggleBuyList.hidden = activeBuys.length <= 8;
  elements.toggleBuyList.textContent = showAllBuys ? 'Show less' : `Show all (${activeBuys.length})`;
  document.querySelector('#return-caption').textContent = currentPrice ? 'Includes cash dividends and reinvested shares' : 'Enter a SPY price to see your return';

  elements.dividendList.replaceChildren();
  for (const dividend of [...activeDividends].sort((first, second) => second.date.localeCompare(first.date))) {
    const row = document.createElement('tr');
    const dateCell = document.createElement('td');
    dateCell.className = 'date-cell';
    dateCell.textContent = formatDate(dividend.date);
    const amountCell = document.createElement('td');
    amountCell.className = 'numeric';
    amountCell.textContent = money(dividend.amount);
    const withholdingCell = document.createElement('td');
    withholdingCell.className = 'numeric';
    const withholding = Number.isFinite(dividend.withholding) ? dividend.withholding : 0;
    withholdingCell.textContent = withholding ? money(withholding) : '—';
    const grossCell = document.createElement('td');
    grossCell.className = 'numeric';
    grossCell.textContent = money(dividend.amount + withholding);
    const reinvestedCell = document.createElement('td');
    reinvestedCell.textContent = dividend.reinvested === true ? 'Yes' : 'No';
    const sharesCell = document.createElement('td');
    sharesCell.className = 'numeric';
    sharesCell.textContent = dividend.reinvested === true && Number.isFinite(dividend.shares)
      ? dividend.shares.toLocaleString('en-US', { maximumFractionDigits: 8 })
      : '—';
    const actionCell = document.createElement('td');
    const rowActions = document.createElement('div');
    rowActions.className = 'row-actions';
    const edit = document.createElement('button');
    edit.type = 'button';
    edit.className = 'edit-button';
    edit.textContent = '✎';
    edit.disabled = !dividendsWritable;
    edit.setAttribute('aria-label', `Edit dividend of ${money(dividend.amount)}`);
    edit.addEventListener('click', () => openDividendEditDialog(dividend));
    rowActions.append(edit);
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'remove-button';
    remove.textContent = '×';
    remove.disabled = !dividendsWritable;
    remove.setAttribute('aria-label', `Remove dividend of ${money(dividend.amount)}`);
    remove.addEventListener('click', () => {
      if (!window.confirm(`Remove the ${money(dividend.amount)} dividend from ${formatDate(dividend.date)}?`)) return;
      dividends = dividends.map((item) => item.id === dividend.id
        ? { ...item, deleted: true, updatedAt: nextUpdatedAt(item.updatedAt) }
        : item);
      saveDividends();
      render();
      showUndoToast('dividend', 'Dividend deleted.', () => {
        dividends = dividends.map((item) => item.id === dividend.id
          ? { ...item, deleted: false, updatedAt: nextUpdatedAt(item.updatedAt) }
          : item);
        saveDividends();
        render();
      });
    });
    rowActions.append(remove);
    actionCell.append(rowActions);
    row.append(dateCell, amountCell, withholdingCell, grossCell, reinvestedCell, sharesCell, actionCell);
    elements.dividendList.append(row);
  }
  const noDividends = dividends.length === 0;
  elements.dividendEmpty.classList.toggle('visible', noDividends);
  elements.dividendEmpty.hidden = !noDividends;
  elements.dividendList.hidden = noDividends;
  renderInsights({
    currentPrice,
    activeBuys,
    activeDividends,
    shares: totalShares,
    invested,
    currentValue,
    shareGain,
    dividendsTotal,
    cashDividends,
    totalMade: totalMadeUsd,
    totalProfitIls,
  });
  drawPriceChart();
}

function renderInsights(data) {
  renderBreakEven(data);
  renderReturnBreakdown(data);
  renderDividendCalendar(data.activeDividends, data.dividendsTotal);
  renderBuyingStreak(data.activeBuys);
  renderGoal(data.currentValue);
  renderPlanner(data.currentValue);
}

function renderBreakEven({ currentPrice, shares, invested }) {
  const averageBuy = shares ? invested / shares : 0;
  const canCompare = shares > 0 && currentPrice > 0;
  elements.breakEvenEmpty.hidden = canCompare;
  elements.breakEvenContent.hidden = !canCompare;
  if (!canCompare) {
    elements.breakEvenGauge.setAttribute('aria-label', 'Break-even comparison unavailable');
    return;
  }

  const difference = (currentPrice / averageBuy - 1) * 100;
  const isPositive = difference >= 0;
  const cushion = (1 - averageBuy / currentPrice) * 100;
  const breakEvenGap = ((averageBuy / currentPrice - 1) * 100).toFixed(1);
  const lower = Math.min(averageBuy, currentPrice) * 0.95;
  const upper = Math.max(averageBuy, currentPrice) * 1.05;
  const position = (value) => Math.max(0, Math.min(100, ((value - lower) / (upper - lower)) * 100));
  const averagePosition = position(averageBuy);
  const marketPosition = position(currentPrice);

  elements.breakEvenGauge.classList.toggle('negative', !isPositive);
  elements.breakEvenPercent.textContent = difference === 0
    ? '0.0%'
    : `${isPositive ? '+' : '−'}${Math.abs(difference).toFixed(1)}%`;
  elements.breakEvenCaption.textContent = difference === 0
    ? 'SPY is at your average buy'
    : `${Math.abs(difference).toFixed(1)}% ${isPositive ? 'above' : 'below'} your average buy`;
  elements.gaugeAverageLabel.textContent = `Average ${money(averageBuy)}`;
  elements.gaugeMarketLabel.textContent = `Market ${money(currentPrice)}`;
  elements.gaugeMarketLabel.classList.toggle('negative', !isPositive);
  elements.gaugeAverageMarker.style.left = `${averagePosition}%`;
  elements.gaugeMarketMarker.style.left = `${marketPosition}%`;
  elements.gaugeRange.style.left = `${Math.min(averagePosition, marketPosition)}%`;
  elements.gaugeRange.style.width = `${Math.abs(marketPosition - averagePosition)}%`;
  elements.gaugeRange.parentElement.classList.toggle('negative', !isPositive);
  elements.safetyCushion.textContent = isPositive
    ? `${cushion.toFixed(1)}%`
    : `+${breakEvenGap}%`;
  elements.safetyCushion.parentElement.classList.toggle('negative', !isPositive);
  elements.safetyCushion.previousElementSibling.textContent = isPositive ? 'SAFETY CUSHION' : 'BREAK-EVEN GAP';
  elements.safetyCaption.textContent = isPositive
    ? `SPY can fall to ${money(averageBuy)} before you're at a loss.`
    : `SPY needs +${breakEvenGap}% to break even at ${money(averageBuy)}.`;
  elements.breakEvenGauge.setAttribute(
    'aria-label',
    `SPY is ${Math.abs(difference).toFixed(1)} percent ${isPositive ? 'above' : 'below'} your average buy of ${money(averageBuy)}; current market price ${money(currentPrice)}.`,
  );
}

function renderReturnBreakdown({ activeBuys, activeDividends, invested, shareGain, cashDividends, totalMade, totalProfitIls }) {
  const componentsTotal = invested + Math.abs(shareGain) + cashDividends;
  const widths = componentsTotal > 0
    ? [invested, Math.abs(shareGain), cashDividends].map((value) => (value / componentsTotal) * 100)
    : [0, 0, 0];
  elements.returnBarInvested.style.width = `${widths[0]}%`;
  elements.returnBarGain.style.width = `${widths[1]}%`;
  elements.returnBarGain.classList.toggle('negative', shareGain < 0);
  elements.returnBarDividends.style.width = `${widths[2]}%`;
  elements.breakdownInvested.textContent = money(invested);
  elements.breakdownGain.textContent = signedMoney(shareGain);
  elements.breakdownGain.classList.toggle('negative', shareGain < 0);
  elements.breakdownGain.classList.toggle('positive', shareGain > 0);
  elements.breakdownGain.parentElement.classList.toggle('negative', shareGain < 0);
  elements.breakdownTotal.textContent = signedMoney(totalMade);
  elements.breakdownTotal.classList.toggle('negative', totalMade < 0);
  elements.breakdownIls.textContent = signedMoney(totalProfitIls, 'ILS');
  elements.breakdownIls.classList.toggle('negative', totalProfitIls < 0);
  elements.returnBar.setAttribute(
    'aria-label',
    `Invested ${money(invested)}, share gain or loss ${signedMoney(shareGain)}, cash dividends ${signedMoney(cashDividends)}.`,
  );
  elements.returnBreakdownEmpty.hidden = activeBuys.length > 0 || activeDividends.length > 0;
}

function dividendYears(activeDividends) {
  return [...new Set(activeDividends.map((dividend) => Number(dividend.date.slice(0, 4))))]
    .sort((first, second) => first - second);
}

function monthLabel(year, month, options = { month: 'long' }) {
  return new Intl.DateTimeFormat('en-US', { ...options, timeZone: 'UTC' }).format(new Date(Date.UTC(year, month, 1)));
}

function estimateNextDividend(activeDividends) {
  if (activeDividends.length < 3) return null;
  const ordered = [...activeDividends].sort((first, second) => first.date.localeCompare(second.date));
  const dates = ordered.map((dividend) => new Date(`${dividend.date}T00:00:00Z`).getTime());
  const gaps = dates.slice(1).map((date, index) => Math.round((date - dates[index]) / 86400000));
  const monthGaps = ordered.slice(1).map((dividend, index) => {
    const previous = ordered[index].date;
    return (Number(dividend.date.slice(0, 4)) - Number(previous.slice(0, 4))) * 12
      + Number(dividend.date.slice(5, 7)) - Number(previous.slice(5, 7));
  });
  if (gaps.some((gap) => gap < 75 || gap > 105)
    || monthGaps.some((gap) => gap < 2 || gap > 4)
    || Math.max(...gaps) - Math.min(...gaps) > 21) return null;
  const sortedGaps = [...gaps].sort((first, second) => first - second);
  const typicalGap = sortedGaps[Math.floor(sortedGaps.length / 2)];
  return new Date(dates[dates.length - 1] + typicalGap * 86400000);
}

function renderDividendCalendar(activeDividends, dividendsTotal) {
  const years = dividendYears(activeDividends);
  const currentYear = new Date().getFullYear();
  if (years.length && !years.includes(selectedDividendYear)) {
    selectedDividendYear = years.includes(currentYear) ? currentYear : years[years.length - 1];
  }
  elements.dividendYearSwitcher.hidden = years.length < 2;
  elements.dividendCalendarTitle.textContent = years.length ? `Dividends ${selectedDividendYear}` : 'Dividend calendar';
  elements.dividendCalendarEmpty.hidden = activeDividends.length > 0;
  elements.dividendBars.hidden = activeDividends.length === 0;
  elements.dividendReceived.textContent = money(dividendsTotal);
  elements.dividendPayoutCount.textContent = `${activeDividends.length} ${activeDividends.length === 1 ? 'payout' : 'payouts'} logged`;

  const selectedIndex = years.indexOf(selectedDividendYear);
  elements.dividendCalendarYear.textContent = String(selectedDividendYear || currentYear);
  elements.dividendYearPrevious.disabled = selectedIndex <= 0;
  elements.dividendYearNext.disabled = selectedIndex < 0 || selectedIndex >= years.length - 1;
  elements.dividendBars.replaceChildren();
  if (years.length) {
    const monthlyTotals = Array(12).fill(0);
    for (const dividend of activeDividends) {
      if (Number(dividend.date.slice(0, 4)) === selectedDividendYear) {
        monthlyTotals[Number(dividend.date.slice(5, 7)) - 1] += dividend.amount;
      }
    }
    const maximum = Math.max(...monthlyTotals);
    const accessibleMonths = [];
    for (let month = 0; month < 12; month += 1) {
      const column = document.createElement('div');
      column.className = 'dividend-month';
      const amount = document.createElement('span');
      amount.className = 'dividend-month-amount';
      amount.textContent = monthlyTotals[month] ? money(monthlyTotals[month]) : '';
      const track = document.createElement('span');
      track.className = 'dividend-month-track';
      const bar = document.createElement('span');
      bar.className = 'dividend-month-bar';
      bar.style.height = maximum ? `${(monthlyTotals[month] / maximum) * 100}%` : '0%';
      track.append(bar);
      const label = document.createElement('span');
      label.className = 'dividend-month-label';
      label.textContent = monthLabel(selectedDividendYear, month, { month: 'narrow' });
      column.append(amount, track, label);
      elements.dividendBars.append(column);
      accessibleMonths.push(`${monthLabel(selectedDividendYear, month)} ${selectedDividendYear}: ${money(monthlyTotals[month])}`);
    }
    elements.dividendBars.setAttribute('aria-label', `Monthly dividend payments: ${accessibleMonths.join('; ')}`);
  } else {
    elements.dividendBars.removeAttribute('aria-label');
  }

  const estimatedDate = estimateNextDividend(activeDividends);
  elements.nextPayout.hidden = !estimatedDate;
  elements.nextPayoutDate.textContent = estimatedDate
    ? `~ ${new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(estimatedDate)}`
    : '';
}

function renderBuyingStreak(activeBuys) {
  elements.buyHeatmap.replaceChildren();
  elements.buyingStreakEmpty.hidden = activeBuys.length > 0;
  elements.buyHeatmap.hidden = activeBuys.length === 0;
  if (!activeBuys.length) {
    elements.buyStreak.textContent = '0 months';
    elements.buyMonthsCount.textContent = '0 of 0';
    elements.buyCountCaption.textContent = '0 buys total';
    return;
  }

  const firstBuy = activeBuys.reduce((earliest, buy) => (buy.date < earliest ? buy.date : earliest), activeBuys[0].date);
  const today = new Date();
  const firstOrdinal = Number(firstBuy.slice(0, 4)) * 12 + Number(firstBuy.slice(5, 7)) - 1;
  const currentOrdinal = today.getFullYear() * 12 + today.getMonth();
  const monthCount = Math.max(0, currentOrdinal - firstOrdinal + 1);
  const buysByMonth = new Map();
  for (const buy of activeBuys) {
    const ordinal = Number(buy.date.slice(0, 4)) * 12 + Number(buy.date.slice(5, 7)) - 1;
    buysByMonth.set(ordinal, (buysByMonth.get(ordinal) || 0) + 1);
  }

  const firstYear = Math.floor(firstOrdinal / 12);
  const lastYear = Math.floor(currentOrdinal / 12);
  const header = [
    { text: '', className: 'heatmap-corner' },
    ...Array.from({ length: 12 }, (_, month) => ({
      text: monthLabel(2020, month, { month: 'narrow' }),
      className: 'heatmap-month',
    })),
  ];
  for (const item of header) {
    const label = document.createElement('span');
    label.className = item.className;
    label.textContent = item.text;
    elements.buyHeatmap.append(label);
  }
  for (let year = firstYear; year <= lastYear; year += 1) {
    const yearLabel = document.createElement('span');
    yearLabel.className = 'heatmap-year';
    yearLabel.textContent = String(year);
    elements.buyHeatmap.append(yearLabel);
    for (let month = 0; month < 12; month += 1) {
      const ordinal = year * 12 + month;
      const buys = buysByMonth.get(ordinal) || 0;
      const inRange = ordinal >= firstOrdinal && ordinal <= currentOrdinal;
      const cell = document.createElement('span');
      cell.className = `heatmap-cell ${inRange ? `level-${Math.min(buys, 2)}` : 'inactive'}`;
      cell.setAttribute('role', 'img');
      const monthName = monthLabel(year, month);
      cell.setAttribute(
        'aria-label',
        inRange
          ? `${monthName} ${year}: ${buys} ${buys === 1 ? 'buy' : 'buys'}`
          : `${monthName} ${year}: ${ordinal < firstOrdinal ? 'before first buy' : 'after current month'}`,
      );
      elements.buyHeatmap.append(cell);
    }
  }

  let streak = 0;
  let checkOrdinal = currentOrdinal;
  if (!buysByMonth.has(checkOrdinal)) checkOrdinal -= 1;
  while (checkOrdinal >= firstOrdinal && buysByMonth.has(checkOrdinal)) {
    streak += 1;
    checkOrdinal -= 1;
  }
  let monthsWithBuy = 0;
  for (let ordinal = firstOrdinal; ordinal <= currentOrdinal; ordinal += 1) {
    if (buysByMonth.has(ordinal)) monthsWithBuy += 1;
  }
  elements.buyStreak.textContent = `${streak} ${streak === 1 ? 'month' : 'months'}`;
  elements.buyMonthsCount.textContent = `${monthsWithBuy} of ${monthCount}`;
  elements.buyCountCaption.textContent = `${activeBuys.length} ${activeBuys.length === 1 ? 'buy' : 'buys'} total`;
}

function renderGoal(currentValue) {
  const goal = state.goalAmount;
  elements.goalEmpty.hidden = Boolean(goal);
  elements.goalProgress.hidden = !goal;
  if (!goal) return;

  const percentage = Math.min(100, Math.max(0, (currentValue / goal) * 100));
  const circumference = 2 * Math.PI * 58;
  elements.goalRingValue.style.strokeDasharray = `${circumference}`;
  elements.goalRingValue.style.strokeDashoffset = `${circumference * (1 - percentage / 100)}`;
  elements.goalPercent.textContent = `${Math.round(percentage)}%`;
  elements.goalCurrentValue.textContent = money(currentValue);
  elements.goalTargetValue.textContent = money(goal);
  const reached = currentValue >= goal;
  elements.goalReached.hidden = !reached;
  elements.goalLeftLabel.textContent = reached ? 'GOAL REACHED' : 'LEFT TO GO';
  elements.goalLeftValue.textContent = money(Math.max(0, goal - currentValue));
  elements.goalRing.setAttribute('aria-label', `${Math.round(percentage)} percent of goal; current value ${money(currentValue)} of ${money(goal)}.`);
}

function currencySymbol(currency = plannerSettings.currency) {
  return currency === 'ILS' ? '₪' : '$';
}

function plannerValueInUsd(value, currency) {
  const exchangeRate = numberFrom(elements.exchangeRate);
  return currency === 'ILS' && exchangeRate ? value / exchangeRate : value;
}

function plannerValueFromUsd(value, currency) {
  const exchangeRate = numberFrom(elements.exchangeRate);
  return currency === 'ILS' && exchangeRate ? value * exchangeRate : value;
}

function projectedBalance(initialUsd, monthlyUsd, monthlyFactor, months) {
  let balance = initialUsd;
  for (let month = 0; month < months; month += 1) {
    balance = (balance + monthlyUsd) * monthlyFactor;
  }
  return balance;
}

function requiredMonthlyContribution(initialUsd, targetUsd, monthlyFactor, months) {
  if (months <= 0 || targetUsd <= initialUsd) return 0;
  if (Math.abs(monthlyFactor - 1) < 0.0000001) return (targetUsd - initialUsd) / months;
  const growth = Math.pow(monthlyFactor, months);
  const annuityFactor = monthlyFactor * (growth - 1) / (monthlyFactor - 1);
  return Math.max(0, (targetUsd - initialUsd * growth) / annuityFactor);
}

function estimateGoalDate(initialUsd, monthlyUsd, monthlyFactor, targetUsd) {
  if (targetUsd <= initialUsd) return new Date();
  if (monthlyUsd <= 0 && monthlyFactor <= 1) return null;
  const today = new Date();
  for (let month = 1; month <= 600; month += 1) {
    const balance = projectedBalance(initialUsd, monthlyUsd, monthlyFactor, month);
    if (balance >= targetUsd) {
      const date = new Date(today);
      date.setMonth(date.getMonth() + month);
      return date;
    }
  }
  return null;
}

function updatePlannerCurrencyControls() {
  const currency = plannerSettings.currency;
  for (const button of document.querySelectorAll('.currency-button')) {
    button.classList.toggle('active', button.dataset.currency === currency);
  }
  for (const symbol of document.querySelectorAll('.planner-currency-symbol')) symbol.textContent = currencySymbol(currency);
  for (const label of document.querySelectorAll('.planner-currency-label')) label.textContent = currency;
  const currencyTitle = currency === 'ILS' ? 'ILS' : 'USD';
  elements.plannerContribution.setAttribute('aria-label', `Monthly contribution in ${currencyTitle}`);
  elements.plannerTarget.setAttribute('aria-label', `Target portfolio value in ${currencyTitle}`);
}

function savePlannerInputState() {
  const monthly = Number.parseFloat(elements.plannerContribution.value);
  const target = Number.parseFloat(elements.plannerTarget.value);
  const annualReturn = Number.parseFloat(elements.plannerReturn.value);
  const dividendYield = Number.parseFloat(elements.plannerYield.value);
  plannerSettings.monthlyContribution = Number.isFinite(monthly) && monthly >= 0 ? monthly : 0;
  plannerSettings.targetValue = Number.isFinite(target) && target > 0 ? target : 0;
  plannerSettings.targetDate = elements.plannerTargetDate.value;
  plannerSettings.annualReturn = Number.isFinite(annualReturn) && annualReturn >= 0 ? annualReturn : 11;
  plannerSettings.dividendYield = Number.isFinite(dividendYield) && dividendYield >= 0 ? dividendYield : 1.05;
  savePlannerSettings();
  render();
}

function drawPlannerChart(initialUsd, monthlyUsd, monthlyFactor, targetUsd) {
  const svg = elements.plannerChart;
  const empty = elements.plannerChartEmpty;
  svg.replaceChildren();
  if (!targetUsd || targetUsd <= 0) {
    svg.hidden = true;
    empty.hidden = false;
    return;
  }
  svg.hidden = false;
  empty.hidden = true;
  const plot = { left: 62, right: 770, top: 24, bottom: 224 };
  const points = [];
  let balance = initialUsd;
  points.push({ month: 0, balance });
  for (let month = 1; month <= 600; month += 1) {
    balance = (balance + monthlyUsd) * monthlyFactor;
    if (month % 12 === 0 || balance >= targetUsd) {
      points.push({ month, balance });
      if (balance >= targetUsd) break;
    }
  }
  const maxValue = Math.max(targetUsd, ...points.map((point) => point.balance), 1);
  const yFor = (value) => plot.bottom - (value / maxValue) * (plot.bottom - plot.top);
  const xFor = (month) => plot.left + (month / Math.max(points[points.length - 1].month, 1)) * (plot.right - plot.left);

  for (let tick = 0; tick <= 4; tick += 1) {
    const y = plot.top + ((plot.bottom - plot.top) * tick) / 4;
    const value = maxValue - (maxValue * tick) / 4;
    svg.append(svgElement('line', { x1: plot.left, x2: plot.right, y1: y, y2: y, class: 'chart-gridline' }));
    const label = svgElement('text', { x: plot.left - 10, y: y + 4, 'text-anchor': 'end', class: 'chart-axis-label' });
    const displayValue = plannerValueFromUsd(value, plannerSettings.currency);
    label.textContent = `${currencySymbol()}${displayValue.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
    svg.append(label);
  }
  const targetY = yFor(targetUsd);
  svg.append(svgElement('line', { x1: plot.left, x2: plot.right, y1: targetY, y2: targetY, class: 'chart-market-line' }));
  const path = points.map((point, index) => `${index ? 'L' : 'M'} ${xFor(point.month)} ${yFor(point.balance)}`).join(' ');
  svg.append(svgElement('path', { d: path, class: 'chart-average-line' }));
  for (const point of points) svg.append(svgElement('circle', { cx: xFor(point.month), cy: yFor(point.balance), r: 2.5, class: 'chart-average-point' }));

  const lastMonth = points[points.length - 1].month;
  const startLabel = svgElement('text', { x: plot.left, y: 250, 'text-anchor': 'start', class: 'chart-axis-label' });
  startLabel.textContent = 'Today';
  const endLabel = svgElement('text', { x: plot.right, y: 250, 'text-anchor': 'end', class: 'chart-axis-label' });
  endLabel.textContent = `${Math.round(lastMonth / 12)} years`;
  svg.append(startLabel, endLabel);
}

function renderPlanner(currentValue) {
  updatePlannerCurrencyControls();
  elements.plannerTargetDate.max = '';
  elements.plannerContribution.value = String(plannerSettings.monthlyContribution || 0);
  elements.plannerTarget.value = plannerSettings.targetValue ? String(plannerSettings.targetValue) : '';
  elements.plannerTargetDate.value = plannerSettings.targetDate || '';
  elements.plannerReturn.value = String(plannerSettings.annualReturn);
  elements.plannerYield.value = String(plannerSettings.dividendYield);

  const annualReturn = plannerSettings.annualReturn;
  const dividendYield = plannerSettings.dividendYield;
  const priceGrowth = annualReturn - dividendYield;
  elements.plannerPriceGrowth.textContent = `${priceGrowth.toFixed(2)}%`;

  const exchangeRate = numberFrom(elements.exchangeRate);
  let initialUsd = currentValue;
  if (!Number.isFinite(initialUsd)) {
    initialUsd = state.buys.filter((buy) => !buy.deleted).reduce((total, buy) => total + buy.shares * buy.price, 0);
  }
  const actualCurrentValue = Number.isFinite(currentValue)
    ? currentValue
    : (
      state.buys.filter((buy) => !buy.deleted).reduce((total, buy) => total + buy.shares * buy.price, 0)
    );
  initialUsd = actualCurrentValue;
  const targetValue = plannerValueInUsd(plannerSettings.targetValue, plannerSettings.currency);
  const monthlyUsd = plannerValueInUsd(plannerSettings.monthlyContribution, plannerSettings.currency);
  const monthlyFactor = Math.pow(1 + annualReturn / 100, 1 / 12);

  if (targetValue > 0) {
    if (plannerSettings.targetDate && isValidDate(plannerSettings.targetDate)) {
      const today = new Date();
      const targetDate = new Date(`${plannerSettings.targetDate}T00:00:00`);
      const months = Math.max(0, (targetDate.getFullYear() - today.getFullYear()) * 12 + targetDate.getMonth() - today.getMonth());
      const requiredUsd = requiredMonthlyContribution(initialUsd, targetValue, monthlyFactor, months);
      const requiredDisplay = plannerValueFromUsd(requiredUsd, plannerSettings.currency);
      elements.plannerRequiredContribution.textContent = `${currencySymbol()}${requiredDisplay.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      elements.plannerRequiredCaption.textContent = months > 0 ? `To reach the target by ${formatDate(plannerSettings.targetDate)}.` : 'Choose a future target date.';
    } else {
      elements.plannerRequiredContribution.textContent = '—';
      elements.plannerRequiredCaption.textContent = 'Enter a target date.';
    }

    const goalDate = estimateGoalDate(initialUsd, monthlyUsd, monthlyFactor, targetValue);
    elements.plannerEstimatedDate.textContent = goalDate ? formatDate(goalDate.toISOString().slice(0, 10)) : 'Beyond 50 years';
    elements.plannerEstimatedCaption.textContent = `At ${currencySymbol()}${plannerSettings.monthlyContribution.toLocaleString('en-US', { maximumFractionDigits: 2 })} per month.`;
  } else {
    elements.plannerRequiredContribution.textContent = '—';
    elements.plannerRequiredCaption.textContent = 'Enter a target value.';
    elements.plannerEstimatedDate.textContent = '—';
    elements.plannerEstimatedCaption.textContent = 'Enter a contribution and target.';
  }

  drawPlannerChart(initialUsd, monthlyUsd, monthlyFactor, targetValue);
}

function exportBackup() {
  const backup = {
    format: 'fieldnotes-spy-tracker',
    version: 1,
    exportedAt: new Date().toISOString(),
    currentPrice: state.currentPrice,
    exchangeRate: state.exchangeRate,
    quoteUpdatedAt: state.quoteUpdatedAt,
    exchangeRateUpdatedAt: state.exchangeRateUpdatedAt,
    buys: state.buys.filter((buy) => !buy.deleted),
    dividends: dividends.filter((dividend) => !dividend.deleted),
  };
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `fieldnotes-spy-backup-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}

function isValidQuote(value) {
  if (value === undefined || value === null || value === '') return true;
  if (typeof value !== 'string' && typeof value !== 'number') return false;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0;
}

function isValidGoal(value) {
  return value === undefined || (Number.isFinite(value) && value > 0);
}

function validateBackup(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data) || data.format !== 'fieldnotes-spy-tracker' || data.version !== 1) {
    throw new Error('This is not a supported Fieldnotes SPY backup.');
  }
  if (!Array.isArray(data.buys) || !data.buys.every(isValidBuy)) throw new Error('The backup contains invalid buy lots.');
  const backupDividends = data.dividends === undefined ? [] : data.dividends;
  if (!Array.isArray(backupDividends) || !backupDividends.every(isValidDividend)) throw new Error('The backup contains invalid dividends.');
  const buyIds = data.buys.map((buy) => buy.id);
  const dividendIds = backupDividends.map((dividend) => dividend.id);
  if (new Set(buyIds).size !== buyIds.length || new Set(dividendIds).size !== dividendIds.length) throw new Error('The backup contains duplicate entry IDs.');
  if (!isValidQuote(data.currentPrice) || !isValidQuote(data.exchangeRate)) throw new Error('The backup contains an invalid market price or exchange rate.');
  for (const timestamp of [data.quoteUpdatedAt, data.exchangeRateUpdatedAt]) {
    if (timestamp !== undefined && timestamp !== null && !Number.isFinite(timestamp)) throw new Error('The backup contains an invalid quote timestamp.');
  }
  return {
    buys: data.buys,
    dividends: backupDividends,
    currentPrice: data.currentPrice ?? '',
    exchangeRate: data.exchangeRate ?? '',
    quoteUpdatedAt: Number.isFinite(data.quoteUpdatedAt) ? data.quoteUpdatedAt : null,
    exchangeRateUpdatedAt: Number.isFinite(data.exchangeRateUpdatedAt) ? data.exchangeRateUpdatedAt : null,
  };
}

function mergeById(existing, incoming) {
  const merged = [...existing];
  const ids = new Set(existing.map((item) => item.id));
  for (const item of incoming) {
    if (!ids.has(item.id)) {
      merged.push(item);
      ids.add(item.id);
    }
  }
  return merged;
}

function saveImportedBackup(nextState, nextDividends) {
  stateWritable = true;
  dividendsWritable = true;
  const nextData = {
    ...nextState,
    buys: nextState.buys.map((buy) => ({ ...buy, updatedAt: Number.isFinite(buy.updatedAt) ? buy.updatedAt : nextUpdatedAt() })),
    dividends: nextDividends.map((dividend) => ({ ...dividend, updatedAt: Number.isFinite(dividend.updatedAt) ? dividend.updatedAt : nextUpdatedAt() })),
    updatedAt: nextUpdatedAt(nextState.updatedAt),
  };
  if (persistLocalTrackerData(nextData, { sync: true })) return true;
  window.alert('The backup could not be saved. Existing data was preserved where possible.');
  return false;
}

async function importBackup(file) {
  try {
    const data = JSON.parse(await file.text());
    const backup = validateBackup(data);
    const replace = window.confirm('Replace all saved buys, dividends, and market values with this backup? Select Cancel to merge.');
    const merge = replace || window.confirm('Merge this backup with the saved buys and dividends? Existing market values will be kept.');
    if (!merge) return;
    const now = nextUpdatedAt(state.updatedAt);
    const importedBuys = backup.buys.map((buy) => ({ ...buy, updatedAt: now }));
    const importedDividends = backup.dividends.map((dividend) => ({
      ...dividend,
      updatedAt: now,
    }));
    const replacementBuys = replace
      ? [
        ...importedBuys,
        ...state.buys.filter((buy) => buy.deleted && !importedBuys.some((incoming) => incoming.id === buy.id)),
        ...state.buys.filter((buy) => !buy.deleted && !backup.buys.some((incoming) => incoming.id === buy.id))
          .map((buy) => ({ ...buy, deleted: true, updatedAt: now })),
      ]
      : mergeById(state.buys, importedBuys);
    const replacementDividends = replace
      ? [
        ...importedDividends,
        ...dividends.filter((dividend) => dividend.deleted && !importedDividends.some((incoming) => incoming.id === dividend.id)),
        ...dividends.filter((dividend) => !dividend.deleted && !backup.dividends.some((incoming) => incoming.id === dividend.id))
          .map((dividend) => ({ ...dividend, deleted: true, updatedAt: now })),
      ]
      : mergeById(dividends, importedDividends);
    const nextState = replace
      ? {
        buys: replacementBuys,
        currentPrice: backup.currentPrice,
        exchangeRate: backup.exchangeRate,
        ...(state.goalAmount === undefined ? {} : { goalAmount: state.goalAmount }),
        quoteUpdatedAt: backup.quoteUpdatedAt,
        exchangeRateUpdatedAt: backup.exchangeRateUpdatedAt,
      }
      : {
        ...state,
        buys: replacementBuys,
        currentPrice: state.currentPrice || backup.currentPrice,
        exchangeRate: state.exchangeRate || backup.exchangeRate,
      };
    const nextDividends = replacementDividends;
    if (saveImportedBackup(nextState, nextDividends)) window.alert('Backup imported successfully.');
  } catch (error) {
    window.alert(`Could not import backup: ${error.message}`);
  } finally {
    elements.backupFile.value = '';
  }
}

  function todayInputValue() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  let editingBuyId = null;
  let editingDividendId = null;

  function openBuyEditDialog(buy) {
    editingBuyId = buy.id;
    elements.buyEditShares.value = String(buy.shares);
    elements.buyEditPrice.value = String(buy.price);
    elements.buyEditDate.value = buy.date;
    elements.buyEditRate.value = Number.isFinite(buy.purchaseExchangeRate) ? String(buy.purchaseExchangeRate) : '';
    elements.buyEditFee.value = Number.isFinite(buy.fee) ? String(buy.fee) : '';
    elements.buyEditFeeCurrency.value = buy.feeCurrency === 'ILS' ? 'ILS' : 'USD';
    elements.buyEditDate.max = todayInputValue();
    elements.buyEditDialog.showModal();
    elements.buyEditShares.focus();
  }

  function openDividendEditDialog(dividend) {
    editingDividendId = dividend.id;
    elements.dividendEditDate.value = dividend.date;
    elements.dividendEditAmount.value = String(dividend.amount);
    elements.dividendEditWithholding.value = Number.isFinite(dividend.withholding) ? String(dividend.withholding) : '';
    elements.dividendEditReinvested.checked = dividend.reinvested === true;
    elements.dividendEditShares.value = dividend.reinvested === true && Number.isFinite(dividend.shares) ? String(dividend.shares) : '';
    elements.dividendEditShares.required = dividend.reinvested === true;
    elements.dividendEditSharesLabel.hidden = !dividend.reinvested;
    elements.dividendEditDate.max = todayInputValue();
    elements.dividendEditDialog.showModal();
    elements.dividendEditDate.focus();
  }

  elements.buyEditCancel.addEventListener('click', () => {
    elements.buyEditDialog.close();
    editingBuyId = null;
  });

  elements.dividendEditCancel.addEventListener('click', () => {
    elements.dividendEditDialog.close();
    editingDividendId = null;
  });

  elements.dividendEditReinvested.addEventListener('change', () => {
    const reinvested = elements.dividendEditReinvested.checked;
    elements.dividendEditShares.required = reinvested;
    elements.dividendEditSharesLabel.hidden = !reinvested;
    if (!reinvested) elements.dividendEditShares.value = '';
  });

  elements.buyEditForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!editingBuyId) return;
    const shares = numberFrom(elements.buyEditShares);
    const price = numberFrom(elements.buyEditPrice);
    const date = elements.buyEditDate.value;
    const purchaseExchangeRate = Number.parseFloat(elements.buyEditRate.value);
    const fee = Number.parseFloat(elements.buyEditFee.value);
    const feeCurrency = elements.buyEditFeeCurrency.value === 'ILS' ? 'ILS' : 'USD';
    if (!shares || !price || !isValidDate(date) || date > todayInputValue()) return;
    if (elements.buyEditRate.value && (!Number.isFinite(purchaseExchangeRate) || purchaseExchangeRate <= 0)) return;
    state.buys = state.buys.map((buy) => {
      if (buy.id !== editingBuyId) return buy;
      const { purchaseExchangeRate: existingRate, ...rest } = buy;
        const { fee: existingFee, feeCurrency: existingFeeCurrency, ...feeRest } = rest;
      return {
        ...feeRest,
        shares,
        price,
        date,
        ...(purchaseExchangeRate > 0 ? { purchaseExchangeRate } : {}),
        ...(Number.isFinite(fee) && fee >= 0 ? { fee, feeCurrency } : {}),
        updatedAt: nextUpdatedAt(buy.updatedAt),
      };
    });
    if (!saveState()) return;
    elements.buyEditDialog.close();
    editingBuyId = null;
    render();
  });

  elements.dividendEditForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!editingDividendId) return;
    const amount = numberFrom(elements.dividendEditAmount);
    const date = elements.dividendEditDate.value;
    const reinvested = elements.dividendEditReinvested.checked;
    const shares = numberFrom(elements.dividendEditShares);
    const withholding = Number.parseFloat(elements.dividendEditWithholding.value);
    if (!amount || !isValidDate(date) || date > todayInputValue()) return;
    if (reinvested && (!Number.isFinite(shares) || shares <= 0)) return;
    dividends = dividends.map((dividend) => {
      if (dividend.id !== editingDividendId) return dividend;
      const { withholding: existingWithholding, shares: existingShares, ...rest } = dividend;
      return {
        ...rest,
        amount,
        date,
        reinvested,
        ...(Number.isFinite(withholding) && withholding >= 0 ? { withholding } : {}),
        ...(reinvested ? { shares } : {}),
        updatedAt: nextUpdatedAt(dividend.updatedAt),
      };
    });
    dividends = dividends.map((dividend) => {
      if (dividend.reinvested === true) return dividend;
      const { shares: removedShares, ...cashDividend } = dividend;
      return cashDividend;
    });
    if (!saveDividends()) return;
    elements.dividendEditDialog.close();
    editingDividendId = null;
    render();
  });

elements.form.addEventListener('submit', (event) => {
  event.preventDefault();
  const shares = numberFrom(elements.shares);
  const price = numberFrom(elements.buyPrice);
  if (!shares || !price) return;
  const buyDate = elements.buyDate.value || new Date().toISOString().slice(0, 10);
  if (!isValidDate(buyDate) || buyDate > todayInputValue()) return;
  const purchaseExchangeRate = numberFrom(elements.buyExchangeRate) || numberFrom(elements.exchangeRate);
  const fee = Number.parseFloat(elements.buyFee.value);
  const feeCurrency = elements.buyFeeCurrency.value === 'ILS' ? 'ILS' : 'USD';
  const buy = {
    id: createId(),
    shares,
    price,
    date: buyDate,
    updatedAt: nextUpdatedAt(state.updatedAt),
  };
  if (purchaseExchangeRate) buy.purchaseExchangeRate = purchaseExchangeRate;
  if (Number.isFinite(fee) && fee >= 0) {
    buy.fee = fee;
    buy.feeCurrency = feeCurrency;
  }
  state.buys.push(buy);
  saveState();
  elements.form.reset();
  render();
  elements.shares.focus();
});

function updateDividendSharesVisibility() {
  const reinvested = elements.dividendReinvested.checked;
  elements.dividendSharesField.hidden = !reinvested;
  elements.dividendShares.required = reinvested;
  if (!reinvested) elements.dividendShares.value = '';
}

elements.dividendReinvested.addEventListener('change', updateDividendSharesVisibility);
updateDividendSharesVisibility();
elements.buyDate.max = todayInputValue();
elements.dividendDate.max = todayInputValue();
elements.buyFeeCurrency.addEventListener('change', () => {
  elements.buyFeeCurrencySymbol.textContent = elements.buyFeeCurrency.value === 'ILS' ? '₪' : '$';
});

elements.dividendForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const amount = numberFrom(elements.dividendAmount);
  const reinvested = elements.dividendReinvested.checked;
  const shares = numberFrom(elements.dividendShares);
  const withholding = Number.parseFloat(elements.dividendWithholding.value);
  if (!amount || !isValidDate(elements.dividendDate.value) || (reinvested && (!Number.isFinite(shares) || shares <= 0))) return;
  if (elements.dividendDate.value > todayInputValue()) return;
  dividends.push({
    id: createId(),
    date: elements.dividendDate.value,
    amount,
    reinvested,
    ...(Number.isFinite(withholding) && withholding >= 0 ? { withholding } : {}),
    ...(reinvested ? { shares } : {}),
    updatedAt: nextUpdatedAt(state.updatedAt),
  });
  saveDividends();
  elements.dividendForm.reset();
  updateDividendSharesVisibility();
  render();
});

for (const input of [elements.currentPrice, elements.exchangeRate]) {
  input.addEventListener('input', () => {
    state.currentPrice = elements.currentPrice.value;
    state.exchangeRate = elements.exchangeRate.value;
    if (input === elements.currentPrice) {
      state.quoteUpdatedAt = null;
      showQuoteStatus(elements.spyQuoteStatus, 'Manual SPY price');
    } else {
      state.exchangeRateUpdatedAt = null;
      showQuoteStatus(elements.fxQuoteStatus, 'Manual USD / ILS rate');
    }
    saveState();
    render();
  });
}

elements.refreshQuote.addEventListener('click', refreshQuote);

elements.clearAll.addEventListener('click', () => {
  if (!window.confirm('Remove all SPY buys? Logged dividends will remain saved. This cannot be undone.')) return;
  dismissUndoToasts('buy');
  state.buys = state.buys.map((buy) => buy.deleted
    ? buy
    : { ...buy, deleted: true, updatedAt: nextUpdatedAt(buy.updatedAt) });
  showAllBuys = false;
  saveState();
  render();
});

elements.toggleBuyList.addEventListener('click', () => {
  showAllBuys = !showAllBuys;
  render();
});

elements.dividendYearPrevious.addEventListener('click', () => {
  const years = dividendYears(dividends.filter((dividend) => !dividend.deleted));
  const index = years.indexOf(selectedDividendYear);
  if (index > 0) {
    selectedDividendYear = years[index - 1];
    render();
  }
});

elements.dividendYearNext.addEventListener('click', () => {
  const years = dividendYears(dividends.filter((dividend) => !dividend.deleted));
  const index = years.indexOf(selectedDividendYear);
  if (index >= 0 && index < years.length - 1) {
    selectedDividendYear = years[index + 1];
    render();
  }
});

function openGoalForm() {
  elements.goalAmount.value = state.goalAmount || '';
  elements.goalForm.hidden = false;
  elements.goalAmount.focus();
}

function closeGoalForm() {
  elements.goalForm.hidden = true;
  elements.goalAmount.value = state.goalAmount || '';
}

elements.goalSetButton.addEventListener('click', openGoalForm);
elements.goalEditButton.addEventListener('click', openGoalForm);
elements.goalCancelButton.addEventListener('click', closeGoalForm);
elements.goalForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const goal = Number.parseFloat(elements.goalAmount.value);
  if (!Number.isFinite(goal) || goal <= 0) return;
  state.goalAmount = goal;
  if (saveState()) {
    closeGoalForm();
    render();
  }
});

elements.plannerTargetDate.min = todayInputValue();
for (const input of [
  elements.plannerContribution,
  elements.plannerTarget,
  elements.plannerTargetDate,
  elements.plannerReturn,
  elements.plannerYield,
]) {
  input.addEventListener('input', savePlannerInputState);
  input.addEventListener('change', savePlannerInputState);
}

for (const button of document.querySelectorAll('.currency-button')) {
  button.addEventListener('click', () => {
    const nextCurrency = button.dataset.currency;
    if (nextCurrency === plannerSettings.currency) return;
    const exchangeRate = numberFrom(elements.exchangeRate);
    if (exchangeRate) {
      if (plannerSettings.currency === 'USD' && nextCurrency === 'ILS') {
        plannerSettings.monthlyContribution *= exchangeRate;
        plannerSettings.targetValue *= exchangeRate;
      } else if (plannerSettings.currency === 'ILS' && nextCurrency === 'USD') {
        plannerSettings.monthlyContribution /= exchangeRate;
        plannerSettings.targetValue /= exchangeRate;
      }
    }
    plannerSettings.currency = nextCurrency;
    savePlannerSettings();
    render();
  });
}

elements.exportBackup.addEventListener('click', exportBackup);
elements.importBackup.addEventListener('click', () => elements.backupFile.click());
elements.backupFile.addEventListener('change', () => {
  const [file] = elements.backupFile.files;
  if (file) importBackup(file);
});
elements.syncStatus.addEventListener('click', resumePendingSyncChoice);
elements.syncStatus.addEventListener('keydown', (event) => {
  if (elements.syncStatus.dataset.state !== 'choose' || (event.key !== 'Enter' && event.key !== ' ')) return;
  event.preventDefault();
  resumePendingSyncChoice();
});
elements.signInButton.addEventListener('click', toggleGoogleSignIn);

elements.currentPrice.value = state.currentPrice;
elements.exchangeRate.value = state.exchangeRate;
updateSaveStatus();
if (!dividendsWritable) elements.dividendForm.querySelector('button[type="submit"]').disabled = true;
if (state.quoteUpdatedAt) showQuoteStatus(elements.spyQuoteStatus, `Saved SPY · ${quoteTime(state.quoteUpdatedAt)}`);
if (state.exchangeRateUpdatedAt) showQuoteStatus(elements.fxQuoteStatus, `Saved USD / ILS · ${fxQuoteTime(state.exchangeRateUpdatedAt)}`);
if (!hasLocalQuoteApi) {
  showQuoteStatus(elements.spyQuoteStatus, 'Fetching SPY quote…');
  showQuoteStatus(elements.fxQuoteStatus, 'Fetching USD / ILS rate…');
}
render();
refreshQuote();
initializeCloudSync();
window.setInterval(refreshQuote, 5 * 60 * 1000);

let installPrompt = null;

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  installPrompt = event;
  elements.installAppButton.hidden = false;
});

elements.installAppButton.addEventListener('click', async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  elements.installAppButton.hidden = true;
});

window.addEventListener('appinstalled', () => {
  installPrompt = null;
  elements.installAppButton.hidden = true;
});

window.addEventListener('offline', () => {
  elements.saveStatus.lastChild.textContent = ' Offline · saved on this device';
});

window.addEventListener('online', () => {
  if (stateWritable && dividendsWritable) elements.saveStatus.lastChild.textContent = ' Saved on this device';
});

function showServiceWorkerUpdate(registration) {
  const toast = document.createElement('div');
  toast.className = 'undo-toast';
  toast.textContent = 'A new app version is ready.';
  const reload = document.createElement('button');
  reload.type = 'button';
  reload.textContent = 'Reload now';
  reload.addEventListener('click', () => {
    if (registration.waiting) registration.waiting.postMessage({ type: 'SKIP_WAITING' });
  });
  toast.append(reload);
  elements.toastRegion.append(toast);
}

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./service-worker.js')
    .then((registration) => {
      if (registration.waiting) showServiceWorkerUpdate(registration);
      registration.addEventListener('updatefound', () => {
        const worker = registration.installing;
        if (!worker) return;
        worker.addEventListener('statechange', () => {
          if (worker.state === 'installed' && navigator.serviceWorker.controller) {
            showServiceWorkerUpdate(registration);
          }
        });
      });
    })
    .catch((error) => console.error('[Fieldnotes PWA] Service worker registration failed', error));

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    window.location.reload();
  });
}

function initializeScrollFocus() {
  const targets = Array.from(document.querySelectorAll(
    '.intro, .metric-card, .portfolio-strip, .chart-card, .insight-card, .planner-card, '
    + '.holdings-section > .buy-form, .holdings-section > .table-wrap, '
    + '.dividends-section > .buy-form, .dividends-section > .table-wrap',
  ));
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let scheduledFrame = 0;

  function updateScrollFocus() {
    scheduledFrame = 0;
    if (motionPreference.matches) {
      for (const target of targets) {
        if (target.style.scale) target.style.removeProperty('scale');
      }
      return;
    }
    if (document.querySelector('dialog[open]')) return;

    const viewportCenter = window.innerHeight / 2;
    const focusRange = Math.max(window.innerHeight * 0.72, 1);
    const viewportWidth = document.documentElement.clientWidth;
    const scales = targets.map((target) => {
      const bounds = target.getBoundingClientRect();
      const center = bounds.top + bounds.height / 2;
      const proximity = Math.max(0, 1 - Math.abs(center - viewportCenter) / focusRange);
      if (proximity === 0) return null;

      const easedProximity = proximity * proximity * (3 - 2 * proximity);
      const depthScale = 1 + easedProximity * 0.016 - Math.sin(Math.PI * proximity) * 0.012;
      const currentScale = Number.parseFloat(target.style.scale) || 1;
      const unscaledWidth = bounds.width / currentScale;
      const horizontalCenter = bounds.left + bounds.width / 2;
      const availableScale = (2 * Math.min(horizontalCenter, viewportWidth - horizontalCenter)) / unscaledWidth;
      return depthScale > 1 ? Math.min(depthScale, availableScale) : depthScale;
    });

    targets.forEach((target, index) => {
      const scale = scales[index];
      if (scale === null) {
        if (target.style.scale) target.style.removeProperty('scale');
        return;
      }

      const value = scale.toFixed(4);
      if (target.style.scale !== value) target.style.setProperty('scale', value);
    });
  }

  function scheduleScrollFocusUpdate() {
    if (scheduledFrame) return;
    scheduledFrame = window.requestAnimationFrame(updateScrollFocus);
  }

  window.addEventListener('scroll', scheduleScrollFocusUpdate, { passive: true });
  window.addEventListener('resize', scheduleScrollFocusUpdate, { passive: true });
  window.addEventListener('pageshow', scheduleScrollFocusUpdate);
  if (typeof motionPreference.addEventListener === 'function') {
    motionPreference.addEventListener('change', scheduleScrollFocusUpdate);
  } else {
    motionPreference.addListener(scheduleScrollFocusUpdate);
  }

  const dialogObserver = new MutationObserver(scheduleScrollFocusUpdate);
  for (const dialog of document.querySelectorAll('dialog')) {
    dialogObserver.observe(dialog, { attributes: true, attributeFilter: ['open'] });
  }

  scheduleScrollFocusUpdate();
}

initializeScrollFocus();