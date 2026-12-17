/* ===========================================================
   Optional automatic backup scheduler and destination router.

   Concatenated BEFORE src/app.js into the single inline script by
   scripts/build.js. No network calls, OAuth or cloud API keys:
   - Tauri desktop: writes silently to a user-picked folder persisted in
     Rust's app_config_dir() (e.g. a Dropbox or Google Drive sync folder).
     Never stores or passes a directory path to Rust write_backup.
   - Android WebView: writes silently to public Documents/Backups via
     AndroidHost.writeAutoBackup (or app external Documents/Backups on API 24-28).
   - Plain browser: triggers a timestamped JSON download.
   =========================================================== */
const AUTO_BACKUP = (() => {
  'use strict';

  const STORAGE_KEY = 'fdmanager.autoBackup.v1';
  const PREFIX = 'fd-manager-auto-backup-';
  const SUFFIX = '.json';
  const MAX_FILENAME_LEN = 120;
  const MAX_BYTES = 32 * 1024 * 1024;
  const DEFAULT_KEEP = 40;
  const MIN_KEEP = 1;
  const MAX_KEEP = 200;
  const INTERVALS = Object.freeze([30, 60, 360, 1440]);
  const TICK_MS = 60 * 1000;
  const BOOT_DELAY_MS = 10 * 1000;
  const VALID_DESTS = new Set(['folder', 'android', 'download']);
  const SAFE_NAME_RE = /^fd-manager-auto-backup-[A-Za-z0-9._-]+\.json$/;

  function pad(n, width = 2) {
    return String(Math.floor(Math.abs(n))).padStart(width, '0');
  }

  function formatFilename(date, lastFilename) {
    const d = date instanceof Date ? date : new Date(date);
    const base = PREFIX
      + pad(d.getUTCFullYear(), 4)
      + pad(d.getUTCMonth() + 1)
      + pad(d.getUTCDate())
      + '-'
      + pad(d.getUTCHours())
      + pad(d.getUTCMinutes())
      + pad(d.getUTCSeconds());
    const primary = base + SUFFIX;
    if (lastFilename && primary === lastFilename) {
      return base + '-' + pad(d.getUTCMilliseconds(), 3) + SUFFIX;
    }
    return primary;
  }

  function isValidFilename(name) {
    return typeof name === 'string'
      && name.length >= PREFIX.length + 1 + SUFFIX.length
      && name.length <= MAX_FILENAME_LEN
      && !name.includes('..')
      && SAFE_NAME_RE.test(name);
  }

  function byteLength(str) {
    if (typeof TextEncoder !== 'undefined') {
      return new TextEncoder().encode(str).byteLength;
    }
    let bytes = 0;
    for (let i = 0; i < str.length; i++) {
      const code = str.charCodeAt(i);
      if (code < 0x80) bytes += 1;
      else if (code < 0x800) bytes += 2;
      else if (code >= 0xd800 && code <= 0xdbff) { bytes += 4; i++; }
      else bytes += 3;
    }
    return bytes;
  }

  function fnv64Hex(str) {
    let h1 = 0x811c9dc5;
    let h2 = 0x050c5d1f;
    for (let i = 0; i < str.length; i++) {
      const c = str.charCodeAt(i);
      h1 ^= c & 0xff;
      h1 = Math.imul(h1, 0x01000193);
      h2 ^= (c >>> 8) & 0xff;
      h2 = Math.imul(h2, 0x01000193);
      h2 ^= h1 >>> 16;
    }
    return (h1 >>> 0).toString(16).padStart(8, '0') + (h2 >>> 0).toString(16).padStart(8, '0');
  }

  async function fingerprint(str) {
    const c = (typeof crypto !== 'undefined' && crypto && crypto.subtle) ? crypto : null;
    if (c && typeof TextEncoder !== 'undefined') {
      try {
        const digest = await c.subtle.digest('SHA-256', new TextEncoder().encode(str));
        const hex = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
        return 'sha256:' + hex;
      } catch (_err) {
        // Fall through to synchronous non-cryptographic digest when subtle fails.
      }
    }
    return 'fnv64:' + fnv64Hex(str);
  }

  function stripHeavyBlobs(data) {
    const copy = Object.assign({}, data);
    const omittedAttachmentCount = Array.isArray(data.attachments) ? data.attachments.length : 0;
    copy.attachments = [];
    if (copy.brand && typeof copy.brand === 'object' && copy.brand.logo) {
      copy.brand = Object.assign({}, copy.brand, { logo: '' });
    }
    return { data: copy, omittedAttachmentCount };
  }

  function isEmptySnapshot(data) {
    if (!data || typeof data !== 'object') return true;
    for (const key of [
      'deposits', 'calcScenarios', 'receipts', 'loans',
      'rateQuotes', 'tdsCerts', 'trash', 'interestRuns', 'attachments'
    ]) {
      if (Array.isArray(data[key]) && data[key].length > 0) return false;
    }
    if (data.aiBench && typeof data.aiBench === 'object') return false;
    if (data.brand && typeof data.brand === 'object') {
      for (const k of Object.keys(data.brand)) {
        if (data.brand[k]) return false;
      }
    }
    return true;
  }

  function clampKeep(v) {
    const n = Number(v);
    if (!Number.isFinite(n)) return DEFAULT_KEEP;
    return Math.max(MIN_KEEP, Math.min(MAX_KEEP, Math.floor(n)));
  }

  function normalizeInterval(v) {
    const n = Number(v);
    return INTERVALS.includes(n) ? n : 60;
  }

  function parseTs(v) {
    if (!v || typeof v !== 'string') return 0;
    const ms = Date.parse(v);
    return Number.isFinite(ms) ? ms : 0;
  }

  function safeStorageGet(getStorage, key) {
    try {
      const s = getStorage();
      return s ? s.getItem(key) : null;
    } catch (_err) {
      return null;
    }
  }

  function safeStorageSet(getStorage, key, value) {
    try {
      const s = getStorage();
      if (!s) return false;
      s.setItem(key, value);
      return true;
    } catch (_err) {
      return false;
    }
  }

  function createController(deps) {
    const getStorage = typeof deps.getStorage === 'function' ? deps.getStorage : () => null;
    const nowFn = typeof deps.now === 'function' ? deps.now : () => Date.now();
    const maxBytes = Number.isFinite(deps.maxBytes) && deps.maxBytes > 0 ? deps.maxBytes : MAX_BYTES;
    const setTimer = typeof deps.setTimeout === 'function' ? deps.setTimeout : (fn, ms) => setTimeout(fn, ms);
    const clearTimer = typeof deps.clearTimeout === 'function' ? deps.clearTimeout : id => clearTimeout(id);
    const setTick = typeof deps.setInterval === 'function' ? deps.setInterval : (fn, ms) => setInterval(fn, ms);
    const clearTick = typeof deps.clearInterval === 'function' ? deps.clearInterval : id => clearInterval(id);
    const doc = deps.document !== undefined ? deps.document : (typeof document !== 'undefined' ? document : null);
    const onChange = typeof deps.onChange === 'function' ? deps.onChange : () => {};
    const onSuccess = typeof deps.onSuccess === 'function' ? deps.onSuccess : () => {};
    const getExportedBs = typeof deps.getExportedBs === 'function' ? deps.getExportedBs : () => '';
    const isReady = typeof deps.isReady === 'function' ? deps.isReady : () => true;
    const getTauri = typeof deps.getTauri === 'function' ? deps.getTauri : () => null;
    const getAndroid = typeof deps.getAndroid === 'function' ? deps.getAndroid : () => null;
    const download = typeof deps.download === 'function' ? deps.download : () => { throw new Error('Download unavailable'); };

    let currentDir = null;
    let dirLoaded = false;
    let inFlight = null;
    let bootTimerId = null;
    let intervalId = null;
    let visBound = false;

    function detectPlatform() {
      const android = getAndroid();
      if (android && typeof android.writeAutoBackup === 'function') return 'android';
      const tauri = getTauri();
      if (tauri && typeof tauri.writeBackup === 'function') return 'tauri';
      return 'browser';
    }

    function defaultDestination(platform = detectPlatform()) {
      if (platform === 'tauri') return 'folder';
      if (platform === 'android') return 'android';
      return 'download';
    }

    function allowedDestinations(platform = detectPlatform()) {
      if (platform === 'tauri') return ['folder', 'download'];
      if (platform === 'android') return ['android', 'download'];
      return ['download'];
    }

    function normalizeDestination(dest, platform = detectPlatform()) {
      const allowed = allowedDestinations(platform);
      if (VALID_DESTS.has(dest) && allowed.includes(dest)) return dest;
      return defaultDestination(platform);
    }

    function defaultConfig() {
      return {
        enabled: false,
        intervalMin: 60,
        destination: defaultDestination(),
        keep: DEFAULT_KEEP,
        enabledAt: null,
        lastBackupAt: null,
        lastCheckedAt: null,
        lastAttemptAt: null,
        lastHash: null,
        lastTargetKey: null,
        lastFilename: null,
        lastLocation: null,
        lastStatus: 'idle',
        lastError: '',
        lastOmittedBlobs: false,
        lastOmittedCount: 0,
        lastPruned: 0,
        lastBytes: 0
      };
    }

    function loadConfig() {
      const platform = detectPlatform();
      const base = defaultConfig();
      const raw = safeStorageGet(getStorage, STORAGE_KEY);
      if (!raw) return base;
      try {
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') return base;
        base.enabled = Boolean(parsed.enabled);
        base.intervalMin = normalizeInterval(parsed.intervalMin);
        base.destination = normalizeDestination(parsed.destination, platform);
        base.keep = clampKeep(parsed.keep);
        for (const k of ['enabledAt', 'lastBackupAt', 'lastCheckedAt', 'lastAttemptAt', 'lastHash', 'lastTargetKey', 'lastFilename', 'lastLocation']) {
          base[k] = typeof parsed[k] === 'string' && parsed[k] ? parsed[k] : null;
        }
        base.lastStatus = typeof parsed.lastStatus === 'string' ? parsed.lastStatus : 'idle';
        base.lastError = typeof parsed.lastError === 'string' ? parsed.lastError : '';
        base.lastOmittedBlobs = Boolean(parsed.lastOmittedBlobs);
        base.lastOmittedCount = Number.isFinite(Number(parsed.lastOmittedCount)) ? Math.max(0, Math.floor(Number(parsed.lastOmittedCount))) : 0;
        base.lastPruned = Number.isFinite(Number(parsed.lastPruned)) ? Math.max(0, Math.floor(Number(parsed.lastPruned))) : 0;
        base.lastBytes = Number.isFinite(Number(parsed.lastBytes)) ? Math.max(0, Math.floor(Number(parsed.lastBytes))) : 0;
      } catch (_err) {
        return base;
      }
      return base;
    }

    function saveConfig(cfg) {
      // Never persist the desktop folder path in localStorage; Rust owns it in app_config_dir().
      const copy = {
        enabled: Boolean(cfg.enabled),
        intervalMin: normalizeInterval(cfg.intervalMin),
        destination: normalizeDestination(cfg.destination),
        keep: clampKeep(cfg.keep),
        enabledAt: cfg.enabledAt || null,
        lastBackupAt: cfg.lastBackupAt || null,
        lastCheckedAt: cfg.lastCheckedAt || null,
        lastAttemptAt: cfg.lastAttemptAt || null,
        lastHash: cfg.lastHash || null,
        lastTargetKey: cfg.lastTargetKey || null,
        lastFilename: cfg.lastFilename || null,
        lastLocation: cfg.lastLocation || null,
        lastStatus: cfg.lastStatus || 'idle',
        lastError: cfg.lastError || '',
        lastOmittedBlobs: Boolean(cfg.lastOmittedBlobs),
        lastOmittedCount: cfg.lastOmittedCount || 0,
        lastPruned: cfg.lastPruned || 0,
        lastBytes: cfg.lastBytes || 0
      };
      safeStorageSet(getStorage, STORAGE_KEY, JSON.stringify(copy));
      return copy;
    }

    function getAndroidLocation() {
      const android = getAndroid();
      if (!android) return 'Documents/Backups';
      if (typeof android.autoBackupLocation === 'function') {
        try {
          const loc = android.autoBackupLocation();
          if (typeof loc === 'string' && loc.trim()) return loc.trim();
        } catch (_err) { /* ignore */ }
      }
      return 'Documents/Backups';
    }

    function getState() {
      const platform = detectPlatform();
      return {
        platform,
        allowedDestinations: allowedDestinations(platform),
        config: loadConfig(),
        dir: currentDir,
        dirLoaded,
        androidLocation: platform === 'android' ? getAndroidLocation() : 'Documents/Backups',
        running: Boolean(inFlight)
      };
    }

    function emit() {
      try { onChange(getState()); } catch (_err) { /* ignore UI observer errors */ }
    }

    async function refreshDir() {
      const tauri = getTauri();
      if (!tauri || typeof tauri.backupDir !== 'function') {
        currentDir = null;
        dirLoaded = true;
        return null;
      }
      try {
        const d = await tauri.backupDir();
        currentDir = typeof d === 'string' && d.trim() ? d.trim() : null;
      } catch (_err) {
        currentDir = null;
      }
      dirLoaded = true;
      emit();
      return currentDir;
    }

    async function pickDir() {
      const tauri = getTauri();
      if (!tauri || typeof tauri.pickBackupDir !== 'function') {
        throw new Error('Folder picker is only available in the desktop app');
      }
      const picked = await tauri.pickBackupDir();
      if (typeof picked === 'string' && picked.trim()) {
        currentDir = picked.trim();
        dirLoaded = true;
        const cfg = loadConfig();
        if (cfg.lastStatus === 'needs_folder' || cfg.lastStatus === 'error') {
          cfg.lastStatus = 'idle';
          cfg.lastError = '';
          saveConfig(cfg);
        }
        emit();
        return currentDir;
      }
      return null;
    }

    async function clearDir() {
      const tauri = getTauri();
      if (!tauri || typeof tauri.clearBackupDir !== 'function') return;
      await tauri.clearBackupDir();
      currentDir = null;
      dirLoaded = true;
      const cfg = loadConfig();
      if (cfg.lastTargetKey && cfg.lastTargetKey.startsWith('folder:')) {
        cfg.lastTargetKey = null;
      }
      if (cfg.enabled && cfg.destination === 'folder') {
        cfg.lastStatus = 'needs_folder';
        cfg.lastError = '';
      }
      saveConfig(cfg);
      emit();
    }

    function isDue(nowMs = nowFn()) {
      const cfg = loadConfig();
      if (!cfg.enabled) return false;
      const intervalMs = cfg.intervalMin * 60 * 1000;
      const refMs = Math.max(
        parseTs(cfg.lastBackupAt),
        parseTs(cfg.lastCheckedAt),
        parseTs(cfg.lastAttemptAt),
        parseTs(cfg.enabledAt)
      );
      if (!refMs) return true;
      return (nowMs - refMs) >= intervalMs;
    }

    const handleVisibility = () => {
      if (doc && doc.visibilityState === 'visible') {
        checkDue();
      }
    };

    function stop() {
      if (bootTimerId !== null) { clearTimer(bootTimerId); bootTimerId = null; }
      if (intervalId !== null) { clearTick(intervalId); intervalId = null; }
      if (visBound && doc && typeof doc.removeEventListener === 'function') {
        doc.removeEventListener('visibilitychange', handleVisibility);
        visBound = false;
      }
    }

    function start() {
      stop();
      const cfg = loadConfig();
      if (!cfg.enabled) return;
      bootTimerId = setTimer(() => {
        bootTimerId = null;
        checkDue();
      }, BOOT_DELAY_MS);
      intervalId = setTick(() => {
        checkDue();
      }, TICK_MS);
      if (doc && typeof doc.addEventListener === 'function') {
        doc.addEventListener('visibilitychange', handleVisibility);
        visBound = true;
      }
    }

    function setEnabled(enabled) {
      const cfg = loadConfig();
      cfg.enabled = Boolean(enabled);
      if (cfg.enabled) {
        cfg.enabledAt = new Date(nowFn()).toISOString();
        if (cfg.destination === 'folder' && dirLoaded && !currentDir) {
          cfg.lastStatus = 'needs_folder';
          cfg.lastError = '';
        }
        saveConfig(cfg);
        start();
      } else {
        cfg.enabledAt = null;
        saveConfig(cfg);
        stop();
      }
      emit();
    }

    function setIntervalMin(min) {
      const cfg = loadConfig();
      cfg.intervalMin = normalizeInterval(min);
      saveConfig(cfg);
      emit();
    }

    function setDestination(dest) {
      const cfg = loadConfig();
      cfg.destination = normalizeDestination(dest);
      if (cfg.destination === 'folder' && dirLoaded && !currentDir && cfg.enabled) {
        cfg.lastStatus = 'needs_folder';
      } else if (cfg.lastStatus === 'needs_folder' && cfg.destination !== 'folder') {
        cfg.lastStatus = 'idle';
      }
      cfg.lastError = '';
      saveConfig(cfg);
      emit();
      if (cfg.destination === 'folder' && !dirLoaded) {
        refreshDir();
      }
    }

    async function executeRun(manual) {
      const platform = detectPlatform();
      const cfg = loadConfig();
      const dest = normalizeDestination(cfg.destination, platform);
      const nowDate = new Date(nowFn());
      const nowIso = nowDate.toISOString();

      if (dest === 'folder') {
        const tauri = getTauri();
        if (!tauri || typeof tauri.writeBackup !== 'function') {
          cfg.lastAttemptAt = nowIso;
          cfg.lastStatus = 'error';
          cfg.lastError = 'Sync folder is only available in the desktop app';
          saveConfig(cfg);
          emit();
          return { ok: false, reason: 'unsupported', error: cfg.lastError };
        }
        if (!dirLoaded || !currentDir) {
          await refreshDir();
        }
        if (!currentDir) {
          cfg.lastAttemptAt = nowIso;
          cfg.lastStatus = 'needs_folder';
          cfg.lastError = '';
          saveConfig(cfg);
          emit();
          return { ok: false, skipped: true, reason: 'needs_folder' };
        }
      } else if (dest === 'android') {
        const android = getAndroid();
        if (!android || typeof android.writeAutoBackup !== 'function') {
          cfg.lastAttemptAt = nowIso;
          cfg.lastStatus = 'error';
          cfg.lastError = 'Android backup bridge unavailable';
          saveConfig(cfg);
          emit();
          return { ok: false, reason: 'unsupported', error: cfg.lastError };
        }
      }

      const targetKey = dest === 'folder'
        ? 'folder:' + fnv64Hex(currentDir)
        : (dest === 'android' ? 'android:' + getAndroidLocation() : 'download');

      try {
        let data;
        let dataJson;
        let omittedBlobs = false;
        let omittedCount = 0;

        try {
          data = await deps.buildData({ includeBlobs: true });
          dataJson = JSON.stringify(data);
        } catch (serErr) {
          if (serErr && serErr.name === 'RangeError') {
            data = await deps.buildData({ includeBlobs: false });
            omittedBlobs = true;
            dataJson = JSON.stringify(data);
          } else {
            throw serErr;
          }
        }

        if (!manual && isEmptySnapshot(data) && !cfg.lastHash) {
          cfg.lastCheckedAt = nowIso;
          cfg.lastStatus = 'skipped_empty';
          cfg.lastError = '';
          saveConfig(cfg);
          emit();
          return { ok: true, skipped: true, reason: 'empty' };
        }

        const rawFp = await fingerprint(dataJson);
        const fp = omittedBlobs ? 'stripped:' + rawFp : rawFp;
        if (!manual && cfg.lastHash && cfg.lastHash === fp && cfg.lastTargetKey === targetKey) {
          cfg.lastCheckedAt = nowIso;
          cfg.lastStatus = 'unchanged';
          cfg.lastError = '';
          saveConfig(cfg);
          emit();
          return { ok: true, skipped: true, reason: 'unchanged' };
        }

        const exportedBs = getExportedBs();
        const wrap = (body, stripped, count) => {
          const out = Object.assign({}, body, {
            exportedAt: nowIso,
            exportedBs,
            autoBackup: true
          });
          if (stripped) {
            out.omittedBlobs = true;
            out.omittedAttachmentCount = count;
          }
          return JSON.stringify(out);
        };

        let json;
        try {
          json = wrap(data, omittedBlobs, omittedCount);
        } catch (wrapErr) {
          if (!omittedBlobs && wrapErr && wrapErr.name === 'RangeError') {
            const stripped = stripHeavyBlobs(data);
            omittedBlobs = true;
            omittedCount = stripped.omittedAttachmentCount;
            json = wrap(stripped.data, true, omittedCount);
          } else {
            throw wrapErr;
          }
        }

        let size = byteLength(json);
        if (size > maxBytes && !omittedBlobs) {
          const stripped = stripHeavyBlobs(data);
          omittedBlobs = true;
          omittedCount = stripped.omittedAttachmentCount;
          json = wrap(stripped.data, true, omittedCount);
          size = byteLength(json);
        }

        if (size > maxBytes) {
          throw new Error('Snapshot exceeds 32 MB even without attachments');
        }

        const filename = formatFilename(nowDate, cfg.lastFilename);
        if (!isValidFilename(filename)) {
          throw new Error('Generated backup filename is invalid');
        }

        let location = 'Downloads';
        let pruned = 0;

        if (dest === 'folder') {
          const res = await getTauri().writeBackup(filename, json, cfg.keep);
          location = (res && res.location) ? String(res.location) : currentDir;
          pruned = (res && Number.isFinite(Number(res.pruned))) ? Number(res.pruned) : 0;
        } else if (dest === 'android') {
          const rawRes = getAndroid().writeAutoBackup(filename, json, cfg.keep);
          let parsed;
          try {
            parsed = typeof rawRes === 'string' ? JSON.parse(rawRes) : rawRes;
          } catch (_parseErr) {
            throw new Error('Invalid response from Android backup saver');
          }
          if (!parsed || !parsed.ok) {
            throw new Error((parsed && parsed.error) ? String(parsed.error) : 'Android backup write failed');
          }
          location = parsed.location ? String(parsed.location) : getAndroidLocation();
          pruned = Number.isFinite(Number(parsed.pruned)) ? Number(parsed.pruned) : 0;
        } else {
          download(json, filename, 'application/json');
          location = 'Downloads';
          pruned = 0;
        }

        cfg.lastBackupAt = nowIso;
        cfg.lastCheckedAt = nowIso;
        cfg.lastAttemptAt = nowIso;
        cfg.lastHash = fp;
        cfg.lastTargetKey = targetKey;
        cfg.lastFilename = filename;
        cfg.lastLocation = dest === 'folder' ? 'Sync folder' : location;
        cfg.lastStatus = 'ok';
        cfg.lastError = '';
        cfg.lastOmittedBlobs = omittedBlobs;
        cfg.lastOmittedCount = omittedCount;
        cfg.lastPruned = pruned;
        cfg.lastBytes = size;
        saveConfig(cfg);

        const result = {
          ok: true,
          skipped: false,
          filename,
          bytes: size,
          pruned,
          location,
          omittedBlobs,
          omittedAttachmentCount: omittedCount,
          exportedAt: nowIso
        };
        try { onSuccess(result); } catch (_err) { /* ignore */ }
        emit();
        return result;
      } catch (err) {
        const msg = (err && err.message) ? String(err.message) : String(err || 'Backup failed');
        cfg.lastAttemptAt = nowIso;
        cfg.lastStatus = 'error';
        cfg.lastError = msg.slice(0, 300);
        saveConfig(cfg);
        emit();
        return { ok: false, reason: 'error', error: cfg.lastError };
      }
    }

    function run(opts = {}) {
      if (inFlight) return inFlight;
      const manual = Boolean(opts && opts.manual);
      inFlight = (async () => {
        try {
          return await executeRun(manual);
        } finally {
          inFlight = null;
          emit();
        }
      })();
      emit();
      return inFlight;
    }

    function checkDue() {
      if (inFlight || !isReady()) return Promise.resolve({ ok: true, skipped: true, reason: 'not_ready' });
      if (!isDue()) return Promise.resolve({ ok: true, skipped: true, reason: 'not_due' });
      return run({ manual: false });
    }

    return {
      detectPlatform,
      defaultDestination,
      allowedDestinations,
      loadConfig,
      getState,
      refreshDir,
      pickDir,
      clearDir,
      setEnabled,
      setIntervalMin,
      setDestination,
      isDue,
      checkDue,
      run,
      start,
      stop
    };
  }

  return Object.freeze({
    STORAGE_KEY,
    PREFIX,
    SUFFIX,
    MAX_FILENAME_LEN,
    MAX_BYTES,
    DEFAULT_KEEP,
    MIN_KEEP,
    MAX_KEEP,
    INTERVALS,
    TICK_MS,
    BOOT_DELAY_MS,
    formatFilename,
    isValidFilename,
    byteLength,
    fingerprint,
    stripHeavyBlobs,
    isEmptySnapshot,
    createController
  });
})();
