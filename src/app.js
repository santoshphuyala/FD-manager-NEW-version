const APP_VERSION = "1.5.0";

const BS_DATA = [
  "303231323130303029302931","313132313131302930293030","313132323130302930293030","313231323130303029293031","303231323130303029302931","313132313131302930293030","313132323130302930293030","313231323130303029293031","313131323131293030292931","313132313131302930293030",
  "313132323130302930293030","313231323130303029293031","313131323131293030293030","313132313131302930293030","313132323130302930293030","313231323130303029293031","313131323131293030293030","313132313131302930293030","313231323130302930293030","313231323130303029302931",
  "313131323131302930293030","313132313131302930293030","313231323130303029293030","313231323130303029302931","313131323131302930293030","313132313131302930293030","313231323130303029293031","303231323130303029302931","313132313131302930293030","313132313230302930293030",
  "313231323130303029293031","303231323130303029302931","313132313131302930293030","313132323130302930293030","313231323130303029293031","303231323131293030292931","313132313131302930293030","313132323130302930293030","313231323130303029293031","313131323131293030293030",
  "313132313131302930293030","313132323130302930293030","313231323130303029293031","313131323131293030293030","313132313131302930293030","313231323130302930293030","313231323130303029293031","313131323131302930293030","313132313131302930293030","313231323130303029293030",
  "313231323130303029302931","313131323131302930293030","313132313131302930293030","313231323130303029293030","313231323130303029302931","313132313131302930293030","313132313230302930293030","313231323130303029293031","303231323130303029302931","313132313131302930293030",
  "313132323130302930293030","313231323130303029293031","313131323131293029302931","313132313131302930293030","313132323130302930293030","313231323130303029293031","313131323131293030292931","313132313131302930293030","313132323130302930293030","313231323130303029293031",
  "313131323131293030293030","313132313131302930293030","313231323130302930293030","313231323130303029293031","313131323131302930293030","313132313131302930293030","313231323130303029293030","313231323130303029302931","313131323131302930293030","313132313131302930293030",
  "313231323130303029293030","313231323130303029302931","313132313131302930293030","313132313131302930293030","313132313130303029303030","313231323031303029303030","303231323130303029303030","313132313131303029303030","303132323031303029303030","303231323130303029303030",
  "303231323130303029303030","313132323130302930293030","313231323130303029293031","313131323131293030292931","313132313131302930293030","313132323130302930293030","313231323130303029293031","313131323131293030293030","313132313131302930293030","313132323130302930293030",
  "313231323130303029293031","313131323131293030293030","313132313131302930293030","313231323130302930293030","313231323130303029302931","313131323131302930293030","313132313131302930293030","313231323130303029293030","313231323130303029302931","313131323131302930293030",
  "313132313131302930293030","313231323130303029293030","313231323130303029302931","313132313131302930293030","313132313230302930293030","313231323130303029293031","303231323130303029302931","313132313131302930293030","313132323130302930293030","313231323130303029293031",
  "303231323131293030292931","313132313131302930293030","313132323130302930293030","313231323130303029293031","313131323131293030293030","313132313131302930293030","313132323130302930293030","313231323130303029293031","313131323131293030293030","313132313131302930293030",
  "313231323130302930293030","313231323130303029293031","313131323131302930293030","313132313131302930293030","313231323130303029293030","313231323130303029302931","313131323131302930293030","313132313131302930293030","313231323130303029293030","313231323130303029302931",
  "313132313131302930293030","313132313230302930293030","313231323130303029293031","303231323130303029302931","313132313131302930293030","313132323130302930293030","313231323130303029293031","303231323130303029302931","313132313131302930293030","313132323130302930293030",
  "313231323130303029293031","313131323131293030292931","313132313131302930293030","313132323130302930293030","313231323130303029293031","313131323131293030293030","313132313131302930293030","313231323130302930293030","313231323130303029293031","313131323131302930293030",
  "313132313131302930293030","313231323130303029293030","313231323130303029302931","313131323131302930293030","313132313131302930293030","313231323130303029293030","313231323130303029302931","313131323131302930293030","313132313131302930293030","313231323130303029293031",
  "303231323130303029302931","313132313131302930293030","313132313230302930293030","313231323130303029293031","303231323130303029302931","313132313131302930293030","313132323130302930293030","313231323130303029293031","303231323131293030292931","313132313131302930293030",
  "313132323130302930293030","313231323130303029293031","313131323131293030293030","313132313131302930293030","313132323130302930293030","313231323130303029293031","313131323131293030293030","313132313131302930293030","313231323130302930293030","313231323130303029293031",
  "313131323131302930293030","313132313131302930293030","313231323130303029293030","313231323130303029302931","313131323131302930293030","313132313131302930293030","313231323130303029293030","313231323130303029302931","313132313131302930293030","313132313230302930293030",
].join('');

/* ===========================================================
   BS Date Engine  —  Bikram Sambat <-> Gregorian (AD)
   Dataset: BS 2000–2199 (anchored 1 Baishakh 2000 = 14 Apr 1943)
   =========================================================== */
const BS_MONTHS_EN = ["Baishakh","Jestha","Ashadh","Shrawan","Bhadra","Ashwin","Kartik","Mangsir","Poush","Magh","Falgun","Chaitra"];
const BS_MONTHS_NE = ["बैशाख","जेठ","असार","साउन","भदौ","असोज","कार्तिक","मंसिर","पुष","माघ","फाल्गुन","चैत"];
const BS_MONTHS_SHORT_EN = ["Bai","Jes","Ash","Shr","Bha","Asw","Kar","Man","Pou","Mag","Fal","Cha"];
const WEEK_EN = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const WEEK_NE = ["आइतबार","सोमबार","मंगलबार","बुधबार","बिहीबार","शुक्रबार","शनिबार"];
const WEEK_SHORT_EN = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const WEEK_SHORT_NE = ["आइत","सोम","मंगल","बुध","बिहि","शुक्र","शनि"];
const NE_DIGITS = ["०","१","२","३","४","५","६","७","८","९"];

const BS_MIN_YEAR = 2000;
const BS_MAX_YEAR = 2199;
const BS_START_AD = Date.UTC(1943, 3, 14); // 1 Baishakh 2000 BS

const _daysCache = {};
function bsMonthDays(year, month /*1-12*/) {
  const key = year + "-" + month;
  if (_daysCache[key] != null) return _daysCache[key];
  if (year < BS_MIN_YEAR || year > BS_MAX_YEAR) return 30;
  const off = (year - BS_MIN_YEAR) * 12 + (month - 1);
  const v = parseInt(BS_DATA.substr(off * 2, 2), 10);
  _daysCache[key] = v;
  return v;
}
function bsDaysInYear(year) {
  let t = 0;
  for (let m = 1; m <= 12; m++) t += bsMonthDays(year, m);
  return t;
}
function isValidBs(y, m, d) {
  if (!Number.isFinite(y) || !Number.isFinite(m) || !Number.isFinite(d)) return false;
  if (y < BS_MIN_YEAR || y > BS_MAX_YEAR) return false;
  if (m < 1 || m > 12) return false;
  if (d < 1 || d > bsMonthDays(y, m)) return false;
  return true;
}
/** BS -> JS Date (UTC midnight) */
function bsToAd(y, m, d) {
  if (!isValidBs(y, m, d)) return null;
  let days = 0;
  for (let yy = BS_MIN_YEAR; yy < y; yy++) days += bsDaysInYear(yy);
  for (let mm = 1; mm < m; mm++) days += bsMonthDays(y, mm);
  days += d - 1;
  return new Date(BS_START_AD + days * 86400000);
}
/** JS Date -> {y,m,d} BS */
function adToBs(date) {
  // callers pass UTC-midnight dates — read UTC parts so the result does not
  // depend on the device time zone
  const t = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
  let days = Math.round((t - BS_START_AD) / 86400000);
  if (days < 0) return null;
  let y = BS_MIN_YEAR;
  while (y <= BS_MAX_YEAR) {
    const yd = bsDaysInYear(y);
    if (days < yd) break;
    days -= yd; y++;
  }
  if (y > BS_MAX_YEAR) return null;
  let m = 1;
  while (m < 12) {
    const md = bsMonthDays(y, m);
    if (days < md) break;
    days -= md; m++;
  }
  return { y, m, d: days + 1 };
}
/** BS date -> day of week 0=Sun */
function bsWeekday(y, m, d) {
  const dt = bsToAd(y, m, d);
  return dt ? dt.getUTCDay() : 0;
}
function toNeDigits(str) {
  return String(str).replace(/\d/g, ch => NE_DIGITS[+ch]);
}
function toEnDigits(str) {
  return String(str).replace(/[०-९]/g, ch => NE_DIGITS.indexOf(ch));
}
/** canonical key 2082-08-23 */
function bsKey(y, m, d) {
  return y + "-" + String(m).padStart(2, "0") + "-" + String(d).padStart(2, "0");
}
function parseBsKey(key) {
  const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(key || "").trim());
  if (!m) return null;
  const o = { y: +m[1], m: +m[2], d: +m[3] };
  return isValidBs(o.y, o.m, o.d) ? o : null;
}
/** Accepts 2082-08-23, 2082/8/23, 2082.8.23, 20820823, 2082 8 23 */
function parseLooseBs(input) {
  const s = toEnDigits(String(input == null ? "" : input).trim());
  if (!s) return null;
  let m = /^(\d{4})\s*[-\/. ]\s*(\d{1,2})\s*[-\/. ]\s*(\d{1,2})$/.exec(s);
  if (!m) m = /^(\d{4})(\d{2})(\d{2})$/.exec(s);
  if (!m) return null;
  const o = { y: +m[1], m: +m[2], d: +m[3] };
  return isValidBs(o.y, o.m, o.d) ? o : null;
}
function formatBs(y, m, d, style) {
  if (!isValidBs(y, m, d)) return "—";
  const wd = bsWeekday(y, m, d);
  switch (style) {
    case "ne": return toNeDigits(y) + " " + BS_MONTHS_NE[m - 1] + " " + toNeDigits(d);
    case "ne-long": return toNeDigits(y) + " " + BS_MONTHS_NE[m - 1] + " " + toNeDigits(d) + " गते, " + WEEK_NE[wd];
    case "long": return d + " " + BS_MONTHS_EN[m - 1] + " " + y + ", " + WEEK_EN[wd];
    case "short": return BS_MONTHS_SHORT_EN[m - 1] + " " + d + ", " + y;
    default: return bsKey(y, m, d);
  }
}
function formatAd(date, style) {
  if (!date) return "—";
  const dd = date.getUTCDate(), mm = date.getUTCMonth(), yy = date.getUTCFullYear();
  if (style === "ne") return toNeDigits(yy) + "-" + toNeDigits(String(mm + 1).padStart(2, "0")) + "-" + toNeDigits(String(dd).padStart(2, "0"));
  if (style === "long") return dd + " " + ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][mm] + " " + yy;
  return yy + "-" + String(mm + 1).padStart(2, "0") + "-" + String(dd).padStart(2, "0");
}
/** difference in whole days: b - a */
function diffDaysBs(a, b) {
  const da = bsToAd(a.y, a.m, a.d), db = bsToAd(b.y, b.m, b.d);
  if (!da || !db) return 0;
  return Math.round((db - da) / 86400000);
}
/** add days to a BS date */
function addDaysBs(o, n) {
  const dt = bsToAd(o.y, o.m, o.d);
  if (!dt) return null;
  return adToBs(new Date(dt.getTime() + n * 86400000));
}
/**
 * Months elapsed between two BS dates using the customary Nepali
 * "same day-of-month" rule: full months plus a day fraction of the
 * next month (denominator = length of the month containing the start).
 */
function monthsDiffBs(start, end) {
  const days = diffDaysBs(start, end);
  if (days <= 0) return 0;
  let y = end.y - start.y, m = end.m - start.m, d = end.d - start.d;
  let months = y * 12 + m;
  if (d < 0) {
    months -= 1;
    const startMonthLen = bsMonthDays(start.y, start.m);
    const extra = Math.max(0, d + startMonthLen);
    return months + Math.min(1, extra / startMonthLen);
  }
  const startMonthLen = bsMonthDays(start.y, start.m);
  return months + Math.min(1, d / startMonthLen);
}
/**
 * Add months to a BS date. `anchor` is the day to keep across a walk (a 31st
 * stays a 31st, or the 30th in a 30-day month) instead of being permanently
 * clamped down when the months are stepped one at a time.
 */
function addMonthsBs(o, n, anchor) {
  let y = o.y, m = o.m + n;
  while (m > 12) { m -= 12; y++; }
  while (m < 1) { m += 12; y--; }
  const want = anchor || o.d;
  const d = Math.min(want, bsMonthDays(y, m));
  return { y, m, d };
}
/* ---------------- calendar adapter for the calculator hub ---------------- */
/** Canonical AD key 2026-12-14; UTC only, no device-timezone drift. */
function adKey(y, m, d) {
  return y + "-" + String(m).padStart(2, "0") + "-" + String(d).padStart(2, "0");
}
function parseAdKey(key) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(key || "").trim());
  if (!m) return null;
  const y = +m[1], mo = +m[2], d = +m[3];
  if (y < 1900 || y > 2200) return null;
  const dt = new Date(Date.UTC(y, mo - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d
    ? { y, m: mo, d } : null;
}
function cleanAdKey(v) { const o = parseAdKey(v); return o ? adKey(o.y, o.m, o.d) : null; }
function todayAdObj() { const n = new Date(); return { y: n.getFullYear(), m: n.getMonth() + 1, d: n.getDate() }; }
function todayAdStr() { const a = todayAdObj(); return adKey(a.y, a.m, a.d); }
function todayAdKey() { return todayAdStr(); }
function parseCalendarDate(value, calendar) {
  if (calendar === "ad") return cleanAdKey(value) ? parseAdKey(cleanAdKey(value)) : null;
  return cleanBsKey(value) ? parseBsKey(cleanBsKey(value)) : null;
}
function calendarDateKey(o, calendar) {
  if (!o) return null;
  if (calendar === "ad") {
    if (o.y < 1900 || o.y > 2200) return null;
    return adKey(o.y, o.m, o.d);
  }
  return isValidBs(o.y, o.m, o.d) ? bsKey(o.y, o.m, o.d) : null;
}
function calendarDateToUtc(value, calendar) {
  const o = typeof value === "string" ? parseCalendarDate(value, calendar) : value;
  if (!o) return null;
  if (calendar === "ad") return new Date(Date.UTC(o.y, o.m - 1, o.d));
  return bsToAd(o.y, o.m, o.d);
}
function utcToCalendarDate(date, calendar) {
  if (!date || isNaN(date.getTime())) return null;
  if (calendar === "ad") {
    return { y: date.getUTCFullYear(), m: date.getUTCMonth() + 1, d: date.getUTCDate() };
  }
  return adToBs(date);
}
function formatCalendarDate(value, calendar, style) {
  const o = typeof value === "string" ? parseCalendarDate(value, calendar) : value;
  if (!o) return "—";
  if (calendar === "ad") {
    const dt = calendarDateToUtc(o, "ad");
    return formatAd(dt, style === "ne" ? "ne" : style === "long" ? "long" : "");
  }
  return formatBs(o.y, o.m, o.d, style || "short");
}
function addCalendarMonths(value, months, calendar) {
  const o = typeof value === "string" ? parseCalendarDate(value, calendar) : value;
  if (!o) return null;
  if (calendar === "ad") {
    const dt = addAdMonths(new Date(Date.UTC(o.y, o.m - 1, o.d)), months);
    return utcToCalendarDate(dt, "ad");
  }
  return addMonthsBs(o, months, o.d);
}
function diffCalendarDays(a, b, calendar) {
  const da = calendarDateToUtc(a, calendar), db = calendarDateToUtc(b, calendar);
  if (!da || !db) return 0;
  return Math.round((db - da) / 86400000);
}
function buildEmiDueDates(start, calendar, periods, periodsPerYear, timing) {
  const s = typeof start === "string" ? parseCalendarDate(start, calendar) : start;
  if (!s) return [];
  const monthsPerPeriod = 12 / periodsPerYear;
  const out = [];
  for (let k = 0; k < periods; k++) {
    const offset = timing === "advance" ? k : k + 1;
    const d = addCalendarMonths(s, Math.round(offset * monthsPerPeriod), calendar);
    const key = calendarDateKey(d, calendar);
    if (!key) return [];
    out.push(key);
  }
  return out;
}

/* ---------------- calculator date helpers ---------------- */
function convertCalendarInputValue(value, oldCal, newCal) {
  const parsed = parseCalendarDate(String(value == null ? "" : value).trim(), oldCal);
  let next = parsed ? utcToCalendarDate(calendarDateToUtc(parsed, oldCal), newCal) : null;
  if (!next) {
    next = newCal === "bs"
      ? parseCalendarDate(bsKey(todayBs().y, todayBs().m, todayBs().d), "bs")
      : parseCalendarDate(todayAdKey(), "ad");
  }
  return calendarDateKey(next, newCal);
}
function calendarMonthsBetween(a, b, calendar) {
  if (calendar === "bs") return Math.max(0, Math.floor(monthsDiffBs(a, b)));
  let months = (b.y - a.y) * 12 + (b.m - a.m);
  const lastDay = new Date(Date.UTC(b.y, b.m, 0)).getUTCDate();
  if (b.d < Math.min(a.d, lastDay)) months -= 1;
  return Math.max(0, months);
}
function deriveSipPeriodsFromDates(startDate, endDate, calendar, ppy) {
  const a = parseCalendarDate(startDate, calendar), b = parseCalendarDate(endDate, calendar);
  if (!a || !b || ![1, 2, 4, 12].includes(ppy)) return null;
  const monthsPerPeriod = 12 / ppy;
  const periods = Math.floor(calendarMonthsBetween(a, b, calendar) / monthsPerPeriod);
  if (periods < 1 || periods > 600) return null;
  const used = addCalendarMonths(a, Math.round(periods * monthsPerPeriod), calendar);
  if (!used) return null;
  return { periods, truncatedTailDays: Math.max(0, diffCalendarDays(used, b, calendar)) };
}
function buildContributionDueDates(start, calendar, periods, ppy, timing) {
  return buildEmiDueDates(start, calendar, periods, ppy, timing === "begin" ? "advance" : "arrears");
}
function buildGoalYearLabels(start, calendar, years) {
  const s = typeof start === "string" ? parseCalendarDate(start, calendar) : start;
  if (!s) return [];
  const out = [];
  for (let k = 0; k < years; k++) {
    const d = addCalendarMonths(s, k * 12, calendar);
    if (!d) return out;
    out.push((calendar === "bs" ? "BS " : "AD ") + d.y);
  }
  return out;
}

/** Nepali fiscal year (Shrawan 1 – Asar end) label for a BS date, e.g. 2082/83 */
function fiscalYearLabel(o) {
  if (!o) return "";
  const startY = o.m >= 4 ? o.y : o.y - 1;
  return startY + "/" + String((startY + 1) % 100).padStart(2, "0");
}

/* ---------------- tiny helpers ---------------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const uid = () => "fd_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
/** Trim control characters and cap untrusted text before it reaches HTML, CSV or ICS. */
const cleanStr = (v, max = 500) => String(v == null ? "" : v)
  .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, " ")
  .slice(0, max);
/** Only canonical base64 payloads (non-empty, length multiple of 4) are accepted from backups. */
function safeBase64(v) {
  const x = String(v == null ? "" : v).replace(/\s/g, "");
  return x.length > 0 && x.length % 4 === 0 && /^[A-Za-z0-9+/]+={0,2}$/.test(x) ? x : "";
}
const MAX_DATA_IMAGE_URL_LEN = 2 * 1024 * 1024;
/** A restored backup may carry an arbitrary logo; allow only capped base64 raster/icon data URLs (no SVG). */
function safeDataImageUrl(v) {
  const x = String(v == null ? "" : v).trim();
  if (!x || x.length > MAX_DATA_IMAGE_URL_LEN) return "";
  const m = /^data:image\/(png|jpe?g|gif|webp|x-icon|vnd\.microsoft\.icon);base64,([A-Za-z0-9+/]+={0,2})$/i.exec(x);
  if (!m || !safeBase64(m[2])) return "";
  return x;
}
/** MIME values are interpolated into data: URLs; reject attribute-breaking characters. */
function safeMimeType(v) {
  const x = cleanStr(v, 120).trim();
  return /^[A-Za-z0-9!#$&^_.+-]+\/[A-Za-z0-9!#$&^_.+-]+$/.test(x) ? x : "application/octet-stream";
}
function sanitizeBrand(b) {
  if (!b || typeof b !== "object") return {};
  return {
    name: cleanStr(b.name, 120), address: cleanStr(b.address, 240), pan: cleanStr(b.pan, 80),
    fdPrefix: cleanStr(b.fdPrefix, 40), logo: safeDataImageUrl(b.logo)
  };
}
function cleanBsKey(v) { const o = parseBsKey(v); return o ? bsKey(o.y, o.m, o.d) : null; }
/** Keep only JSON-safe scalars/arrays/objects; drop prototype-polluting keys. */
function sanitizeJsonValue(v, depth = 0) {
  if (v == null || typeof v === "boolean") return v;
  if (typeof v === "number") return Number.isFinite(v) ? v : null;
  if (typeof v === "string") return cleanStr(v, 2000);
  if (depth >= 4) return null;
  if (Array.isArray(v)) return v.slice(0, 500).map(x => sanitizeJsonValue(x, depth + 1));
  if (typeof v === "object") {
    const out = {};
    for (const [k, val] of Object.entries(v).slice(0, 100)) {
      if (k === "__proto__" || k === "constructor" || k === "prototype") continue;
      out[cleanStr(k, 80)] = sanitizeJsonValue(val, depth + 1);
    }
    return out;
  }
  return null;
}
function sanitizeAuxRecords(arr, max = 1000) {
  if (!Array.isArray(arr)) return [];
  return arr.slice(0, max)
    .filter(x => x && typeof x === "object" && !Array.isArray(x))
    .map(x => sanitizeJsonValue(x));
}
const ACCENT_KEYS = ["indigo", "teal", "rose", "amber", "sky"];
function sanitizeSettings(s) {
  const x = s && typeof s === "object" ? s : {};
  return {
    lang: ["ne", "en"].includes(x.lang) ? x.lang : null,
    num: ["ne", "en"].includes(x.num) ? x.num : null,
    accent: ACCENT_KEYS.includes(x.accent) ? x.accent : null,
    memory: x.memory && typeof x.memory === "object" ? sanitizeJsonValue(x.memory) : null,
    brand: x.brand && typeof x.brand === "object" ? sanitizeBrand(x.brand) : null
  };
}
function sanitizeTaxRates(v) {
  if (!v || typeof v !== "object") return null;
  const ind = +v.individual, org = +v.organization;
  if (!Number.isFinite(ind) || !Number.isFinite(org) || ind < 0 || ind > 100 || org < 0 || org > 100) return null;
  return { individual: ind, organization: org };
}
function sanitizeBenchmark(v) {
  if (!v || typeof v !== "object") return null;
  const out = {};
  for (const k of ["short", "mid", "long"]) {
    const b = v[k];
    if (!b || typeof b !== "object") return null;
    const min = +b.min, max = +b.max;
    if (!Number.isFinite(min) || !Number.isFinite(max) || min < 0 || max > 50 || min > max) return null;
    out[k] = { min, max };
  }
  return out;
}
function sanitizeAttachment(a) {
  if (!a || typeof a !== "object") return null;
  const b64 = safeBase64(a.b64);
  if (!b64) return null;
  return {
    id: cleanStr(a.id, 120) || uid(), depositId: cleanStr(a.depositId, 120),
    name: cleanStr(a.name, 255) || "attachment", mime: safeMimeType(a.mime),
    size: Number.isFinite(+a.size) ? Math.max(0, +a.size) : Math.round(b64.length * 3 / 4), b64
  };
}
const todayBs = () => { const a = todayAdObj(); return adToBs(new Date(Date.UTC(a.y, a.m - 1, a.d))); };

/* ---------------- money / number formatting ---------------- */
let NUM_MODE = "en"; // en | ne
function fmtNum(n, dec = 0) {
  if (n == null || isNaN(n)) return "—";
  let neg = n < 0; n = Math.abs(n);
  if (+n.toFixed(dec) === 0) neg = false;   // -0.001 at 2dp must not print "-0.00"
  const parts = n.toFixed(dec).split(".");
  let int = parts[0];
  // South-Asian grouping: 12,34,567
  let out = "";
  if (int.length > 3) {
    const last3 = int.slice(-3); let rest = int.slice(0, -3);
    rest = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    out = rest + "," + last3;
  } else out = int;
  let s = out + (dec > 0 && parts[1] ? "." + parts[1] : "");
  if (neg) s = "-" + s;
  return NUM_MODE === "ne" ? toNeDigits(s) : s;
}
/** plain decimal for form inputs (never Devanagari digits, no grouping) */
function fmtNumPlain(n, dec = 2) {
  const v = Number(n);
  if (!isFinite(v)) return "";
  return dec ? String(+v.toFixed(dec)) : String(Math.round(v));
}
function fmtMoney(n, dec = 2) { return (NUM_MODE === "ne" ? "रु " : "Rs ") + fmtNum(n, dec); }
/** Latin digits inside Nepali labels (finance-friendly in print/receipts) */
function fmtMoneyHybrid(n, dec = 2) {
  let neg = n < 0; const a = Math.abs(n);
  if (+a.toFixed(dec) === 0) neg = false;
  const parts = a.toFixed(dec).split(".");
  let int = parts[0], out = "";
  if (int.length > 3) {
    const last3 = int.slice(-3); let rest = int.slice(0, -3);
    rest = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    out = rest + "," + last3;
  } else out = int;
  let str = out + (dec > 0 && parts[1] ? "." + parts[1] : "");
  if (neg) str = "-" + str;
  return "Rs " + str;
}
function fmtMoneyShort(n) {
  const a = Math.abs(n || 0);
  const sign = n < 0 ? "-" : "";
  const ne = NUM_MODE === "ne";
  let num, suf;
  if (a >= 1e7) { num = (a / 1e7).toFixed(2).replace(/\.00$/, ""); suf = ne ? " करोड" : " Cr"; }
  else if (a >= 1e5) { num = (a / 1e5).toFixed(2).replace(/\.00$/, ""); suf = ne ? " लाख" : " L"; }
  else if (a >= 1000) { num = (a / 1000).toFixed(1).replace(/\.0$/, ""); suf = ne ? "\u2009हजार" : "K"; }
  else { num = a.toFixed(0); suf = ""; }
  return sign + (ne ? toNeDigits(num) : num) + suf;
}
const EN_ONES = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const EN_TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
function fmtPct(n, maxDec = 2) {
  if (n == null || !isFinite(+n)) return "—";
  const rounded = (+n).toFixed(maxDec).replace(/\.?0+$/, "");
  return NUM_MODE === "ne" ? toNeDigits(rounded) : rounded;
}
function twoDigitWords(n) {
  if (n < 20) return EN_ONES[n];
  if (n >= 100) return indianWordsEn(n);
  return EN_TENS[Math.floor(n / 10)] + (n % 10 ? "-" + EN_ONES[n % 10] : "");
}
function indianWordsEn(n) {
  if (!n) return "";
  const crore = Math.floor(n / 10000000); n %= 10000000;
  const lakh = Math.floor(n / 100000); n %= 100000;
  const thousand = Math.floor(n / 1000); n %= 1000;
  const hundred = Math.floor(n / 100); n %= 100;
  const parts = [];
  if (crore) parts.push(indianWordsEn(crore) + " crore");
  if (lakh) parts.push(twoDigitWords(lakh) + " lakh");
  if (thousand) parts.push(twoDigitWords(thousand) + " thousand");
  if (hundred) parts.push(EN_ONES[hundred] + " hundred");
  if (n) parts.push((parts.length ? "and " : "") + twoDigitWords(n));
  return parts.join(" ");
}
/** language-aware amount in words */
function words(amount) {
  return LANG === "ne" ? amountInWordsNe(amount) : amountInWords(amount);
}
function amountInWords(num) {
  if (!Number.isFinite(+num)) return "Zero rupees only";
  const num0 = Math.round(+num);
  if (!num0) return "Zero rupees only";
  const neg = num0 < 0;
  const abs = Math.abs(num0);
  const s = (neg ? "minus " : "") + indianWordsEn(abs);
  return s.charAt(0).toUpperCase() + s.slice(1) + (abs === 1 ? " rupee only" : " rupees only");
}
const NE_NUM = ["", "एक", "दुई", "तीन", "चार", "पाँच", "छ", "सात", "आठ", "नौ", "दश", "एघार", "बाह्र", "तेह्र", "चौध", "पन्ध्र", "सोह्र", "सत्र", "अठार", "उन्नाइस", "बीस"];
function neNumWords(n) { return n >= 0 && n <= 20 ? NE_NUM[n] : fmtNum(n); }
function amountInWordsNe(num) {
  if (!Number.isFinite(+num)) return "शून्य रुपैयाँ मात्र";
  const num0 = Math.round(+num);
  if (!num0) return "शून्य रुपैयाँ मात्र";
  const neg = num0 < 0;
  num = Math.abs(num0);
  const crore = Math.floor(num / 10000000); num %= 10000000;
  const lakh = Math.floor(num / 100000); num %= 100000;
  const thousand = Math.floor(num / 1000); num %= 1000;
  const hundred = Math.floor(num / 100); num %= 100;
  const p = [];
  if (neg) p.push("ऋण");
  if (crore) p.push(neNumWords(crore) + " करोड");
  if (lakh) p.push(neNumWords(lakh) + " लाख");
  if (thousand) p.push(neNumWords(thousand) + " हजार");
  if (hundred) p.push(neNumWords(hundred) + " सय");
  if (num) p.push(neNumWords(num));
  return p.join(" ") + " रुपैयाँ मात्र";
}

/* ---------------- downloads (no popups, no new windows) ---------------- */
function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.style.display = "none";
  document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 1500);
}
function downloadText(text, filename, mime = "text/plain;charset=utf-8") {
  downloadBlob(new Blob([text], { type: mime }), filename);
}
function downloadCsvText(text, filename) {
  // BOM helps Excel read Devanagari + keeps CSV intact
  downloadBlob(new Blob(["\ufeff" + text], { type: "text/csv;charset=utf-8" }), filename);
}
/** Read a user-selected file as text; Android WebView supports FileReader more
 *  consistently than File.text(), which depends on the installed WebView version. */
function readTextFile(file) {
  return new Promise((resolve, reject) => {
    if (typeof FileReader === "undefined") {
      if (typeof file.text === "function") file.text().then(resolve, reject);
      else reject(new Error("FileReader is unavailable"));
      return;
    }
    const rd = new FileReader();
    rd.onload = () => resolve(String(rd.result || ""));
    rd.onerror = () => reject(new Error("Could not read file"));
    try { rd.readAsText(file); }
    catch (e) {
      if (typeof file.text === "function") file.text().then(resolve, reject);
      else reject(e);
    }
  });
}
function stamp() {
  const t = todayBs();
  return bsKey(t.y, t.m, t.d).replace(/-/g, "") + "-" + new Date().toTimeString().slice(0, 5).replace(":", "");
}

/* ---------------- CSV ---------------- */
function toCSV(rows) {
  return rows.map(r => r.map(v => {
    let s = v == null ? "" : String(v);
    // Spreadsheet formula-injection guard. Leading spaces/tabs/CR/LF can hide
    // a formula from a naive first-character check, so inspect the trimmed text.
    if (typeof v !== "number") {
      const probe = s.replace(/^[\s\u0000-\u001F]+/, "");
      const isPlainNumber = /^[\-+]?(\d+\.?\d*|\.\d+)([eE][\-+]?\d+)?\s*$/.test(s.trim());
      if ((/^[=+\-@\t\r\n]/.test(probe) || /^[\r\n]/.test(s)) && !isPlainNumber) s = "'" + s;
    }
    return /[",\r\n']/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }).join(",")).join("\r\n");
}

/* ---------------- minimal XLSX writer (zip store, no deps) ---------------- */
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; }
  return t;
})();
function crc32(bytes) {
  let c = 0xFFFFFFFF;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}
function zipStore(files) { // files: [{name, data:Uint8Array}]
  const enc = new TextEncoder();
  const chunks = [], central = [];
  let offset = 0;
  files.forEach(f => {
    const nameB = enc.encode(f.name), data = f.data, crc = crc32(data);
    const lh = new DataView(new ArrayBuffer(30));
    lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0, true);
    lh.setUint16(8, 0, true); lh.setUint16(10, 0, true); lh.setUint16(12, 0, true);
    lh.setUint32(14, crc, true); lh.setUint32(18, data.length, true); lh.setUint32(22, data.length, true);
    lh.setUint16(26, nameB.length, true); lh.setUint16(28, 0, true);
    chunks.push(new Uint8Array(lh.buffer), nameB, data);
    const ch = new DataView(new ArrayBuffer(46));
    ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true);
    ch.setUint16(8, 0, true); ch.setUint16(10, 0, true); ch.setUint16(12, 0, true); ch.setUint16(14, 0, true);
    ch.setUint32(16, crc, true); ch.setUint32(20, data.length, true); ch.setUint32(24, data.length, true);
    ch.setUint16(28, nameB.length, true); ch.setUint16(30, 0, true); ch.setUint16(32, 0, true);
    ch.setUint16(34, 0, true); ch.setUint16(36, 0, true); ch.setUint32(38, 0, true); ch.setUint32(42, offset, true);
    central.push(new Uint8Array(ch.buffer), nameB);
    offset += 30 + nameB.length + data.length;
  });
  const centralSize = central.reduce((a, b) => a + b.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, files.length, true); end.setUint16(10, files.length, true);
  end.setUint32(12, centralSize, true); end.setUint32(16, offset, true);
  return new Blob([...chunks, ...central, new Uint8Array(end.buffer)], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
}
function colLetter(i) { let s = ""; i++; while (i > 0) { const r = (i - 1) % 26; s = String.fromCharCode(65 + r) + s; i = Math.floor((i - 1) / 26); } return s; }
// strip chars that are illegal in XML 1.0 (Excel "repairs" the file and drops
// data when it meets them) and cap cell text at Excel's 32,767-char limit
function xmlEsc(s) {
  return String(s == null ? "" : s)
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\uFFFE\uFFFF]/g, "")
    .slice(0, 32767)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** Build multi-sheet xlsx. sheets: [{name, header:[], rows:[[]], widths:[]}] */
function buildXlsx(sheets) {
  const enc = new TextEncoder();
  const sheetXml = sheets.map((sh, si) => {
    const rows = [sh.header, ...sh.rows];
    let body = "";
    rows.forEach((row, ri) => {
      body += `<row r="${ri + 1}"${ri === 0 ? ' s="1" ht="20" customHeight="1"' : ""}>`;
      row.forEach((v, ci) => {
        const ref = colLetter(ci) + (ri + 1);
        const isNum = typeof v === "number" && isFinite(v);
        if (isNum) body += `<c r="${ref}" s="${ri === 0 ? 1 : 3}"><v>${v}</v></c>`;
        else body += `<c r="${ref}" s="${ri === 0 ? 1 : 2}" t="inlineStr"><is><t xml:space="preserve">${xmlEsc(v)}</t></is></c>`;
      });
      body += "</row>";
    });
    const cols = (sh.widths || []).map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("");
    return { name: sh.name.replace(/[\\\/\?\*\[\]:]/g, " ").slice(0, 31), xml: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">${cols ? `<cols>${cols}</cols>` : ""}<sheetData>${body}</sheetData></worksheet>` };
  });
  const files = [
    { name: "[Content_Types].xml", data: enc.encode(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>${sheetXml.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("")}<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`) },
    { name: "_rels/.rels", data: enc.encode(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`) },
    { name: "xl/workbook.xml", data: enc.encode(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${sheetXml.map((s, i) => `<sheet name="${xmlEsc(s.name)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join("")}</sheets></workbook>`) },
    { name: "xl/_rels/workbook.xml.rels", data: enc.encode(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheetXml.map((_, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join("")}<Relationship Id="rId${sheetXml.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`) },
    { name: "xl/styles.xml", data: enc.encode(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="1"><numFmt numFmtId="164" formatCode="#,##0.00"/></numFmts><fonts count="3"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF3B2A7E"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="4"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFill="1" applyFont="1"/><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="center"/></xf><xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/></cellXfs></styleSheet>`) }
  ];
  sheetXml.forEach((s, i) => files.push({ name: `xl/worksheets/sheet${i + 1}.xml`, data: enc.encode(s.xml) }));
  return zipStore(files);
}

/* ---------------- toast + single-modal manager ---------------- */
let TOAST_TIMER = null;
function toast(msg, opts = {}) {
  const host = $("#toastHost");
  if (!host) return;
  const el = document.createElement("div");
  el.className = "toast " + (opts.type || "info");
  el.innerHTML = `<span class="toast-ico">${opts.icon || (opts.type === "error" ? "⚠️" : opts.type === "success" ? "✓" : "ℹ️")}</span><span class="toast-msg">${esc(msg)}</span>${opts.action ? `<button class="toast-act">${esc(opts.action)}</button>` : ""}`;
  if (opts.action) $(".toast-act", el).onclick = () => { opts.onAction && opts.onAction(); el.remove(); };
  host.appendChild(el);
  requestAnimationFrame(() => el.classList.add("in"));
  setTimeout(() => { el.classList.remove("in"); setTimeout(() => el.remove(), 320); }, opts.duration || 3800);
  while (host.children.length > 3) host.firstChild.remove();
}

let modalPendingBack = 0;
const Modal = {
  _historyOpen: false,
  _onClose: null,
  open(html, opts = {}) {
    this.close(true, false, true); // replace atomically, reusing history entry if already open
    const wrap = document.createElement("div");
    wrap.className = "modal-wrap" + (opts.sheet ? " sheet" : "");
    wrap.innerHTML = `<div class="modal-backdrop"></div><div class="modal ${esc(opts.size || "")}" role="dialog" aria-modal="true">
      ${opts.title ? `<div class="modal-head"><div><h3>${esc(opts.title)}</h3>${opts.sub ? `<p class="muted sm">${esc(opts.sub)}</p>` : ""}</div><button class="icon-btn modal-x" aria-label="Close">✕</button></div>` : ""}
      <div class="modal-body">${html}</div>
      ${opts.footer ? `<div class="modal-foot">${opts.footer}</div>` : ""}
    </div>`;
    document.body.appendChild(wrap);
    document.body.classList.add("modal-open");
    requestAnimationFrame(() => wrap.classList.add("in"));
    $(".modal-backdrop", wrap).onclick = () => { if (opts.dismissable !== false) this.close(); };
    const x = $(".modal-x", wrap); if (x) x.onclick = () => this.close();
    this._el = wrap;
    this._onClose = typeof opts.onClose === "function" ? opts.onClose : null;
    if (!this._historyOpen && typeof window !== "undefined" && window.history && typeof window.history.pushState === "function") {
      try { window.history.pushState({ fdModal: true }, ""); this._historyOpen = true; }
      catch (e) { this._historyOpen = false; }
    }
    if (opts.onMount) opts.onMount(wrap);
    return wrap;
  },
  close(silent, fromPop, keepHistory) {
    const el = this._el;
    const onClose = this._onClose;
    this._el = null;
    this._onClose = null;
    if (el) {
      if (silent) { el.remove(); document.body.classList.remove("modal-open"); }
      else {
        el.classList.remove("in");
        setTimeout(() => { el.remove(); if (!$(".modal-wrap")) document.body.classList.remove("modal-open"); }, 200);
      }
    }
    if (!keepHistory && this._historyOpen) {
      this._historyOpen = false;
      if (!fromPop && typeof window !== "undefined" && window.history && typeof window.history.back === "function") {
        modalPendingBack++;
        try { window.history.back(); } catch (e) { modalPendingBack = Math.max(0, modalPendingBack - 1); }
      }
    }
    if (onClose) { try { onClose(); } catch (e) { } }
  },
  isOpen() { return !!this._el; }
};

function confirmDialog({ title, message, confirmText = "Confirm", danger = false, extra, result }) {
  return new Promise(resolve => {
    let settled = false;
    const finish = v => { if (settled) return; settled = true; resolve(v); };
    Modal.open(
      `<div class="confirm-body"><div class="confirm-ico ${danger ? "danger" : ""}">${danger ? "🗑️" : "❓"}</div><p>${esc(message)}</p>${extra || ""}</div>`,
      {
        title, size: "sm",
        footer: `<button class="btn ghost" data-no>Cancel</button><button class="btn ${danger ? "danger" : "primary"}" data-yes>${esc(confirmText)}</button>`,
        onClose: () => finish(false),
        onMount(w) {
          $("[data-no]", w).onclick = () => { finish(false); Modal.close(); };
          $("[data-yes]", w).onclick = () => {
            const extraEl = $("[data-extra-input]", w);
            const value = result ? result(w) : extraEl ? extraEl.value : true;
            finish(value); Modal.close();
          };
        }
      }
    );
  });
}

/* ---------------- print (single job, never a popup window) ---------------- */
let PRINTING = false;
let PRINT_CLEANUP = null;
function printHtml(title, bodyHtml, opts = {}) {
  if (PRINTING) { toast("A print job is already being prepared…", { type: "info" }); return; }
  if (PRINT_CLEANUP) { PRINT_CLEANUP(); PRINT_CLEANUP = null; }
  PRINTING = true;
  const host = $("#printHost");
  const onAndroid = document.documentElement.classList.contains("on-android");
  host.classList.toggle("print-wide", !!opts.wide);
  const brand = (typeof S !== "undefined" && S.brand) || {};
  const safeLogo = safeDataImageUrl(brand.logo);
  const logo = safeLogo ? `<img class="print-logo" src="${esc(safeLogo)}" alt="">` : "";
  host.innerHTML = `<div class="print-doc${opts.wide ? " landscape" : ""}"><div class="print-head">
      <div>${logo}<div class="print-brand">${esc((brand.name || "FD Manager"))}</div><div class="print-sub">${esc(brand.address || "Nepal · Bikram Sambat")}${safeLogo ? "" : " · Developed by Santosh Phuyal"}</div></div>
      <div class="print-meta"><div>${esc(title)}</div><div>Printed: ${esc(formatBs(todayBs().y, todayBs().m, todayBs().d, "long"))}</div></div>
    </div>${bodyHtml}
    <div class="print-foot">FD Manager — generated ${esc(new Date().toLocaleString())} · Developed by Santosh Phuyal</div></div>`;
  let cleaned = false;
  const onVis = () => { if (!document.hidden && !PRINTING) cleanup(); };
  const cleanup = () => {
    if (cleaned) return;
    cleaned = true; PRINTING = false;
    if (PRINT_CLEANUP === cleanup) PRINT_CLEANUP = null;
    window.removeEventListener("afterprint", cleanup);
    document.removeEventListener("visibilitychange", onVis);
    host.innerHTML = "";
    document.body.classList.remove("printing", "print-landscape");
    host.classList.remove("print-wide");
  };
  PRINT_CLEANUP = cleanup;
  window.addEventListener("afterprint", cleanup);
  document.addEventListener("visibilitychange", onVis);
  document.body.classList.toggle("print-landscape", !!opts.wide);
  let pg = document.getElementById("pageOrient");
  if (!pg) { pg = document.createElement("style"); pg.id = "pageOrient"; document.head.appendChild(pg); }
  pg.textContent = opts.wide ? "@page { size: A4 landscape; margin: 9mm 8mm; }" : "@page { size: A4 portrait; margin: 12mm 10mm; }";
  document.body.classList.add("printing");
  // window.print() blocks until the dialog closes in desktop browsers.
  // On Android WebView printPage() returns immediately while the system preview
  // stays open, so keep #printHost populated until afterprint / visibility
  // return / the next print job instead of wiping it after 4 seconds.
  requestAnimationFrame(() => setTimeout(() => {
    try { window.print(); } catch (e) { }
    if (onAndroid) {
      PRINTING = false;
    } else {
      setTimeout(cleanup, 4000);
    }
  }, 140));
}

/* ---------------- misc ---------------- */
function requireSubtleCrypto() {
  const c = (typeof globalThis !== "undefined" && globalThis.crypto) || (typeof crypto !== "undefined" && crypto);
  if (!c || !c.subtle) {
    throw new Error("WebCrypto (crypto.subtle) requires a secure context (HTTPS, localhost, or the installed app).");
  }
  return c;
}
function debounce(fn, ms) { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; }
function daysWord(n) { return n === 1 ? "1 day" : n + " days"; }
async function sha256Hex(str) {
  const c = requireSubtleCrypto();
  const buf = new TextEncoder().encode(str);
  const h = await c.subtle.digest("SHA-256", buf);
  return Array.from(new Uint8Array(h)).map(b => b.toString(16).padStart(2, "0")).join("");
}
function randomId(n = 10) {
  const a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; let s = "";
  for (let i = 0; i < n; i++) s += a[Math.floor(Math.random() * a.length)];
  return s;
}
function parseAmount(v) {
  if (v == null) return 0;
  let s = toEnDigits(String(v)).replace(/[,\s_]/g, "").replace(/rs\.?|npr/gi, "");
  let mult = 1;
  if (/cr$/i.test(s)) { mult = 1e7; s = s.replace(/cr$/i, ""); }
  else if (/lakh|lac|l$/i.test(s)) { mult = 1e5; s = s.replace(/lakh|lac|l$/i, ""); }
  else if (/k$/i.test(s)) { mult = 1e3; s = s.replace(/k$/i, ""); }
  const n = parseFloat(s);
  return isFinite(n) ? n * mult : 0;
}

/* ---------------- prompt dialog (single modal, promise based) ---------------- */
function promptDialog({ title, label, hint, type = "text", value = "", confirmText = "OK" }) {
  return new Promise(resolve => {
    let settled = false;
    const finish = v => { if (settled) return; settled = true; resolve(v); };
    Modal.open(`
      <div class="prompt-body">
        <div class="field"><label>${esc(label || "")}</label>
          <input id="pdInput" class="input" type="${esc(type)}" value="${esc(value)}" ${type === "password" ? 'autocomplete="new-password"' : ""}></div>
        ${hint ? `<p class="hint">${esc(hint)}</p>` : ""}
      </div>`, {
      title, size: "sm",
      footer: `<button class="btn ghost" data-no>${t("cancel")}</button><button class="btn primary" data-yes>${esc(confirmText)}</button>`,
      onClose: () => finish(null),
      onMount(w) {
        const inp = $("#pdInput", w);
        setTimeout(() => inp && inp.focus(), 60);
        const done = v => { finish(v); Modal.close(); };
        $("[data-no]", w).onclick = () => done(null);
        $("[data-yes]", w).onclick = () => done(inp.value);
        inp.onkeydown = e => { if (e.key === "Enter") done(inp.value); };
      }
    });
  });
}

/* ---------------- i18n ---------------- */
const I18N = {
  en: {
    app: "FD Manager", tagline: "Fixed Deposit Manager · Bikram Sambat",
    dashboard: "Dashboard", deposits: "Deposits", calculator: "Interest Calculator",
    calculators: "Calculators", fdInterestTab: "FD interest", calcScenario: "Saved scenarios",
    calcSave: "Save scenario", calcSaveAs: "Save as", calcReset: "Reset calculator",
    calendar: "BS Calendar", reports: "Reports", settings: "Settings",
    totalPrincipal: "Total principal", activeFDs: "Active FDs", accrued: "Accrued interest",
    maturityValue: "Maturity value", maturingSoon: "Maturing soon", overdue: "Matured",
    addFD: "New FD", quickEntry: "Quick entry", smartEntry: "Smart entry", bulkEdit: "Bulk edit",
    search: "Search by name, bank, FD no…", all: "All", active: "Active", matured: "Matured", closed: "Closed",
    holder: "Account holder", bank: "Bank / Institution", branch: "Branch", fdNo: "FD / Receipt no.",
    principal: "Principal (Rs)", rate: "Rate % p.a.", start: "Start date (BS)", maturity: "Maturity date (BS)",
    duration: "Duration", interest: "Interest", payout: "Interest payout", compounding: "Compounding",
    status: "Status", actions: "Actions", notes: "Notes", interestEarned: "Interest earned",
    maturityAmount: "Maturity amount", daysHeld: "Days held", progress: "Progress",
    save: "Save", cancel: "Cancel", delete: "Delete", edit: "Edit", close: "Close", view: "View",
    selectAll: "Select all", selected: "selected", bulkDelete: "Bulk delete", export: "Export",
    backup: "Backup JSON", restore: "Restore", excel: "Excel", pdf: "PDF", csv: "CSV", print: "Print",
    monthly: "Monthly", quarterly: "Quarterly", halfYearly: "Half-yearly", yearly: "Yearly",
    onMaturity: "On maturity", atEnd: "At maturity (cumulative)", simple: "Simple", noDeposits: "No deposits yet",
    emptyHint: "Add your first fixed deposit — quick entry takes 15 seconds.",
    estTax: "Est. tax (TDS)", reset: "Reset", compound: "compound", interestRun: "Interest Run", certificates: "Certificates", importBackup: "Import backup", maturity: "Maturity", insights: "Insights", alerts: "Alerts", lifetimeInterest: "Lifetime interest", avgRate: "Avg. rate", wallets: "Top institutions",
    thisMonthMaturity: "Maturing this month", next90: "Next 90 days", tdsDeducted: "Est. tax (TDS)",
    computeInterest: "Calculate interest", from: "From", to: "To", principalAmount: "Amount (Rs)",
    interestRate: "Annual rate (%)", computeBy: "Compute between", autoDuration: "Auto duration",
    result: "Result", perDay: "Per day", perMonth: "Per month", total: "Total", breakdown: "Month-by-month",
    renew: "Renew", duplicate: "Duplicate", share: "Share / Copy", audit: "Activity log",
    pinLock: "PIN lock", pinSetup: "Set a 4–6 digit PIN", pinEnter: "Enter your PIN",
    pinWrong: "Incorrect PIN", unlock: "Unlock", setPin: "Set PIN", changePin: "Change PIN", removePin: "Remove PIN",
    language: "Language", numerals: "Numerals", theme: "Theme", backupAuto: "Auto backup reminder",
    clearAll: "Erase all data", nameRequired: "Account holder is required", amountRequired: "Enter a valid principal amount",
    saved: "Saved", deleted: "Deleted", updated: "Updated", restored: "Backup restored",
    offlineReady: "Works offline · data stays on this device", developedBy: "Developed by",
    dueIn: "due in", ago: "ago", today: "today", of: "of", showing: "Showing", entries: "entries",
    institution: "Institution", holderChart: "Interest by institution", maturityLadder: "Maturity ladder",
    topHolders: "Top holders", upcoming: "Upcoming maturities", interestByMonth: "Interest accrued by BS month",
    noResults: "Nothing matches your search", filters: "Filters", more: "More", addPayment: "Record payout",
    payouts: "Payouts", history: "History", printAll: "Print list", printOne: "Print receipt",
    maturityNote: "Maturity value = principal + interest", effectiveYield: "Effective annual yield",
    fdCount: "FDs", clearFilters: "Clear filters", copy: "Copy", copied: "Copied to clipboard",
    another: "Next", confirmTyping: "This cannot be undone.", est: "est.",
    found: "found", parse: "Parse & continue", preview: "Preview",
    quickEntryHint: "Only three fields — the rest is remembered",
    rememberLast: "Your last bank, rate and duration are filled in automatically.",
    smartHint: "Type one line — name, bank, amount, rate and duration are detected automatically."
  },
  ne: {
    app: "एफडी म्यानेजर", tagline: "मुद्दती निक्षेप व्यवस्थापक · विक्रम सम्वत्",
    dashboard: "ड्यासबोर्ड", deposits: "मुद्दती निक्षेप", calculator: "ब्याज क्याल्कुलेटर",
    calculators: "क्याल्कुलेटरहरू", fdInterestTab: "मुद्दती ब्याज", calcScenario: "सुरक्षित परिदृश्य",
    calcSave: "परिदृश्य सुरक्षित", calcSaveAs: "नयाँ नाममा सुरक्षित", calcReset: "क्याल्कुलेटर रिसेट",
    calendar: "वि.सं. पात्रो", reports: "प्रतिवेदन", settings: "सेटिङ",
    totalPrincipal: "कुल साँवा", activeFDs: "सक्रिय निक्षेप", accrued: "अर्जित ब्याज",
    maturityValue: "परिपक्वता रकम", maturingSoon: "चाँडै परिपक्व", overdue: "परिपक्व भइसकेको",
    addFD: "नयाँ निक्षेप", quickEntry: "द्रुत प्रविष्टि", smartEntry: "स्मार्ट प्रविष्टि", bulkEdit: "सामूहिक सम्पादन",
    search: "नाम, बैंक वा एफडी नं. खोज्नुहोस्…", all: "सबै", active: "सक्रिय", matured: "परिपक्व", closed: "बन्द",
    holder: "खातावाला", bank: "बैंक / संस्था", branch: "शाखा", fdNo: "एफडी / भौचर नं.",
    principal: "साँवा (रु.)", rate: "ब्याजदर % वार्षिक", start: "सुरु मिति (वि.सं.)", maturity: "परिपक्व मिति (वि.सं.)",
    duration: "अवधि", interest: "ब्याज", payout: "ब्याज भुक्तानी", compounding: "चक्रवृद्धि",
    status: "अवस्था", actions: "कार्य", notes: "टिप्पणी", interestEarned: "अर्जित ब्याज",
    maturityAmount: "परिपक्व रकम", daysHeld: "बितेका दिन", progress: "प्रगति",
    save: "सुरक्षित", cancel: "रद्द", delete: "मेट्नुहोस्", edit: "सम्पादन", close: "बन्द", view: "हेर्नुहोस्",
    selectAll: "सबै छान्नुहोस्", selected: "छानिएको", bulkDelete: "सामूहिक मेटाउने", export: "निर्यात",
    backup: "ब्याकअप JSON", restore: "पुनःस्थापना", excel: "एक्सेल", pdf: "पीडीएफ", csv: "सीएसभी", print: "प्रिन्ट",
    monthly: "मासिक", quarterly: "त्रैमासिक", halfYearly: "अर्धवार्षिक", yearly: "वार्षिक",
    onMaturity: "परिपक्वतामा", atEnd: "परिपक्वतामा (संचित)", simple: "साधारण", noDeposits: "अझै कुनै निक्षेप छैन",
    emptyHint: "पहिलो मुद्दती निक्षेप थप्नुहोस् — द्रुत प्रविष्टिमा १५ सेकेन्ड लाग्छ।",
    estTax: "अनुमानित कर (टीडीएस)", reset: "रिसेट", compound: "चक्रवृद्धि", interestRun: "ब्याज रन", certificates: "प्रमाणपत्र", importBackup: "ब्याकअप आयात", maturity: "परिपक्वता", insights: "अन्तर्दृष्टि", alerts: "सूचना", lifetimeInterest: "कुल ब्याज आय", avgRate: "औसत ब्याजदर", wallets: "प्रमुख संस्थाहरू",
    thisMonthMaturity: "यो महिना परिपक्व", next90: "आगामी ९० दिन", tdsDeducted: "अनुमानित कर (टीडीएस)",
    computeInterest: "ब्याज गणना गर्नुहोस्", from: "देखि", to: "सम्म", principalAmount: "रकम (रु.)",
    interestRate: "वार्षिक ब्याजदर (%)", computeBy: "गणना आधार", autoDuration: "स्वतः अवधि",
    result: "नतिजा", perDay: "प्रतिदिन", perMonth: "प्रतिमहिना", total: "जम्मा", breakdown: "महिनावार विवरण",
    renew: "नवीकरण", duplicate: "प्रतिलिपि", share: "सेयर / कपी", audit: "गतिविधि लग",
    pinLock: "पिन लक", pinSetup: "४–६ अंकको पिन राख्नुहोस्", pinEnter: "पिन हाल्नुहोस्",
    pinWrong: "पिन मिलेन", unlock: "खोल्नुहोस्", setPin: "पिन राख्नुहोस्", changePin: "पिन परिवर्तन", removePin: "पिन हटाउने",
    language: "भाषा", numerals: "अंक", theme: "रङ", backupAuto: "स्वतः ब्याकअप सम्झना",
    clearAll: "सबै डाटा मेटाउने", nameRequired: "खातावालाको नाम आवश्यक छ", amountRequired: "मान्य साँवा रकम हाल्नुहोस्",
    saved: "सुरक्षित भयो", deleted: "मेटियो", updated: "अद्यावधिक भयो", restored: "ब्याकअप पुनःस्थापित भयो",
    offlineReady: "अफलाइन चल्छ · डाटा यही डिभाइसमा रहन्छ", developedBy: "विकासकर्ता",
    dueIn: "बाँकी", ago: "अघि", today: "आज", of: "मध्ये", showing: "देखाइएको", entries: "प्रविष्टि",
    institution: "संस्था", holderChart: "संस्थागत ब्याज", maturityLadder: "परिपक्वता तालिका",
    topHolders: "प्रमुख खातावाला", upcoming: "आगामी परिपक्वता", interestByMonth: "महिनावार अर्जित ब्याज",
    noResults: "खोजसँग मिल्ने केही भेटिएन", filters: "फिल्टर", more: "थप", addPayment: "भुक्तानी रेकर्ड",
    payouts: "भुक्तानीहरू", history: "इतिहास", printAll: "सूची प्रिन्ट", printOne: "भौचर प्रिन्ट",
    maturityNote: "परिपक्व रकम = साँवा + ब्याज", effectiveYield: "प्रभावकारी वार्षिक प्रतिफल",
    fdCount: "निक्षेप", clearFilters: "फिल्टर हटाउने", copy: "कपी", copied: "कपी भयो",
    another: "अर्को", confirmTyping: "यो फिर्ता ल्याउन सकिँदैन।", est: "अनुमान",
    found: "फेला पर्यो", parse: "पढेर अगाडि बढ्ने", preview: "पूर्वावलोकन",
    quickEntryHint: "तीन फाँट मात्र — बाँकी पुरानै डाटा स्वतः भरिन्छ",
    rememberLast: "पछिल्लो पटक प्रयोग गरेको बैंक, ब्याजदर र अवधि स्वतः भरिन्छ।",
    smartHint: "एक लाइनमा लेख्नुहोस् — नाम, बैंक, रकम, दर र अवधि स्वतः छुट्याइन्छ।"
  }
};
let LANG = "ne";
/** keep the rendering globals in sync with the app state */
function applyLang() {
  LANG = (typeof S !== "undefined" && S.lang) || "ne";
  NUM_MODE = (typeof S !== "undefined" && S.num) || "en";
}
function t(key, fallback) {
  const d = I18N[LANG] || I18N.ne;
  return d[key] || (I18N.en[key] != null ? I18N.en[key] : (fallback != null ? fallback : key));
}

/* ===========================================================
   IndexedDB layer — deposits, settings, memory, audit log
   =========================================================== */
let IDB_OK = true;           // flips to false in sandboxed previews where IndexedDB is blocked
const _mem = { deposits: new Map(), kv: new Map(), audit: [], attachments: new Map() };
const DB_NAME = "fdmanager";
const DB_VERSION = 3;
let _db = null;

function openDb() {
  return new Promise((resolve, reject) => {
    if (_db) return resolve(_db);
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = e => {
      const db = e.target.result;
      let st;
      if (!db.objectStoreNames.contains("deposits")) {
        st = db.createObjectStore("deposits", { keyPath: "id" });
        st.createIndex("holder", "holder", { unique: false });
        st.createIndex("bank", "bank", { unique: false });
        st.createIndex("status", "status", { unique: false });
      } else if (e.target.transaction) {
        st = e.target.transaction.objectStore("deposits");
      }
      if (st) {
        if (st.indexNames && typeof st.indexNames.contains === "function") {
          if (st.indexNames.contains("maturity") && typeof st.deleteIndex === "function") st.deleteIndex("maturity");
          if (!st.indexNames.contains("maturityDate")) st.createIndex("maturityDate", "maturityDate", { unique: false });
        } else if (typeof st.createIndex === "function") {
          st.createIndex("maturityDate", "maturityDate", { unique: false });
        }
      }
      if (!db.objectStoreNames.contains("kv")) db.createObjectStore("kv", { keyPath: "k" });
      if (!db.objectStoreNames.contains("audit")) {
        const at = db.createObjectStore("audit", { keyPath: "id", autoIncrement: true });
        at.createIndex("ts", "ts");
      }
      if (!db.objectStoreNames.contains("attachments")) db.createObjectStore("attachments", { keyPath: "id" });
    };
    req.onblocked = () => { reject(new Error("IndexedDB upgrade blocked by another open tab")); };
    req.onsuccess = () => {
      _db = req.result;
      _db.onversionchange = () => { try { if (_db) _db.close(); } catch (e) { } _db = null; };
      _db.onclose = () => { _db = null; };
      resolve(_db);
    };
    req.onerror = () => { IDB_OK = false; reject(req.error || new Error("IndexedDB open failed")); };
  });
}
function tx(store, mode, fn) {
  return openDb().then(db => new Promise((res, rej) => {
    const t = db.transaction(store, mode);
    let out;
    let settled = false;
    const fail = err => { if (!settled) { settled = true; rej(err); } };
    t.oncomplete = () => { if (!settled) { settled = true; res(out); } };
    t.onerror = () => fail(t.error || new Error("IndexedDB transaction failed"));
    t.onabort = () => fail(t.error || new Error("IndexedDB transaction aborted"));
    try {
      const s = t.objectStore(store);
      const r = fn(s);
      if (r && typeof r === "object" && "onsuccess" in r) r.onsuccess = () => { out = r.result; };
    } catch (err) {
      try { if (typeof t.abort === "function") t.abort(); } catch (_) { }
      fail(err);
    }
  }));
}
function txMulti(stores, mode, fn) {
  return openDb().then(db => new Promise((res, rej) => {
    const t = db.transaction(stores, mode);
    let out;
    let settled = false;
    const fail = err => { if (!settled) { settled = true; rej(err); } };
    t.oncomplete = () => { if (!settled) { settled = true; res(out); } };
    t.onerror = () => fail(t.error || new Error("IndexedDB transaction failed"));
    t.onabort = () => fail(t.error || new Error("IndexedDB transaction aborted"));
    try {
      fn(t, v => { out = v; });
    } catch (err) {
      try { if (typeof t.abort === "function") t.abort(); } catch (_) { }
      fail(err);
    }
  }));
}
/** Apply a list of storage operations in ONE transaction (or ONE localStorage write). */
function applyOpsToSnapshot(snap, ops) {
  const deposits = new Map((snap.deposits || []).map(d => [d.id, d]));
  const kv = new Map((snap.kv || []).map(x => [x.k, x.v]));
  const attachments = new Map((snap.attachments || []).map(a => [a.id, a]));
  let audit = (snap.audit || []).slice();
  for (const op of ops) {
    switch (op.type) {
      case "deposits.put": deposits.set(op.value.id, op.value); break;
      case "deposits.putMany": (op.value || []).forEach(d => deposits.set(d.id, d)); break;
      case "deposits.remove": deposits.delete(op.id); break;
      case "deposits.removeMany": (op.ids || []).forEach(id => deposits.delete(id)); break;
      case "deposits.clear": deposits.clear(); break;
      case "kv.set": kv.set(op.key, op.value); break;
      case "kv.clear": kv.clear(); break;
      case "audit.add": audit.push({ ...op.value, id: op.value.id || audit.length + 1 }); break;
      case "audit.clear": audit = []; break;
      case "attachments.put": attachments.set(op.value.id, op.value); break;
      case "attachments.remove": attachments.delete(op.id); break;
      case "attachments.clear": attachments.clear(); break;
      default: throw new Error("Unknown storage operation: " + op.type);
    }
  }
  return {
    v: 2,
    deposits: [...deposits.values()],
    kv: [...kv.entries()].map(([k, v]) => ({ k, v })),
    audit,
    attachments: [...attachments.values()]
  };
}
const Store = {
  all() { return tx("deposits", "readonly", s => s.getAll()); },
  put(dep) { return tx("deposits", "readwrite", s => s.put(dep)); },
  putMany(list) { return tx("deposits", "readwrite", s => { list.forEach(d => s.put(d)); }); },
  remove(id) { return tx("deposits", "readwrite", s => s.delete(id)); },
  removeMany(ids) { return tx("deposits", "readwrite", s => { ids.forEach(id => s.delete(id)); }); },
  clear() { return tx("deposits", "readwrite", s => s.clear()); },
  kvGet(k, dflt) { return tx("kv", "readonly", s => s.get(k)).then(v => (v ? v.v : dflt)); },
  kvSet(k, v) { return tx("kv", "readwrite", s => s.put({ k, v })); },
  kvAll() { return tx("kv", "readonly", s => s.getAll()); },
  async kvClear() { return tx("kv", "readwrite", s => s.clear()); },
  auditAdd(entry) { return tx("audit", "readwrite", s => s.add(entry)); },
  auditAll() { return tx("audit", "readonly", s => s.getAll()); },
  auditClear() { return tx("audit", "readwrite", s => s.clear()); },
  attachPut(a) { return tx("attachments", "readwrite", s => s.put(a)); },
  attachGet(id) { return tx("attachments", "readonly", s => s.get(id)); },
  attachAll() { return tx("attachments", "readonly", s => s.getAll()); },
  attachRemove(id) { return tx("attachments", "readwrite", s => s.delete(id)); },
  commit(ops) {
    return txMulti(["deposits", "kv", "audit", "attachments"], "readwrite", t => {
      const dep = t.objectStore("deposits"), kv = t.objectStore("kv"),
            aud = t.objectStore("audit"), att = t.objectStore("attachments");
      for (const op of ops) {
        switch (op.type) {
          case "deposits.put": dep.put(op.value); break;
          case "deposits.putMany": (op.value || []).forEach(d => dep.put(d)); break;
          case "deposits.remove": dep.delete(op.id); break;
          case "deposits.removeMany": (op.ids || []).forEach(id => dep.delete(id)); break;
          case "deposits.clear": dep.clear(); break;
          case "kv.set": kv.put({ k: op.key, v: op.value }); break;
          case "kv.clear": kv.clear(); break;
          case "audit.add": aud.add(op.value); break;
          case "audit.clear": aud.clear(); break;
          case "attachments.put": att.put(op.value); break;
          case "attachments.remove": att.delete(op.id); break;
          case "attachments.clear": att.clear(); break;
          default: throw new Error("Unknown storage operation: " + op.type);
        }
      }
    });
  }
};

/* ---------------- deposit model ---------------- */
const PAYOUT_FREQ = { monthly: 12, quarterly: 4, halfYearly: 2, yearly: 1, onMaturity: 0, atEnd: 0 };
const PAYOUT_MONTHS = { monthly: 1, quarterly: 3, halfYearly: 6, yearly: 12 };

function normalizeDep(d) {
  d = d && typeof d === "object" ? d : {};
  const principal = +(d.principal || 0), rate = +(d.rate || 0);
  if (!Number.isFinite(principal) || principal < 0) throw new Error("Invalid principal amount");
  if (!Number.isFinite(rate) || rate < 0 || rate > 50) throw new Error("Interest rate must be between 0 and 50%");
  const tdsRaw = d.tdsRate != null && d.tdsRate !== "" ? +d.tdsRate : null;
  if (tdsRaw != null && (!Number.isFinite(tdsRaw) || tdsRaw < 0 || tdsRaw > 100)) throw new Error("TDS rate must be between 0 and 100%");
  const durationValue = d.durationValue != null && d.durationValue !== "" ? +(d.durationValue) : 12;
  if (!Number.isFinite(durationValue) || durationValue <= 0) throw new Error("Invalid duration");
  const durationUnit = ["days", "months", "years"].includes(d.durationUnit) ? d.durationUnit : "months";
  const today = todayBs();
  const suppliedStart = d.startDate != null && d.startDate !== "";
  let startDate = suppliedStart ? cleanBsKey(d.startDate) : null;
  if (suppliedStart && !startDate) throw new Error("Invalid BS start date");
  if (!startDate) startDate = bsKey(today.y, today.m, today.d);
  let maturityDate = cleanBsKey(d.maturityDate);
  if (!maturityDate || diffDaysBs(parseBsKey(startDate), parseBsKey(maturityDate)) <= 0) {
    const m = maturityFromDuration(parseBsKey(startDate), durationValue, durationUnit);
    if (!m || !isValidBs(m.y, m.m, m.d)) {
      throw new Error(`Maturity date is outside the supported BS range (${BS_MIN_YEAR}–${BS_MAX_YEAR})`);
    }
    maturityDate = bsKey(m.y, m.m, m.d);
  }
  const payout = ["monthly", "quarterly", "halfYearly", "yearly", "onMaturity", "atEnd", "cumulative"].includes(d.payout) ? d.payout : "onMaturity";
  const compounding = ["simple", "monthly", "quarterly", "halfYearly", "yearly"].includes(d.compounding) ? d.compounding : "quarterly";
  const status = ["active", "matured", "closed"].includes(d.status) ? d.status : "active";
  const resolution = ["pending", "renewed", "settled"].includes(d.resolution) ? d.resolution : null;
  const certStatus = ["obtained", "notApplicable", "notYet"].includes(d.certStatus) ? d.certStatus : "notYet";
  const certificates = Array.isArray(d.certificates) ? d.certificates.slice(0, 50).map(c => ({
    id: cleanStr(c && c.id, 120), name: cleanStr(c && c.name, 255),
    mime: safeMimeType(c && c.mime), size: Number.isFinite(+(c && c.size)) ? Math.max(0, +(c && c.size)) : 0
  })) : [];
  return {
    id: cleanStr(d.id, 120) || uid(),
    holder: cleanStr(d.holder, 200).trim(),
    bank: cleanStr(d.bank, 200).trim(),
    branch: cleanStr(d.branch, 200).trim(),
    fdNo: cleanStr(d.fdNo, 200).trim(),
    principal, rate,
    startDate, maturityDate, durationValue, durationUnit,
    payout, compounding, tdsRate: tdsRaw,
    holderType: d.holderType === "organization" ? "organization" : "individual",
    certStatus, certNo: cleanStr(d.certNo, 120).trim(), certBs: cleanBsKey(d.certBs),
    status, notes: cleanStr(d.notes, 2000),
    tags: Array.isArray(d.tags) ? d.tags.slice(0, 50).map(x => cleanStr(x, 80)) : [],
    payouts: Array.isArray(d.payouts) ? sanitizeAuxRecords(d.payouts, 500) : [],
    renewOf: cleanStr(d.renewOf, 120) || null,
    resolution, resolvedAt: cleanStr(d.resolvedAt, 60) || null, resolvedBs: cleanBsKey(d.resolvedBs),
    settledAmount: d.settledAmount != null && Number.isFinite(+d.settledAmount) ? +d.settledAmount : null,
    settlementMode: ["cash", "bank", "renew", "partial"].includes(d.settlementMode) ? d.settlementMode : null,
    payoffTds: d.payoffTds != null && Number.isFinite(+d.payoffTds) ? +d.payoffTds : null,
    renewalToId: cleanStr(d.renewalToId, 120) || null,
    renewalOfId: cleanStr(d.renewalOfId || d.renewOf, 120) || null,
    resolutionNote: cleanStr(d.resolutionNote, 1000),
    reminderSnoozedBs: cleanBsKey(d.reminderSnoozedBs),
    certificates,
    source: d.source && typeof d.source === "object" ? {
      app: cleanStr(d.source.app, 80), id: cleanStr(d.source.id, 120),
      profile: cleanStr(d.source.profile, 200), startKind: cleanStr(d.source.startKind, 20)
    } : null,
    createdAt: cleanStr(d.createdAt, 60) || new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
}
function safeNormalizeDep(d, context) {
  try { return normalizeDep(d); }
  catch (err) { toast((context || "Invalid entry") + ": " + err.message, { type: "error" }); return null; }
}
function maturityFromDuration(start, value, unit) {
  if (unit === "days") return addDaysBs(start, value);
  if (unit === "years") return addMonthsBs(start, Math.round(value * 12));
  return addMonthsBs(start, Math.round(value));
}

/* ---------------- tax defaults (editable in Settings) ---------------- */
/* Nepal Income Tax Act — final withholding on FD interest for resident
   individuals is 6% (Finance Act 2080/81); companies are taxed 15%.
   Both are editable in Settings for legacy or special cases. */
const TAX_DEFAULTS = { individual: 6, organization: 15 };
function taxRates() {
  const s = (typeof S !== "undefined" && S.taxRates) || {};
  return {
    individual: s.individual != null && isFinite(s.individual) ? +s.individual : TAX_DEFAULTS.individual,
    organization: s.organization != null && isFinite(s.organization) ? +s.organization : TAX_DEFAULTS.organization
  };
}
function taxRateFor(holderType) {
  const r = taxRates();
  return holderType === "organization" ? r.organization : r.individual;
}
/** the rate actually applied to a deposit: its own override, else its holder type's default */
function effectiveTdsRate(dep) {
  if (!dep) return taxRateFor("individual");
  if (dep.tdsRate != null && dep.tdsRate !== "") return +dep.tdsRate;
  return taxRateFor(dep.holderType);
}

/* ---------------- deposit maths ---------------- */
/**
 * Interest for a deposit, evaluated at a reference BS date.
 * Simple interest is the Nepali banking norm for FDs; if compounding is
 * "simple" and payout cadence is set, interest is still linear on the
 * principal. For cumulative FDs we compound at the payout cadence.
 */
function depositMath(dep, ref) {
  const s = parseBsKey(dep.startDate), m = parseBsKey(dep.maturityDate);
  if (!s || !m) return null;
  let refDate = ref || todayBs();
  if (typeof refDate === "string") refDate = parseBsKey(refDate);
  if (!refDate || !isValidBs(refDate.y, refDate.m, refDate.d))
    throw new TypeError("depositMath: ref must be a BS {y,m,d} object or a canonical BS date key");
  const BASIS = 365;                                  // Nepali banks: actual days / 365
  const totalDays = Math.max(1, diffDaysBs(s, m));
  // interest stops the day the FD matures — days beyond that earn nothing
  const elapsed = clamp(diffDaysBs(s, refDate), 0, totalDays);
  const overdue = Math.max(0, diffDaysBs(m, refDate));  // days sitting after maturity
  const P = dep.principal, r = dep.rate / 100;
  const isMatured = diffDaysBs(m, refDate) >= 0;   // refDate is on/after maturity

  let totalInterest = 0, accrued = 0, perYear = [];
  // Only a cumulative / reinvestment FD compounds. A periodic-payout FD credits
  // the interest to the linked account every month/quarter, so the principal
  // never grows — compounding it would overstate the bank's figures.
  const compounded = dep.payout === "onMaturity" || dep.payout === "atEnd" || dep.payout === "cumulative";

  if (compounded && dep.compounding && dep.compounding !== "simple") {
    const n = dep.compounding === "monthly" ? 12 : dep.compounding === "quarterly" ? 4 : dep.compounding === "halfYearly" ? 2 : 1;
    const years = totalDays / BASIS;
    totalInterest = P * (Math.pow(1 + r / n, n * years) - 1);
    const yearsElapsed = elapsed / BASIS;
    accrued = P * (Math.pow(1 + r / n, n * yearsElapsed) - 1);
    perYear = [{ effective: Math.pow(1 + r / n, n) - 1 }];
  } else {
    totalInterest = P * r * (totalDays / BASIS);
    accrued = P * r * (elapsed / BASIS);
  }
  const tdsRate = dep.tdsRate != null ? dep.tdsRate : taxRateFor(dep.holderType);
  const tds = (totalInterest * tdsRate) / 100;
  // tax is withheld as the interest is credited, so the after-tax figure grows
  // alongside the gross one and is what the depositor actually keeps
  const accruedTds = (accrued * tdsRate) / 100;
  const accruedNet = accrued - accruedTds;
  const tdsRateApplied = tdsRate;
  const n0 = dep.compounding === "monthly" ? 12 : dep.compounding === "quarterly" ? 4 : dep.compounding === "halfYearly" ? 2 : 1;

  return {
    totalDays, elapsed, remaining: Math.max(0, totalDays - elapsed),
    progress: clamp(elapsed / totalDays, 0, 1),
    isMatured, overdue,
    totalInterest, accrued, remainingInterest: Math.max(0, totalInterest - accrued),
    maturityAmount: P + totalInterest,
    tds, tdsRate: tdsRateApplied,
    netInterest: totalInterest - tds,
    accruedTds, accruedNet, netAccruedValue: P + accruedNet,
    netMaturity: P + totalInterest - tds,
    effYield: compounded && dep.compounding !== "simple" && dep.compounding !== "yearly" ? Math.pow(1 + r / n0, n0) - 1 : r,
    perDay: P * r / BASIS,
    basis: BASIS
  };
}
function depStatus(dep) {
  if (dep.status === "closed") return "closed";
  const m = parseBsKey(dep.maturityDate);
  if (m && diffDaysBs(m, todayBs()) >= 0) return "matured";
  return "active";
}
/** true when the FD has matured and still needs a renewed/settled decision */
function isPendingMaturity(dep) {
  if (dep.status === "closed") return false;
  if (dep.resolution) return false;
  const m = parseBsKey(dep.maturityDate);
  return !!m && diffDaysBs(m, todayBs()) >= 0;
}
/** days to maturity: 0 = due today, >0 = days remaining, <0 = overdue/matured days ago */
function daysToMaturity(dep, ref) {
  const m = parseBsKey(dep.maturityDate);
  if (!m) return null;
  return diffDaysBs(ref || todayBs(), m);
}
/**
 * Renewal alert tier for an *active* FD:
 *   normal  > 30 days
 *   blue    ≤ 30 days
 *   red     ≤ 15 days
 *   blink   ≤ 10 days
 *   overdue already matured (and unresolved)
 */
function alertLevel(dep, ref) {
  const d = daysToMaturity(dep, ref);
  if (d == null) return { level: "normal", days: null };
  if (d < 0) return { level: "overdue", days: d };
  if (d <= 10) return { level: "blink", days: d };
  if (d <= 15) return { level: "red", days: d };
  if (d <= 30) return { level: "blue", days: d };
  return { level: "normal", days: d };
}
/** what the user should be nagged about (respects snooze + resolution) */
function needsAttention(dep, ref) {
  const r = ref || todayBs();
  if (dep.status === "closed") return false;
  const snoozed = dep.reminderSnoozedBs ? parseBsKey(dep.reminderSnoozedBs) : null;
  if (snoozed && diffDaysBs(r, snoozed) > 0) return false;
  return true;
}


/** compare two deposit snapshots, return the changed fields (for the audit trail) */
function depDiff(before, after) {
  if (!before && after) return null;
  const out = [];
  const keys = ["holder", "bank", "branch", "fdNo", "principal", "rate", "startDate", "maturityDate",
    "payout", "compounding", "tdsRate", "status", "notes", "resolution", "settledAmount",
    "settlementMode", "resolutionNote"];
  keys.forEach(k => {
    const a = before ? before[k] : null, b = after ? after[k] : null;
    if (String(a == null ? "" : a) !== String(b == null ? "" : b)) out.push({ field: k, from: a, to: b });
  });
  return out.length ? out : null;
}

/* ---------------- durable fallback + atomic commits ---------------- */
/* IndexedDB is primary. A localStorage shadow is kept in sync so a blocked or
   broken IDB connection cannot silently turn future writes into volatile RAM.
   Every destructive workflow uses Store.commit(), i.e. one IDB transaction or
   one localStorage setItem(). If neither durable backend works, writes fail
   loudly instead of pretending to succeed. */
const FALLBACK_KEY = "fdmanager.fallback.v2";
let STORAGE_MODE = "indexeddb"; // api | indexeddb | localStorage | volatile
let STORAGE_SHADOW_WARNING = false;
let FALLBACK_LOADED = false;
let SHADOW_TIMER = null;
const LS = (() => {
  try {
    if (typeof localStorage === "undefined") return null;
    const probe = FALLBACK_KEY + ".probe";
    localStorage.setItem(probe, "1"); localStorage.removeItem(probe);
    return localStorage;
  } catch (e) { return null; }
})();

function emptySnapshot() {
  return { v: 2, updatedAt: 0, dirtyFromFallback: false, attachmentsOmitted: false, deposits: [], kv: [], audit: [], attachments: [] };
}
function storageUnavailable() {
  const e = new Error("No durable storage is available. Export a backup and use a browser profile that allows IndexedDB or localStorage.");
  e.name = "StorageUnavailableError";
  return e;
}
function readFallbackSnapshot() {
  if (!LS) return emptySnapshot();
  try {
    const raw = LS.getItem(FALLBACK_KEY);
    if (!raw) return emptySnapshot();
    const x = JSON.parse(raw);
    if (!x || typeof x !== "object") return emptySnapshot();
    return {
      v: 2,
      updatedAt: Number.isFinite(+x.updatedAt) ? +x.updatedAt : 0,
      dirtyFromFallback: !!x.dirtyFromFallback,
      attachmentsOmitted: !!x.attachmentsOmitted,
      deposits: Array.isArray(x.deposits) ? x.deposits : [],
      kv: Array.isArray(x.kv) ? x.kv : [],
      audit: Array.isArray(x.audit) ? x.audit : [],
      attachments: Array.isArray(x.attachments) ? x.attachments : []
    };
  } catch (e) { return emptySnapshot(); }
}
function writeFallbackSnapshot(snap) {
  if (!LS) throw storageUnavailable();
  try { LS.setItem(FALLBACK_KEY, JSON.stringify(snap)); }
  catch (e) {
    const err = new Error("Local storage fallback is full or unavailable: " + (e && e.message ? e.message : e));
    err.name = "StorageUnavailableError";
    throw err;
  }
}
let FALLBACK_ATTACHMENTS_OMITTED = false;
function loadFallbackIntoMemory() {
  const snap = readFallbackSnapshot();
  _mem.deposits = new Map(snap.deposits.filter(d => d && d.id).map(d => [d.id, d]));
  _mem.kv = new Map(snap.kv.filter(x => x && x.k != null).map(x => [x.k, x.v]));
  _mem.audit = snap.audit.slice();
  _mem.attachments = new Map(snap.attachments.filter(a => a && a.id).map(a => [a.id, a]));
  FALLBACK_ATTACHMENTS_OMITTED = !!snap.attachmentsOmitted;
  FALLBACK_LOADED = true;
}
function commitMem(ops) {
  const snap = applyOpsToSnapshot({
    v: 2,
    deposits: [..._mem.deposits.values()],
    kv: [..._mem.kv.entries()].map(([k, v]) => ({ k, v })),
    audit: _mem.audit.slice(),
    attachments: [..._mem.attachments.values()]
  }, ops);
  snap.updatedAt = Date.now();
  snap.dirtyFromFallback = true;
  snap.attachmentsOmitted = FALLBACK_ATTACHMENTS_OMITTED;
  // Persist first: if localStorage is full/unavailable, in-memory state
  // must remain exactly as it was before this operation.
  writeFallbackSnapshot(snap);
  _mem.deposits = new Map(snap.deposits.filter(d => d && d.id).map(d => [d.id, d]));
  _mem.kv = new Map(snap.kv.filter(x => x && x.k != null).map(x => [x.k, x.v]));
  _mem.audit = snap.audit;
  _mem.attachments = new Map(snap.attachments.filter(a => a && a.id).map(a => [a.id, a]));
  return Promise.resolve();
}

async function syncFallbackFromIDB() {
  if (!LS || STORAGE_MODE !== "indexeddb") return;
  const db = await openDb();
  const snap = await new Promise((res, rej) => {
    const t = db.transaction(["deposits", "kv", "audit", "attachments"], "readonly");
    const out = emptySnapshot();
    const r1 = t.objectStore("deposits").getAll(); r1.onsuccess = () => out.deposits = r1.result;
    const r2 = t.objectStore("kv").getAll(); r2.onsuccess = () => out.kv = r2.result;
    const r3 = t.objectStore("audit").getAll(); r3.onsuccess = () => out.audit = r3.result;
    const r4 = t.objectStore("attachments").getAll(); r4.onsuccess = () => out.attachments = r4.result;
    t.oncomplete = () => res(out);
    t.onerror = () => rej(t.error);
    t.onabort = () => rej(t.error || new Error("IndexedDB snapshot aborted"));
  });
  snap.updatedAt = Date.now();
  snap.dirtyFromFallback = false;
  snap.attachmentsOmitted = false;
  try {
    writeFallbackSnapshot(snap);
    STORAGE_SHADOW_WARNING = false;
  } catch (err) {
    // If large certificate blobs exceed the ~5 MB localStorage quota, keep
    // deposits/kv/audit mirrored without attachments and mark the shadow partial.
    if (snap.attachments && snap.attachments.length) {
      const compact = { ...snap, attachments: [], attachmentsOmitted: true };
      try {
        writeFallbackSnapshot(compact);
        STORAGE_SHADOW_WARNING = true;
        return;
      } catch (_) { /* fall through to throw */ }
    }
    throw err;
  }
}
/**
 * Restore offline edits written during a localStorage-fallback session back
 * into IndexedDB before overwriting the shadow copy.
 */
async function recoverFallbackIntoIDB() {
  if (!LS || STORAGE_MODE !== "indexeddb") return false;
  const snap = readFallbackSnapshot();
  if (!snap.dirtyFromFallback) return false;
  const ops = [
    { type: "deposits.clear" },
    { type: "deposits.putMany", value: snap.deposits },
    { type: "kv.clear" },
    ...snap.kv.map(x => ({ type: "kv.set", key: x.k, value: x.v })),
    { type: "audit.clear" },
    ...snap.audit.map(x => ({ type: "audit.add", value: x }))
  ];
  if (!snap.attachmentsOmitted) {
    ops.push({ type: "attachments.clear" });
    snap.attachments.forEach(a => ops.push({ type: "attachments.put", value: a }));
  } else {
    snap.attachments.forEach(a => ops.push({ type: "attachments.put", value: a }));
  }
  await real.commit(ops);
  await syncFallbackFromIDB().catch(() => {
    STORAGE_SHADOW_WARNING = true;
    try { writeFallbackSnapshot({ ...snap, dirtyFromFallback: false }); } catch (_) { }
  });
  return true;
}
function isStorageBackendError(err) {
  if (!err) return true;
  const name = err.name || "";
  const msg = String(err.message || "");
  if (["ConstraintError", "DataCloneError", "DataError", "SyntaxError", "TypeError", "RangeError"].includes(name)) return false;
  if (msg.startsWith("Unknown storage operation")) return false;
  return true;
}
function scheduleShadowSync() {
  if (!LS || STORAGE_MODE !== "indexeddb" || typeof setTimeout === "undefined") return;
  clearTimeout(SHADOW_TIMER);
  SHADOW_TIMER = setTimeout(() => {
    syncFallbackFromIDB().catch(err => {
      STORAGE_SHADOW_WARNING = true;
      console.warn("Could not refresh the localStorage shadow", err);
    });
  }, 80);
}
function activateFallback(err) {
  console.warn("IndexedDB unavailable; switching to durable fallback", err);
  IDB_OK = false;
  if (!FALLBACK_LOADED) loadFallbackIntoMemory();
  STORAGE_MODE = LS ? "localStorage" : "volatile";
  if (typeof S !== "undefined") S.storageMode = STORAGE_MODE;
  if (typeof toast === "function") {
    toast(STORAGE_MODE === "localStorage"
      ? "IndexedDB unavailable — using localStorage fallback. Export a backup."
      : "No durable storage available — changes cannot be saved. Export a backup.",
      { type: "error", duration: 9000 });
  }
}
if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
  window.addEventListener("unhandledrejection", e => {
    if (!e || !e.reason) return;
    e.preventDefault();
    if (typeof toast === "function") {
      toast(e.reason.name === "StorageUnavailableError" ? e.reason.message : "Operation failed: " + (e.reason.message || e.reason), { type: "error", duration: 9000 });
    }
  });
  window.addEventListener("error", e => {
    if (e && e.message && typeof toast === "function") toast("Error: " + e.message, { type: "error", duration: 9000 });
  });
}

const real = { ...Store };
const WRITE_METHODS = new Set(["put", "putMany", "remove", "removeMany", "clear", "kvSet", "kvClear", "auditAdd", "auditClear", "attachPut", "attachRemove", "commit"]);
const mem = {
  all: () => [..._mem.deposits.values()],
  put: d => commitMem([{ type: "deposits.put", value: d }]),
  putMany: l => commitMem([{ type: "deposits.putMany", value: l }]),
  remove: id => commitMem([{ type: "deposits.remove", id }]),
  removeMany: ids => commitMem([{ type: "deposits.removeMany", ids }]),
  clear: () => commitMem([{ type: "deposits.clear" }]),
  kvGet: (k, dflt) => (_mem.kv.has(k) ? _mem.kv.get(k) : dflt),
  kvSet: (k, v) => commitMem([{ type: "kv.set", key: k, value: v }]),
  kvAll: () => [..._mem.kv.entries()].map(([k, v]) => ({ k, v })),
  kvClear: () => commitMem([{ type: "kv.clear" }]),
  auditAdd: e => commitMem([{ type: "audit.add", value: e }]),
  auditAll: () => _mem.audit.slice(),
  auditClear: () => commitMem([{ type: "audit.clear" }]),
  attachPut: a => commitMem([{ type: "attachments.put", value: a }]),
  attachGet: id => _mem.attachments.get(id),
  attachAll: () => [..._mem.attachments.values()],
  attachRemove: id => commitMem([{ type: "attachments.remove", id }]),
  commit: ops => commitMem(ops)
};

const API_TOKEN_KEY = "fdmanager.apiToken";
const API_NOT_FOUND = Symbol("apiNotFound");
function getApiBase() {
  try {
    if (typeof document === "undefined" || typeof document.querySelector !== "function") return "";
    const meta = document.querySelector('meta[name="fd-api-base"]');
    const raw = meta && typeof meta.getAttribute === "function" ? String(meta.getAttribute("content") || "").trim() : "";
    if (!/^\/(?!\/)/.test(raw)) return "";
    return raw.length > 1 ? raw.replace(/\/+$/, "") : raw;
  } catch (e) { return ""; }
}
function getApiToken() {
  try { return typeof sessionStorage !== "undefined" ? (sessionStorage.getItem(API_TOKEN_KEY) || "") : ""; }
  catch (e) { return ""; }
}
function setApiToken(tok) {
  try {
    if (typeof sessionStorage === "undefined") return;
    if (tok) sessionStorage.setItem(API_TOKEN_KEY, String(tok));
    else sessionStorage.removeItem(API_TOKEN_KEY);
  } catch (e) { /* ignore restricted sessionStorage */ }
}
async function apiRequest(method, path, body, opts = {}) {
  const base = getApiBase();
  if (!base) throw new Error("API backend is not configured");
  if (typeof fetch !== "function") throw new Error("Fetch API is unavailable");
  const headers = { Accept: "application/json" };
  const tok = getApiToken();
  if (tok) headers.Authorization = "Bearer " + tok;
  const init = { method, headers, credentials: "same-origin" };
  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
    init.body = JSON.stringify(body);
  }
  let timer = null;
  if (typeof AbortController === "function" && opts.timeoutMs !== 0) {
    const ctrl = new AbortController();
    init.signal = ctrl.signal;
    timer = setTimeout(() => ctrl.abort(), opts.timeoutMs || 15000);
  }
  try {
    const res = await fetch(base + path, init);
    if (res.status === 404 && opts.allow404) return API_NOT_FOUND;
    const ct = (res.headers && typeof res.headers.get === "function" && res.headers.get("content-type")) || "";
    const data = ct.toLowerCase().includes("application/json") ? await res.json() : null;
    if (!res.ok) {
      const err = new Error(data && data.detail ? String(data.detail) : `Server error (${res.status})`);
      err.status = res.status;
      throw err;
    }
    return data;
  } finally {
    if (timer) clearTimeout(timer);
  }
}
async function promptApiToken() {
  for (let attempt = 0; attempt < 5; attempt++) {
    const val = await promptDialog({
      title: LANG === "ne" ? "API टोकन आवश्यक" : "API token required",
      label: LANG === "ne" ? "सर्भर पहुँच टोकन राख्नुहोस्" : "Enter backend API token",
      hint: "FD_API_TOKEN",
      type: "password",
      confirmText: LANG === "ne" ? "जडान गर्नुहोस्" : "Connect"
    });
    if (val === null) return false;
    setApiToken(val.trim());
    try {
      await apiRequest("GET", "/kv/prefs", undefined, { allow404: true, timeoutMs: 5000 });
      return true;
    } catch (err) {
      setApiToken("");
      if (typeof toast === "function") {
        toast(err && err.status === 401
          ? (LANG === "ne" ? "गलत API टोकन" : "Invalid API token")
          : (err && err.message ? err.message : "Connection failed"), { type: "error" });
      }
    }
  }
  return false;
}
const apiStore = {
  all: () => apiRequest("GET", "/deposits"),
  put: d => apiRequest("PUT", "/deposits/" + encodeURIComponent(d.id), d),
  putMany: l => apiRequest("POST", "/deposits/bulk", { deposits: l || [] }),
  remove: id => apiRequest("DELETE", "/deposits/" + encodeURIComponent(id), undefined, { allow404: true }),
  removeMany: ids => apiRequest("POST", "/deposits/bulk-delete", { ids: ids || [] }),
  clear: () => apiRequest("DELETE", "/deposits"),
  kvGet: async (k, dflt) => {
    const out = await apiRequest("GET", "/kv/" + encodeURIComponent(k), undefined, { allow404: true });
    return out === API_NOT_FOUND ? dflt : out.v;
  },
  kvSet: (k, v) => apiRequest("PUT", "/kv/" + encodeURIComponent(k), { v }),
  kvAll: () => apiRequest("GET", "/kv"),
  kvClear: () => apiRequest("DELETE", "/kv"),
  auditAdd: e => apiRequest("POST", "/audit", e || {}),
  auditAll: () => apiRequest("GET", "/audit"),
  auditClear: () => apiRequest("DELETE", "/audit"),
  attachPut: a => apiRequest("PUT", "/attachments/" + encodeURIComponent(a.id), a),
  attachGet: async id => {
    const out = await apiRequest("GET", "/attachments/" + encodeURIComponent(id), undefined, { allow404: true });
    return out === API_NOT_FOUND ? undefined : out;
  },
  attachAll: () => apiRequest("GET", "/attachments"),
  attachRemove: id => apiRequest("DELETE", "/attachments/" + encodeURIComponent(id), undefined, { allow404: true }),
  commit: ops => apiRequest("POST", "/store/commit", { ops: ops || [] }),
  bootstrap: () => apiRequest("GET", "/store/bootstrap?auditLimit=50", undefined, { timeoutMs: 8000 })
};

Object.keys(real).forEach(name => {
  if (typeof real[name] !== "function") return;
  Store[name] = async (...args) => {
    if (STORAGE_MODE === "api") return apiStore[name](...args);
    if (STORAGE_MODE === "indexeddb") {
      try {
        const out = await real[name](...args);
        if (WRITE_METHODS.has(name)) scheduleShadowSync();
        return out;
      } catch (err) {
        if (!isStorageBackendError(err)) throw err;
        // Refresh the shadow from the last readable IDB state before switching,
        // unless the shadow already holds unmerged fallback edits.
        if (!readFallbackSnapshot().dirtyFromFallback) {
          try { await syncFallbackFromIDB(); } catch (e) { console.warn("Shadow refresh failed", e); }
        }
        activateFallback(err);
      }
    }
    if (STORAGE_MODE === "localStorage") return mem[name](...args);
    throw storageUnavailable();
  };
});

/* ===========================================================
   App core — state, shell, router, dashboard, deposits
   =========================================================== */
const BANKS = [
  "Nepal Bank Ltd", "Rastriya Banijya Bank", "Nabil Bank", "Standard Chartered Bank Nepal",
  "Himalayan Bank", "Everest Bank", "Nepal Investment Mega Bank", "Nepal SBI Bank",
  "Kumari Bank", "Laxmi Sunrise Bank", "Siddhartha Bank", "Global IME Bank",
  "Prabhu Bank", "Citizens Bank International", "Prime Commercial Bank", "Sanima Bank",
  "Machhapuchhre Bank", "NMB Bank", "Bank of Kathmandu", "NIC Asia Bank",
  "Citizen Investment Trust", "Employees Provident Fund", "Karmachari Sanchaya Kosh",
  "Nepal Cooperative", "Jyoti Bikas Bank", "Muktinath Bikas Bank", "Kamana Sewa Bikas Bank",
  "Garima Bikas Bank", "Shine Resunga Development Bank", "Manushi Laghubitta"
];

const S = {
  deps: [],
  view: "dashboard",
  q: "",
  fStatus: "all",
  fBank: "",
  fYear: "",
  sort: "maturity",
  sel: new Set(),
  lang: "ne",
  num: "ne",
  accent: "indigo",
  pinHash: null,
  pinSalt: null,
  pinLen: 0,
  pinAuth: null,
  pinEnabled: false,
  autoLockMin: 0,
  memory: null,
  lastExport: null,
  audit: [],
  calc: defaultFdInterestState(),
  calcHub: {
    activeTool: "fdInterest", emi: defaultEmiInput(),
    sip: defaultSipInput(), goal: defaultGoalInput(), selectedScenarioId: null
  },
  calcScenarios: [],
  interestRuns: [],
  calMonth: null,
  receipts: [], loans: [], rateQuotes: [], tdsCerts: [], trash: [],
  brand: {}, aiBench: null,
  taxRates: { ...TAX_DEFAULTS },
  storageMode: "indexeddb",
  pinKdf: "legacy",
  ready: false
};

const ACCENTS = {
  indigo: { p: "#5B45E0", p2: "#8B6DF5", grad: "linear-gradient(135deg,#5B45E0,#9B6DF3)" },
  teal: { p: "#0E9F8E", p2: "#35C7A7", grad: "linear-gradient(135deg,#0E9F8E,#3ED0A9)" },
  rose: { p: "#D6336C", p2: "#F06595", grad: "linear-gradient(135deg,#D6336C,#F783AC)" },
  amber: { p: "#B5651D", p2: "#E8A33D", grad: "linear-gradient(135deg,#C46A1E,#F0A93F)" },
  sky: { p: "#1C6FD6", p2: "#4DABF7", grad: "linear-gradient(135deg,#1C6FD6,#4DABF7)" }
};

/* ---------------- derived data ---------------- */
function enriched() {
  const ref = todayBs();
  return S.deps.map(d => {
    const m = depositMath(d, ref);
    return {
      ...d, _status: depStatus(d), _math: m,
      _start: parseBsKey(d.startDate), _mat: parseBsKey(d.maturityDate),
      _tdsRate: effectiveTdsRate(d),
      _cert: certState(d)
    };
  });
}
function filtered() {
  let list = enriched();
  const q = S.q.trim().toLowerCase();
  if (q) list = list.filter(d =>
    (d.holder || "").toLowerCase().includes(q) ||
    (d.bank || "").toLowerCase().includes(q) ||
    (d.fdNo || "").toLowerCase().includes(q) ||
    (d.branch || "").toLowerCase().includes(q) ||
    (d.notes || "").toLowerCase().includes(q));
  if (S.fStatus !== "all") list = list.filter(d => d._status === S.fStatus);
  if (S.fBank) list = list.filter(d => d.bank === S.fBank);
  if (S.fYear) list = list.filter(d => d._mat && (d._mat.y + (d._mat.m >= 4 ? 0 : -1)) === +S.fYear);
  const cmp = {
    maturity: (a, b) => (a.maturityDate || "").localeCompare(b.maturityDate || ""),
    amount: (a, b) => b.principal - a.principal,
    rate: (a, b) => b.rate - a.rate,
    holder: (a, b) => (a.holder || "").localeCompare(b.holder || ""),
    recent: (a, b) => (b.createdAt || "").localeCompare(a.createdAt || "")
  }[S.sort] || (() => 0);
  return list.sort(cmp);
}
function totals(list) {
  const o = { principal: 0, accrued: 0, accruedTds: 0, accruedNet: 0, maturity: 0, activeCount: 0, maturingSoon: 0, matured: 0, lifetime: 0, tds: 0, rateSum: 0, rateCount: 0, thisMonth: 0 };
  list.forEach(d => {
    if (d._status === "closed") return;
    o.principal += d.principal;
    if (d._math) {
      o.accrued += d._math.accrued;
      o.accruedTds += d._math.accruedTds || 0;
      o.accruedNet += d._math.accruedNet != null ? d._math.accruedNet : d._math.accrued;
      o.maturity += d._math.maturityAmount;
      o.tds += d._math.tds;
      if (d._status === "matured") o.lifetime += d._math.totalInterest;
      else o.lifetime += d._math.accrued;
      if (d._status === "matured") o.matured++;
      else {
        o.activeCount++;
        if (d._math.remaining <= 90) o.maturingSoon++;
        const t = todayBs();
        if (d._mat && d._mat.y === t.y && d._mat.m === t.m) o.thisMonth++;
      }
      o.rateSum += (+d.rate || 0) * (+d.principal || 0); o.rateCount++;
    }
  });
  o.avgRate = o.principal > 0 ? o.rateSum / o.principal : 0;
  return o;
}

/* ---------------- shell ---------------- */
const NAV = [
  { id: "dashboard", icon: "◈", g: "portfolio" },
  { id: "deposits", icon: "▤", g: "portfolio" },
  { id: "maturity", icon: "⚑", g: "portfolio" },
  { id: "ladder", icon: "▦", g: "portfolio" },
  { id: "cashflow", icon: "📈", g: "portfolio" },
  { id: "reconcile", icon: "₨", g: "audit" },
  { id: "variance", icon: "≠", g: "audit" },
  { id: "tds", icon: "%", g: "audit" },
  { id: "certs", icon: "📄", g: "audit" },
  { id: "auditlog", icon: "🕘", g: "audit" },
  { id: "calculator", icon: "÷", g: "tools" },
  { id: "interestrun", icon: "∑", g: "tools" },
  { id: "rates", icon: "⚑", g: "tools" },
  { id: "loans", icon: "🏦", g: "tools" },
  { id: "calendar", icon: "▦", g: "tools" },
  { id: "reports", icon: "◔", g: "tools" },
  { id: "trash", icon: "🗑", g: "data" },
  { id: "settings", icon: "⚙", g: "data" }
];
/** today formatted the way the current language wants it */
function todayLabel(style) {
  const t0 = todayBs();
  if (style === "both") return LANG === "ne" ? formatBs(t0.y, t0.m, t0.d, "ne-long") : formatBs(t0.y, t0.m, t0.d, "long");
  return formatBs(t0.y, t0.m, t0.d, LANG === "ne" ? "ne-long" : "long");
}
function navLabel(id) {
  if (id === "interestrun") return t("interestRun");
  if (id === "maturity") return t("maturity");
  const extra = {
    reconcile: L3("ब्याज मिलान", "Reconciliation"),
    variance: L3("फरक जाँच", "Variance"),
    tds: L3("टीडीएस प्रमाणपत्र", "TDS certificates"),
    certs: L3("प्रमाणपत्र अवस्था", "Certificate register"),
    auditlog: L3("लेखापरीक्षण लग", "Audit trail"),
    ladder: L3("सीढी योजना", "Ladder plan"),
    cashflow: L3("नगद प्रवाह", "Cashflow"),
    rates: L3("दर ट्र्याकर", "Rate tracker"),
    loans: L3("धितो ऋण", "Loans / OD"),
    trash: L3("रद्दी टोकरी", "Recycle bin")
  };
  if (extra[id]) return extra[id];
  return t(id === "deposits" ? "deposits" : id === "calculator" ? "calculators" : id === "calendar" ? "calendar" : id === "reports" ? "reports" : id === "settings" ? "settings" : "dashboard");
}

function renderShell() {
  if (!ACCENTS[S.accent]) S.accent = "indigo";
  document.documentElement.style.setProperty("--p", ACCENTS[S.accent].p);
  document.documentElement.style.setProperty("--p2", ACCENTS[S.accent].p2);
  document.documentElement.style.setProperty("--grad", ACCENTS[S.accent].grad);
  const tb = todayBs();
  $("#app").innerHTML = `
  <aside class="side" id="side">
    <div class="brand">
      <div class="brand-mark">FD</div>
      <div class="brand-txt"><b>${t("app")}</b><span>${t("tagline")}</span></div>
      <button class="side-close icon-btn" id="sideCloseBtn" aria-label="${L3("मेनु बन्द गर्नुहोस्", "Close menu")}">×</button>
    </div>
    <div class="side-scroll">
    <nav class="nav">
      ${NAV.map((n, i) => {
        const prev = i ? NAV[i - 1].g : null;
        const head = prev !== n.g ? `<div class="nav-group">${({ portfolio: L3("पोर्टफोलियो", "Portfolio"), audit: L3("लेखापरीक्षण", "Audit"), tools: L3("उपकरण", "Tools"), data: L3("डाटा", "Data") })[n.g] || ""}</div>` : "";
        return head + `<button class="nav-item" data-nav="${esc(n.id)}"><span class="nav-ico">${n.icon}</span><span class="nav-label">${navLabel(n.id)}</span></button>`;
      }).join("")}
    </nav>
    <div class="side-foot">
      <div class="side-today">
        <span class="dot"></span>
        <div><b>${formatBs(tb.y, tb.m, tb.d, "ne")}</b><small>${formatBs(tb.y, tb.m, tb.d, "long")}</small></div>
      </div>
      <div class="dev">${t("developedBy")} <b>Santosh Phuyal</b></div>
    </div>
    </div>
  </aside>
  <div class="main">
    <header class="topbar">
      <button class="icon-btn only-mobile" id="menuBtn" aria-label="${L3("मेनु", "Menu")}" aria-expanded="false" aria-controls="side">☰</button>
      <div class="topbar-title"><h1 id="viewTitle"></h1><p class="muted sm" id="viewSub"></p></div>
      <div class="topbar-actions">
        <button class="icon-btn" id="langBtn" title="${t("language")}">${S.lang === "ne" ? "अ/A" : "A/अ"}</button>
        <button class="btn primary sm" id="newFdBtn"><span class="plus">+</span><span class="btn-label">${t("addFD")}</span></button>
      </div>
    </header>
    <main id="view" class="view"></main>
    <nav class="tabbar" id="tabbar">
      ${["dashboard", "deposits", "maturity", "reconcile", "reports", "settings"].map(id => {
        const n = NAV.find(x => x.id === id);
        const short = { reconcile: L3("मिलान", "Recon"), reports: t("reports") }[n.id] || navLabel(n.id);
        return `<button class="tab" data-nav="${esc(n.id)}"><span class="tab-ico">${n.icon}</span><span>${short}</span></button>`;
      }).join("")}
    </nav>
  </div>
  <div id="scrim" class="scrim"></div>`;

  $$("[data-nav]").forEach(b => b.onclick = () => { closeSide(); go(b.dataset.nav); });
  $("#menuBtn").onclick = () => setSide(!$("#side").classList.contains("open"));
  $("#sideCloseBtn").onclick = closeSide;
  $("#scrim").onclick = closeSide;
  setSide(false);
  $("#newFdBtn").onclick = () => openDepositForm();
  $("#langBtn").onclick = () => {
    S.lang = S.lang === "ne" ? "en" : "ne";
    S.num = S.lang === "ne" ? "ne" : "en";
    applyLang(); persistPrefs(); renderShell(); render();
  };
}
/** keep the pending-maturity counters on the nav + tab bar in sync */
function updateBadges() {
  const pend = maturityRegister().filter(d => d._pending).length;
  $$(".nav-badge").forEach(el => el.remove());
  $$(".tab-badge").forEach(el => el.remove());
  if (!pend) return;
  const navBtn = $('.nav-item[data-nav="maturity"]');
  if (navBtn) navBtn.insertAdjacentHTML("beforeend", `<i class="nav-badge">${fmtNum(pend)}</i>`);
  const tabIco = $('.tab[data-nav="maturity"] .tab-ico');
  if (tabIco) tabIco.insertAdjacentHTML("beforeend", `<i class="tab-badge">${fmtNum(pend)}</i>`);
}
let sideHistoryOpen = false;
let sidePendingBack = 0;
function applySide(open) {
  const side = $("#side"), scrim = $("#scrim"), menu = $("#menuBtn");
  if (side) side.classList.toggle("open", !!open);
  if (scrim) scrim.classList.toggle("show", !!open);
  document.body.classList.toggle("drawer-open", !!open);
  if (menu) menu.setAttribute("aria-expanded", String(!!open));
}
function setSide(open) {
  applySide(open);
  const hist = window.history;
  if (open && !sideHistoryOpen && hist && typeof hist.pushState === "function") {
    try { hist.pushState({ fdDrawer: true }, ""); sideHistoryOpen = true; }
    catch (e) { sideHistoryOpen = false; }
  } else if (!open && sideHistoryOpen) {
    sideHistoryOpen = false;
    if (hist && typeof hist.back === "function") {
      sidePendingBack++;
      try { hist.back(); } catch (e) { sidePendingBack = Math.max(0, sidePendingBack - 1); }
    }
  }
}
function closeSide() { setSide(false); }
window.addEventListener("popstate", () => {
  if (modalPendingBack > 0) { modalPendingBack--; return; }
  if (sidePendingBack > 0) { sidePendingBack--; return; }
  if (Modal.isOpen() && Modal._historyOpen) { Modal.close(false, true); return; }
  if (sideHistoryOpen) { sideHistoryOpen = false; applySide(false); }
});

function go(view) {
  S.view = view; S.sel.clear();
  render();
  const v = $("#view"); if (v) v.scrollTop = 0;
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function render() {
  const titles = {
    dashboard: ["dashboard", () => todayLabel()],
    deposits: ["deposits", () => `${S.deps.length} ${t("fdCount")}`],
    calculator: ["calculators", () => activeCalculatorSubtitle()],
    interestrun: ["interestrun", () => (LANG === "ne" ? "सबै निक्षेपको ब्याज एकैचोटि" : "interest across all FDs at once")],
    maturity: ["maturity", () => {
      const pn = maturityRegister().filter(d => d._pending).length;
      return LANG === "ne" ? `${toNeDigits(pn)} निर्णय बाँकी · लेखापरीक्षण दर्ता` : `${pn} pending · audit register`;
    }],
    reconcile: ["reconcile", () => L3("अपेक्षित ब्याज र प्राप्ति", "expected vs received interest")],
    variance: ["variance", () => L3("भुक्तानी फरक", "settlement variance")],
    tds: ["tds", () => L3("प्रमाणपत्र मिलान", "certificate reconciliation")],
    certs: ["certs", () => L3("कुन निक्षेपको प्रमाणपत्र आयो", "which certificates you hold")],
    auditlog: ["auditlog", () => L3("परिवर्तनको विस्तृत अभिलेख", "every change, with before → after")],
    ladder: ["ladder", () => L3("परिपक्वता र पुनर्लगानी", "maturities & reinvestment")],
    cashflow: ["cashflow", () => L3("आगामी ब्याज र परिपक्वता", "upcoming interest & maturities")],
    rates: ["rates", () => L3("बजार दर", "market rate quotes")],
    loans: ["loans", () => L3("निक्षेप धितोमा लिएको ऋण", "borrowing against deposits")],
    trash: ["trash", () => L3("मेटाइएका निक्षेप", "deleted deposits")],
    calendar: ["calendar", () => todayLabel()],
    reports: ["reports", () => t("export") + " · " + t("pdf")],
    settings: ["settings", () => t("offlineReady")]
  };
  const [tk, sub] = titles[S.view] || ["dashboard", () => ""];
  $("#viewTitle").textContent = navLabel(S.view);
  $("#viewSub").textContent = sub();
  $$(".nav-item,.tab").forEach(b => b.classList.toggle("active", b.dataset.nav === S.view));
  updateBadges();
  const view = $("#view");
  ({ dashboard: renderDashboard, deposits: renderDeposits, calculator: renderCalculator,
     interestrun: renderInterestRun, maturity: renderMaturity, calendar: renderCalendar,
     reports: renderReports, settings: renderSettings, reconcile: renderReconcile,
     variance: renderVariance, tds: renderTds, auditlog: renderAuditLog, ladder: renderLadder,
     rates: renderRates, loans: renderLoans, trash: renderTrash, certs: renderCerts,
     cashflow: renderCashflow }[S.view] || renderDashboard)(view);
}

/* ---------------- small UI builders ---------------- */
function statCard({ label, value, sub, tone = "", icon = "", spark = null }) {
  return `<div class="stat ${tone}">
    <div class="stat-top"><span class="stat-label">${esc(label)}</span><span class="stat-ico">${icon}</span></div>
    <div class="stat-value">${value}</div>
    ${sub ? `<div class="stat-sub">${sub}</div>` : ""}
    ${spark || ""}
  </div>`;
}
function statusChip(st) {
  const map = { active: ["active", "सक्रिय / Active"], matured: ["matured", "परिपक्व / Matured"], closed: ["closed", "बन्द / Closed"] };
  const [cls, label] = map[st] || map.active;
  return `<span class="chip ${cls}"><i></i>${label.split(" / ")[S.lang === "ne" ? 0 : 1]}</span>`;
}
function progressBar(p, tone = "") {
  return `<div class="pbar ${tone}"><span style="width:${(p * 100).toFixed(1)}%"></span></div>`;
}
function emptyState(title, hint, cta) {
  return `<div class="empty">
    <div class="empty-art">
      <svg viewBox="0 0 120 120" width="110" height="110"><defs><linearGradient id="eg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--p)"/><stop offset="1" stop-color="var(--p2)"/></linearGradient></defs>
        <rect x="18" y="30" width="84" height="62" rx="12" fill="url(#eg)" opacity=".12"/>
        <rect x="26" y="42" width="68" height="40" rx="8" fill="url(#eg)" opacity=".22"/>
        <path d="M34 72 L48 58 L60 66 L86 44" stroke="url(#eg)" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="86" cy="44" r="4" fill="var(--p)"/>
      </svg>
    </div>
    <h3>${esc(title)}</h3><p class="muted">${esc(hint)}</p>
    ${cta ? `<div class="empty-cta">${cta}</div>` : ""}
  </div>`;
}

/* ---------------- dashboard ---------------- */
function renderDashboard(view) {
  const list = enriched();
  const T = totals(list);
  const tb = todayBs();
  if (!S.deps.length) {
    view.innerHTML = `<div class="hero">
      <div class="hero-grad"></div>
      <div class="hero-body">
        <p class="hero-kicker">${todayLabel()}</p>
        <h2>${t("app")} — ${t("tagline")}</h2>
        <p class="hero-sub">${t("offlineReady")}</p>
        <div class="hero-actions">
          <button class="btn on-grad" data-act="quick"><span class="plus">+</span> ${t("quickEntry")}</button>
          <button class="btn ghost on-grad" data-act="full">${t("addFD")}</button>
          <button class="btn ghost on-grad" data-act="smart">✨ ${t("smartEntry")}</button>
        </div>
      </div>
    </div>
    ${emptyState(t("noDeposits"), t("emptyHint"), `<button class="btn primary" data-act="quick">${t("quickEntry")}</button>`)}`;
    bindDashActions(view);
    wireAlertStrip(view);
    return;
  }
  const upcoming = list.filter(d => d._status === "active" && d._math && d._math.remaining <= 120).sort((a, b) => a.maturityDate.localeCompare(b.maturityDate)).slice(0, 5);
  const thisMonth = list.filter(d => d._status === "active" && d._mat && d._mat.y === tb.y && d._mat.m === tb.m);
  const thisMonthSum = thisMonth.reduce((a, d) => a + d.principal, 0);
  const byBank = {};
  list.forEach(d => { if (d.bank) byBank[d.bank] = (byBank[d.bank] || 0) + (d._math ? (d._math.accruedNet != null ? d._math.accruedNet : d._math.accrued) : 0); });
  const bankRows = Object.entries(byBank).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const maxBank = Math.max(1, ...bankRows.map(r => r[1]));

  view.innerHTML = `
  <div class="hero compact">
    <div class="hero-grad"></div>
    <div class="hero-body">
      <div class="hero-row">
        <div>
          <p class="hero-kicker">${t("totalPrincipal")}</p>
          <div class="hero-amount">${fmtMoney(T.principal, 0)}</div>
          <p class="hero-sub">${todayLabel()} · ${T.activeCount} ${t("activeFDs")}</p>
        </div>
        <div class="hero-side">
          <div class="hero-mini"><span>${L3("अर्जित ब्याज (करपछि)", "accrued, after tax")}</span><b>${fmtMoney(T.accruedNet, 0)}</b>
            <small class="hero-mini-sub">${L3("कुल", "gross")} ${fmtMoneyShort(T.accrued)} · TDS ${fmtMoneyShort(T.accruedTds)}</small></div>
          <div class="hero-mini"><span>${t("maturityValue")}</span><b>${fmtMoney(T.maturity, 0)}</b></div>
        </div>
      </div>
      <div class="hero-actions">
        <button class="btn on-grad" data-act="quick"><span class="plus">+</span> ${t("quickEntry")}</button>
        <button class="btn ghost on-grad" data-act="smart">✨ ${t("smartEntry")}</button>
        <button class="btn ghost on-grad" data-act="calc">${t("calculators")}</button>
        <button class="btn ghost on-grad" data-act="run">∑ ${t("interestRun")}</button>
      </div>
    </div>
  </div>

  ${alertStripHtml()}
  ${maturedBanner()}
  ${nextPayoutCard()}
  ${quarterInterestCard()}

  <div class="grid stats">
    ${statCard({ label: t("activeFDs"), value: fmtNum(T.activeCount), sub: `${t("avgRate")} ${fmtNum(T.avgRate, 2)}%`, icon: "▤" })}
    ${statCard({ label: L3("अर्जित ब्याज (करपछि)", "Accrued, after tax"), value: fmtMoneyShort(T.accruedNet), sub: `${L3("कुल", "gross")} ${fmtMoneyShort(T.accrued)} − TDS ${fmtMoneyShort(T.accruedTds)}`, icon: "↗", tone: "tone-green" })}
    ${statCard({ label: t("next90"), value: fmtNum(T.maturingSoon), sub: `${t("thisMonthMaturity")}: ${fmtNum(thisMonth.length)}`, icon: "⏳", tone: "tone-amber" })}
    ${statCard({ label: t("estTax"), value: fmtMoneyShort(T.tds), sub: t("maturityNote"), icon: "%", tone: "tone-rose" })}
    ${certStatTile()}
  </div>

  <div class="cols">
    <section class="card">
      <div class="card-head"><h3>${t("upcoming")}</h3><button class="link" data-act="allDep">${t("deposits")} →</button></div>
      ${upcoming.length ? `<div class="upcoming">${upcoming.map(d => `
        <div class="up-item" data-open="${esc(d.id)}">
          <div class="up-date"><b>${toNeDigits(d._mat.d)}</b><span>${bsMonthName(d._mat.m, true)}</span><i>${toNeDigits(d._mat.y)}</i></div>
          <div class="up-main">
            <div class="up-name">${esc(d.holder)} <span class="muted">· ${esc(d.bank || "—")}</span></div>
            <div class="up-meta">${fmtMoney(d.principal, 0)} @ ${fmtNum(d.rate, 2)}% · ${t("dueIn")} <b>${daysWord(d._math.remaining)}</b></div>
          </div>
          <div class="up-val">${fmtMoneyShort(d._math.maturityAmount)}</div>
        </div>`).join("")}</div>`
      : `<p class="muted pad">${t("noResults")}</p>`}
    </section>

    <section class="card">
      <div class="card-head"><h3>${t("holderChart")}</h3></div>
      ${bankRows.length ? bankRows.map(([b, v]) => `
        <div class="bar-row">
          <div class="bar-top"><span>${esc(b)}</span><b>${fmtMoneyShort(v)}</b></div>
          ${progressBar(v / maxBank, "soft")}
        </div>`).join("") : `<p class="muted pad">—</p>`}
      <div class="divider"></div>
      <div class="mini-grid">
        <div><span class="muted sm">${t("thisMonthMaturity")}</span><b>${fmtNum(thisMonth.length)} <small class="muted">FD</small></b><small>${fmtMoney(thisMonthSum, 0)}</small></div>
        <div><span class="muted sm">${t("lifetimeInterest")}</span><b>${fmtMoneyShort(T.lifetime)}</b><small>${t("est")||"est."}</small></div>
      </div>
    </section>
  </div>

  ${dashCashflowCard()}

  ${auditStripHtml()}

  <section class="card ai-card-wrap">
    <div class="card-head"><h3>✨ ${t("insights")} <span class="chip soft">${LANG === "ne" ? "एआई विश्लेषण" : "AI analysis"}</span></h3>
      <button class="link" data-act="matAll">${t("maturity")} →</button></div>
    <div id="dashInsights" class="ai-host pad-x"></div>
  </section>

  <section class="card">
    <div class="card-head"><h3>${t("deposits")}</h3>
      <div class="row-gap">
        <button class="btn ghost sm" data-act="bulk">${t("bulkEdit")}</button>
        <button class="btn ghost sm" data-act="allDep">${t("all")}</button>
      </div>
    </div>
    <div class="dep-list" id="dashList">
      ${list.slice(0, 6).map(d => depRow(d, false)).join("")}
    </div>
  </section>`;
  bindDashActions(view);
  bindDepRows(view);
  wireAlertStrip(view);
  wireCertAlert(view);
  wireQuarterInterest(view);
  wireDashCashflow(view);
  wireAuditStrip(view);
  if ($("#dashInsights", view)) renderInsights($("#dashInsights", view), { limit: 3 });
}
function bindDashActions(view) {
  $$("[data-act]", view).forEach(b => b.onclick = e => {
    e.stopPropagation();
    const a = b.dataset.act;
    if (a === "quick") openQuickEntry();
    if (a === "full") openDepositForm();
    if (a === "smart") openSmartEntry();
    if (a === "calc") go("calculator");
    if (a === "run") go("interestrun");
    if (a === "matAll") go("maturity");
    if (a === "certAll") go("certs");
    if (a === "cashflow") go("cashflow");
    if (a === "recon") go("reconcile");
    if (a === "recv") { openReceiptForm(b.dataset.id); return; }
    if (a === "viewfd") { openDepositView(b.dataset.id); return; }
    if (a === "allDep") { S.fStatus = "all"; go("deposits"); }
    if (a === "bulk") { go("deposits"); toast("Select the deposits you want to change, then tap " + t("bulkEdit")); }
  });
}

/* ---------------- deposit row ---------------- */
function depRow(d, selectable) {
  const m = d._math || {};
  const st = d._status;
  return `<div class="dep-row ${selectable && S.sel.has(d.id) ? "sel" : ""}" data-id="${esc(d.id)}">
    ${selectable ? `<label class="cbx"><input type="checkbox" data-sel="${esc(d.id)}" ${S.sel.has(d.id) ? "checked" : ""}><span></span></label>` : ""}
    <div class="dep-avatar">${esc((d.holder || "?").trim().charAt(0).toUpperCase())}</div>
    <div class="dep-main">
      <div class="dep-title">${esc(d.holder)} ${alertBadge(d)}</div>
      <div class="dep-sub">${esc(d.bank || "—")}${d.branch ? " · " + esc(d.branch) : ""}${d.fdNo ? " · #" + esc(d.fdNo) : ""}</div>
      <div class="dep-meta">
        <span>${fmtMoney(d.principal, 0)}</span><span class="sep">·</span>
        <span>${fmtNum(d.rate, 2)}%</span><span class="sep">·</span>
        <span class="meta-dates">${fmtBsShort(d._start)} → ${fmtBsShort(d._mat)}</span>
      </div>
      ${st === "active" && m.progress != null ? progressBar(m.progress) : ""}
    </div>
    <div class="dep-right">
      <div class="dep-amt">${fmtMoney(m.maturityAmount || d.principal, 0)}</div>
      <div class="dep-int ${st === "matured" ? "green" : ""}">+${fmtMoneyShort(m.accruedNet != null ? m.accruedNet : (m.accrued || 0))} ${t("interest")}</div>
      <div class="dep-when">
        <span class="dw-date">${fmtBsShort(d._mat)}</span>
        <span class="dw-due">${st === "active" ? (m.remaining === 0 ? t("today") : daysWord(m.remaining) + " " + t("dueIn")) : st === "matured" ? t("matured") : t("closed")}</span>
      </div>
    </div>
  </div>`;
}
function fmtBsShort(o) { return o ? o.y + "-" + String(o.m).padStart(2, "0") + "-" + String(o.d).padStart(2, "0") : "—"; }
function bindDepRows(view) {
  $$(".dep-row", view).forEach(r => {
    r.onclick = e => {
      if (e.target.closest("[data-sel]") || e.target.closest(".cbx")) return;
      openDepositView(r.dataset.id);
    };
  });
  $$("[data-sel]", view).forEach(cb => cb.onchange = () => {
    const id = cb.dataset.sel;
    cb.checked ? S.sel.add(id) : S.sel.delete(id);
    cb.closest(".dep-row").classList.toggle("sel", cb.checked);
    updateBulkBar();
  });
}

/* ---------------- deposits view ---------------- */
function renderDeposits(view) {
  const list = filtered();
  const banks = [...new Set(enriched().map(d => d.bank).filter(Boolean))].sort();
  const years = [...new Set(enriched().map(d => d._mat && (d._mat.y + (d._mat.m >= 4 ? 0 : -1))).filter(Boolean))].sort((a, b) => a - b);
  const T = totals(filtered());
  view.innerHTML = `
  <div class="toolbar">
    <div class="search-wrap">
      <span class="search-ico">⌕</span>
      <input id="qInput" class="search" type="search" placeholder="${t("search")}" value="${esc(S.q)}" autocomplete="off">
      ${S.q ? `<button class="clear-q" id="clearQ">✕</button>` : ""}
    </div>
    <div class="toolbar-actions">
      <button class="btn ghost sm" data-f="quick">⚡ ${t("quickEntry")}</button>
      <button class="btn ghost sm" data-f="smart">✨ ${t("smartEntry")}</button>
      <button class="btn ghost sm" data-f="more">⋯ ${t("more")}</button>
    </div>
  </div>
  <div class="chips-row" id="filterChips">
    ${[["all", t("all")], ["active", t("active")], ["matured", t("matured")], ["closed", t("closed")]].map(([k, l]) =>
      `<button class="pill ${S.fStatus === k ? "on" : ""}" data-st="${k}">${l}</button>`).join("")}
    <select class="select sm" id="fBank"><option value="">${t("institution")}: ${t("all")}</option>${banks.map(b => `<option ${S.fBank === b ? "selected" : ""}>${esc(b)}</option>`).join("")}</select>
    <select class="select sm" id="fYear"><option value="">FY: ${t("all")}</option>${years.map(y => `<option value="${y}" ${S.fYear == y ? "selected" : ""}>${y}/${String((y + 1) % 100).padStart(2, "0")}</option>`).join("")}</select>
    <select class="select sm" id="fSort">
      ${[["maturity", "Maturity ↑"], ["amount", "Amount ↓"], ["rate", "Rate ↓"], ["holder", "Name A-Z"], ["recent", "Recently added"]].map(([k, l]) =>
        `<option value="${k}" ${S.sort === k ? "selected" : ""}>${l}</option>`).join("")}
    </select>
    ${(S.q || S.fStatus !== "all" || S.fBank || S.fYear) ? `<button class="pill ghost" id="clearFilters">✕ ${t("clearFilters")}</button>` : ""}
  </div>
  ${alertStripHtml()}
  <div class="sum-strip">
    <div><span>${t("totalPrincipal")}</span><b>${fmtMoney(T.principal, 0)}</b></div>
    <div><span>${L3("अर्जित (करपछि)", "accrued after tax")}</span><b>${fmtMoney(T.accruedNet, 0)}</b></div>
    <div><span>${t("maturityValue")}</span><b>${fmtMoney(T.maturity, 0)}</b></div>
    <div><span>${t("showing")}</span><b>${fmtNum(list.length)} ${t("of")} ${fmtNum(S.deps.length)}</b></div>
  </div>
  <div class="list-head">
    ${list.length ? `<label class="cbx"><input type="checkbox" id="selAll"><span></span></label><span class="muted sm">${t("selectAll")}</span>` : ""}
    <div class="spacer"></div>
    <button class="btn ghost sm" data-f="bulk">${t("bulkEdit")}</button>
  </div>
  <div class="dep-list selectable" id="depList">
    ${list.length ? list.map(d => depRow(d, true)).join("") : emptyState(t("noResults"), t("emptyHint"), `<button class="btn primary" data-f="quick">${t("quickEntry")}</button>`)}
  </div>
  <div id="bulkBar"></div>`;

  const q = $("#qInput");
  q.oninput = debounce(e => { S.q = e.target.value; render(); const n = $("#qInput"); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } }, 220);
  if ($("#clearQ")) $("#clearQ").onclick = () => { S.q = ""; render(); };
  $$("#filterChips .pill[data-st]").forEach(b => b.onclick = () => { S.fStatus = b.dataset.st; S.sel.clear(); render(); });
  $("#fBank").onchange = e => { S.fBank = e.target.value; render(); };
  $("#fYear").onchange = e => { S.fYear = e.target.value; render(); };
  $("#fSort").onchange = e => { S.sort = e.target.value; render(); };
  if ($("#clearFilters")) $("#clearFilters").onclick = () => { S.q = ""; S.fStatus = "all"; S.fBank = ""; S.fYear = ""; render(); };
  if ($("#selAll")) $("#selAll").onchange = e => {
    S.sel.clear();
    if (e.target.checked) list.forEach(d => S.sel.add(d.id));
    render();
  };
  $$("[data-f]", view).forEach(b => b.onclick = e => {
    e.stopPropagation();
    const a = b.dataset.f;
    if (a === "quick") openQuickEntry();
    if (a === "smart") openSmartEntry();
    if (a === "bulk") openBulkEdit();
    if (a === "more") openMoreMenu();
  });
  bindDepRows(view);
  wireAlertStrip(view);
  updateBulkBar();
}

function updateBulkBar() {
  const host = $("#bulkBar");
  if (!host) return;
  $$(".dep-row", host.parentNode).forEach(r => r.classList.toggle("sel", S.sel.has(r.dataset.id)));
  const n = S.sel.size;
  if (!n) { host.innerHTML = ""; return; }
  host.innerHTML = `<div class="bulk-bar">
    <span class="bulk-count">${fmtNum(n)} ${t("selected")}</span>
    <button class="btn ghost sm" data-b="edit">✎ ${t("bulkEdit")}</button>
    <button class="btn ghost sm" data-b="export">⤓ ${t("export")}</button>
    <button class="btn danger sm" data-b="del">🗑 ${t("bulkDelete")}</button>
    <button class="btn ghost sm icon-only" data-b="clear">✕</button>
  </div>`;
  $$("[data-b]", host).forEach(b => b.onclick = async () => {
    const a = b.dataset.b;
    if (a === "clear") { S.sel.clear(); render(); return; }
    if (a === "edit") { openBulkEdit(); return; }
    if (a === "export") { exportSelection(); return; }
    if (a === "del") {
      const ok = await confirmDialog({
        title: t("bulkDelete"), danger: true, confirmText: t("delete"),
        message: `${fmtNum(n)} ${t("fdCount")} ${t("delete")}? ${t("confirmTyping") || "This cannot be undone."}`
      });
      if (!ok) return;
      const ids = [...S.sel];
      await trashDeps(ids, "bulk");
      S.sel.clear();
      undoToast(ids.length, ids);
      render();
    }
  });
}

function openMoreMenu() {
  const wrap = Modal.open(`
    <div class="menu-grid">
      <button class="menu-item" data-m="xlsx"><span>▩</span>${t("excel")} (.xlsx)</button>
      <button class="menu-item" data-m="csv"><span>▤</span>${t("csv")}</button>
      <button class="menu-item" data-m="pdf"><span>⎙</span>${t("pdf")} / ${t("print")}</button>
      <button class="menu-item" data-m="backup"><span>⤓</span>${t("backup")}</button>
      <button class="menu-item" data-m="restore"><span>⤒</span>${t("restore")}</button>
      <button class="menu-item" data-m="bulk"><span>✎</span>${t("bulkEdit")}</button>
      <button class="menu-item" data-m="smart"><span>✨</span>${t("smartEntry")}</button>
      <button class="menu-item" data-m="audit"><span>🕘</span>${t("audit")}</button>
      <button class="menu-item" data-m="importOther"><span>⤓</span>${t("importBackup")}</button>
      <button class="menu-item" data-m="run"><span>∑</span>${t("interestRun")}</button>
      <button class="menu-item" data-m="ics"><span>📅</span>${L3("क्यालेन्डर (.ics)", "Calendar (.ics)")}</button>
      <button class="menu-item" data-m="enc"><span>🔐</span>${L3("इन्क्रिप्टेड ब्याकअप", "Encrypted backup")}</button>
      <button class="menu-item" data-m="neg"><span>🤝</span>${L3("वार्ता प्याक", "Negotiation pack")}</button>
      <button class="menu-item" data-m="bulkRenew"><span>↻</span>${L3("सामूहिक नवीकरण", "Bulk renew")}</button>
      <button class="menu-item" data-m="break"><span>✂</span>${L3("अग्रिम भुक्तानी", "Break FD")}</button>
    </div>`, { title: t("more"), size: "sm", sheet: true });
  $$("[data-m]", wrap).forEach(b => b.onclick = () => {
    Modal.close();
    const m = b.dataset.m;
    setTimeout(() => {
      if (m === "xlsx") exportExcel(); if (m === "csv") exportCsv();
      if (m === "pdf") exportPdfList(); if (m === "backup") backupJson();
      if (m === "restore") restoreJson(); if (m === "bulk") openBulkEdit();
      if (m === "smart") openSmartEntry(); if (m === "audit") go("auditlog");
      if (m === "importOther") importBackupFlow(); if (m === "run") go("interestrun");
      if (m === "ics") exportIcs("both"); if (m === "enc") encryptedBackup();
      if (m === "neg") openNegotiation(); if (m === "bulkRenew") openBulkRenew();
      if (m === "break") openPremature();
    }, 120);
  });
}

/* ===========================================================
   Forms: BS date picker, full form, quick entry, smart entry,
   detail sheet, bulk edit, renew
   =========================================================== */

/* ---------------- BS date picker (overlay — never destroys the form behind it) ---------------- */
const AD_MONTHS_PICK = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const AD_WEEK_PICK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
function openBsPicker(initial, onPick, opts) {
  // `initial` is always a BS {y,m,d}; the picker can display either calendar —
  // onPick receives { cal: "bs"|"ad", y, m, d } in whichever calendar was shown
  let cal = (opts && opts.ad) ? "ad" : "bs";
  const toCur = () => {
    if (cal === "bs") return initial && isValidBs(initial.y, initial.m, initial.d) ? { ...initial } : todayBs();
    if (initial && isValidBs(initial.y, initial.m, initial.d)) {
      const a = bsToAd(initial.y, initial.m, initial.d);
      if (a) return { y: a.getUTCFullYear(), m: a.getUTCMonth() + 1, d: a.getUTCDate() };
    }
    return todayAdObj();
  };
  let cur = toCur();
  const tdy = todayBs();
  const overlay = document.createElement("div");
  overlay.className = "picker-overlay";
  const close = () => { overlay.classList.remove("in"); setTimeout(() => overlay.remove(), 180); };

  const dim = (y, m) => cal === "ad" ? new Date(Date.UTC(y, m, 0)).getUTCDate() : bsMonthDays(y, m);
  const wkday = (y, m, d) => cal === "ad" ? new Date(Date.UTC(y, m - 1, d)).getUTCDay() : bsWeekday(y, m, d);
  const minY = () => cal === "ad" ? 1990 : BS_MIN_YEAR;
  const maxY = () => cal === "ad" ? 2100 : BS_MAX_YEAR;
  const otherCal = () => {
    // returns the same instant expressed in the OTHER calendar, flagged .ad
    if (cal === "bs") {
      const a = bsToAd(cur.y, cur.m, cur.d);
      return a ? { y: a.getUTCFullYear(), m: a.getUTCMonth() + 1, d: a.getUTCDate(), ad: true } : null;
    }
    const b = adToBs(new Date(Date.UTC(cur.y, cur.m - 1, cur.d)));
    return b ? { y: b.y, m: b.m, d: b.d, ad: false } : null;
  };
  const curLabel = () => {
    const o = otherCal();
    if (!o) return "";
    return o.ad ? formatAd(new Date(Date.UTC(o.y, o.m - 1, o.d))) + " AD" : formatBs(o.y, o.m, o.d, "long") + " BS";
  };
  const parseInCal = s => cal === "bs" ? parseLooseBs(s) : parseLooseAd(s);
  const keyInCal = o => cal === "bs" ? bsKey(o.y, o.m, o.d) : formatAd(new Date(Date.UTC(o.y, o.m - 1, o.d)));

  const paint = () => {
    const first = wkday(cur.y, cur.m, 1);
    const nDays = dim(cur.y, cur.m);
    const cells = [];
    for (let i = 0; i < first; i++) cells.push(`<span class="cal-cell empty"></span>`);
    for (let d = 1; d <= nDays; d++) {
      const isToday = cal === "bs"
        ? (tdy.y === cur.y && tdy.m === cur.m && tdy.d === d)
        : (() => { const a = todayAdObj(); return a.y === cur.y && a.m === cur.m && a.d === d; })();
      const isSel = initial && (() => {
        if (cal === "bs") return initial.y === cur.y && initial.m === cur.m && initial.d === d;
        const a = bsToAd(initial.y, initial.m, initial.d);
        return a && a.getUTCFullYear() === cur.y && a.getUTCMonth() + 1 === cur.m && a.getUTCDate() === d;
      })();
      cells.push(`<button type="button" class="cal-cell ${isToday ? "today" : ""} ${isSel ? "sel" : ""}" data-d="${d}">${cal === "bs" ? toNeDigits(d) : d}</button>`);
    }
    const y0 = Math.max(minY(), cur.y - 8), y1 = Math.min(maxY(), cur.y + 8);
    const years = []; for (let y = y0; y <= y1; y++) years.push(y);
    const monthNames = cal === "bs" ? BS_MONTHS_NE : AD_MONTHS_PICK;
    const monthNamesEn = cal === "bs" ? BS_MONTHS_EN : AD_MONTHS_PICK;
    overlay.innerHTML = `
      <div class="picker-backdrop"></div>
      <div class="picker-sheet" role="dialog" aria-label="${cal === "bs" ? "BS" : "AD"} date picker">
        <div class="picker-grab"></div>
        <div class="cal-head">
          <button type="button" class="icon-btn" data-nav="-1">‹</button>
          <div class="cal-title"><b>${monthNames[cur.m - 1]} ${toNeDigits(cur.y)}</b><small>${monthNamesEn[cur.m - 1]} ${cur.y} · ${nDays} days · <span class="cal-other">${curLabel()}</span></small></div>
          <button type="button" class="icon-btn" data-nav="1">›</button>
        </div>
        <div class="picker-input-row">
          <button type="button" class="btn ghost sm cal-flip" id="pkFlip">${cal === "bs" ? "AD" : "BS"}</button>
          <input class="input" id="pkTxt" inputmode="numeric" value="${keyInCal(cur)}" placeholder="${cal === "bs" ? "2082-08-23" : "2026-08-23"}">
          <button type="button" class="btn ghost sm" id="pkGo">↵</button>
        </div>
        <div class="cal-selects">
          <select id="calM">${monthNames.map((n, i) => `<option value="${i + 1}" ${cur.m === i + 1 ? "selected" : ""}>${n} · ${monthNamesEn[i]}</option>`).join("")}</select>
          <select id="calY">${years.map(y => `<option value="${y}" ${cur.y === y ? "selected" : ""}>${y}</option>`).join("")}</select>
        </div>
        <div class="cal-week">${AD_WEEK_PICK.map((d, i) => `<span class="${i === 6 ? "sat" : ""}">${d}</span>`).join("")}</div>
        <div class="cal-grid">${cells.join("")}</div>
        <div class="cal-foot">
          <button type="button" class="btn ghost sm" data-today>${t("today")}</button>
          <button type="button" class="btn ghost sm" data-cancel>${t("cancel")}</button>
        </div>
      </div>`;
    wirePicker();
  };

  const move = delta => {
    let y = cur.y, m = cur.m + delta;
    while (m > 12) { m -= 12; y++; }
    while (m < 1) { m += 12; y--; }
    if (y < minY() || y > maxY()) return;
    cur = { y, m, d: Math.min(cur.d, dim(y, m)) };
    paint();
  };
  const flip = () => {
    const o = otherCal();
    if (!o) return;
    cur = { y: o.y, m: o.m, d: o.d }; cal = cal === "bs" ? "ad" : "bs";
    paint();
  };

  const wirePicker = () => {
    overlay.querySelectorAll("[data-nav]").forEach(b => b.onclick = () => move(+b.dataset.nav));
    overlay.querySelector("#calM").onchange = e => { cur.m = +e.target.value; cur.d = Math.min(cur.d, dim(cur.y, cur.m)); paint(); };
    overlay.querySelector("#calY").onchange = e => { cur.y = +e.target.value; cur.d = Math.min(cur.d, dim(cur.y, cur.m)); paint(); };
    overlay.querySelector("#pkFlip").onclick = flip;
    overlay.querySelector("[data-today]").onclick = () => {
      if (cal === "bs") onPick({ cal, ...todayBs() });
      else { const a = todayAdObj(); onPick({ cal, ...a }); }
      close();
    };
    overlay.querySelector("[data-cancel]").onclick = close;
    overlay.querySelector(".picker-backdrop").onclick = close;
    overlay.querySelectorAll(".cal-cell[data-d]").forEach(b => b.onclick = () => { onPick({ cal, y: cur.y, m: cur.m, d: +b.dataset.d }); close(); });
    overlay.querySelector("#pkGo").onclick = () => {
      const o = parseInCal(overlay.querySelector("#pkTxt").value);
      if (o) { onPick({ cal, ...o }); close(); } else { const i = overlay.querySelector("#pkTxt"); i.classList.add("invalid"); i.focus(); }
    };
    overlay.querySelector("#pkTxt").addEventListener("keydown", e => {
      if (e.key === "Enter") { e.preventDefault(); overlay.querySelector("#pkGo").click(); }
    });
  };

  paint();
  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add("in"));
  // NOTE: no local "esc" helper here — that name is reserved for the HTML escaper
  const onEsc = e => { if (e.key === "Escape") { document.removeEventListener("keydown", onEsc); close(); } };
  document.addEventListener("keydown", onEsc);
}

/** Renders a BS date field (text + picker) */
function bsFieldHtml(id, key, label) {
  const o = parseBsKey(key);
  return `<div class="field">
    <label>${label}</label>
    <div class="input-group">
      <input id="${id}" class="input bs-date" value="${o ? bsKey(o.y, o.m, o.d) : ""}" inputmode="numeric" placeholder="2082-08-23" autocomplete="off">
      <button type="button" class="icon-btn in-group cal-toggle" data-cal="${id}" title="BS / AD">BS</button>
      <button type="button" class="icon-btn in-group" data-pick="${id}">▦</button>
    </div>
    <small class="hint" id="${id}_hint">${o ? formatBs(o.y, o.m, o.d, "ne-long") + " · " + formatBs(o.y, o.m, o.d, "long") + " · " + formatAd(bsToAd(o.y, o.m, o.d)) + " AD" : ""}</small>
  </div>`;
}
/** display string for a BS date in the AD (Gregorian) calendar */
function adInputOf(o) { const a = o && bsToAd(o.y, o.m, o.d); return a ? formatAd(a) : ""; }
/** parse whatever is in the input right now → BS {y,m,d} or null */
function readBsInput(inp, mode) {
  if (mode === "ad") {
    const a = parseLooseAd(inp.value);
    if (!a) return null;
    return adToBs(new Date(Date.UTC(a.y, a.m - 1, a.d)));
  }
  return parseLooseBs(inp.value);
}
/** write a BS {y,m,d} into the input in the given display mode */
function writeBsInput(inp, mode, o) {
  inp.value = o ? (mode === "ad" ? adInputOf(o) : bsKey(o.y, o.m, o.d)) : "";
}
function wireBsField(root, id, onChange) {
  const inp = $("#" + id, root);
  const hint = $("#" + id + "_hint", root);
  const tog = $(`[data-cal="${id}"]`, root);
  const st = { mode: "bs" };
  const paint = o => {
    if (!hint) return;
    if (!o) { hint.textContent = ""; return; }
    const ad = adInputOf(o);
    hint.textContent = st.mode === "ad"
      ? `${ad} AD · ${formatBs(o.y, o.m, o.d, "long")} BS`
      : formatBs(o.y, o.m, o.d, "ne-long") + " · " + formatBs(o.y, o.m, o.d, "long") + " · " + ad + " AD";
  };
  const sync = () => {
    const o = readBsInput(inp, st.mode);
    if (o) {
      writeBsInput(inp, st.mode, o);
      inp.classList.remove("invalid");
      paint(o);
      onChange && onChange(o);
    } else if (inp.value.trim()) {
      inp.classList.add("invalid");
      if (hint) hint.textContent = st.mode === "ad" ? "⚠ AD 1943–2199 · use 2026-08-23" : "⚠ BS 2000–2199 मात्र · use 2082-08-23";
    } else if (hint) hint.textContent = "";
  };
  inp.addEventListener("blur", sync);
  inp.addEventListener("input", debounce(sync, 700));
  if (tog) tog.onclick = () => {
    st.mode = st.mode === "bs" ? "ad" : "bs";
    tog.textContent = st.mode.toUpperCase();
    const cur = readBsInput(inp, st.mode === "ad" ? "bs" : "ad"); // parse with the OLD mode first
    if (cur) writeBsInput(inp, st.mode, cur);
    sync();
  };
  const pb = $(`[data-pick="${id}"]`, root);
  if (pb) pb.onclick = () => {
    const cur = readBsInput(inp, st.mode) || (st.mode === "ad" ? adToBs(new Date(Date.UTC(todayAdObj().y, todayAdObj().m - 1, todayAdObj().d))) : todayBs());
    openBsPicker(cur, o => {
      // picker may return either calendar — normalise to BS, display in field mode
      const b = o.cal === "ad" ? adToBs(new Date(Date.UTC(o.y, o.m - 1, o.d))) : { y: o.y, m: o.m, d: o.d };
      if (b) { writeBsInput(inp, st.mode, b); sync(); }
    }, { ad: st.mode === "ad" });
  };
  return { get: () => readBsInput(inp, st.mode), set: k => { const o = parseBsKey(k); writeBsInput(inp, st.mode, o); sync(); } };
}
/** canonical "2082-08-23" key for a wired bsField, or null when empty/invalid */
function bsFieldKey(f) { const o = f && f.get && f.get(); return o ? bsKey(o.y, o.m, o.d) : null; }

/* ---------------- full deposit form ---------------- */
const DURATION_PRESETS = [
  { label: "3 मि", v: 3, u: "months" }, { label: "6 मि", v: 6, u: "months" },
  { label: "1 वर्ष", v: 1, u: "years" }, { label: "2 वर्ष", v: 2, u: "years" },
  { label: "3 वर्ष", v: 3, u: "years" }, { label: "5 वर्ष", v: 5, u: "years" }
];

function openDepositForm(existing) {
  const mem = S.memory || {};
  const base = existing || {
    holder: "", bank: mem.bank || "", branch: mem.branch || "", fdNo: "",
    principal: mem.principal || "", rate: mem.rate || "", startDate: bsKey(todayBs().y, todayBs().m, todayBs().d),
    durationValue: mem.durationValue || 1, durationUnit: mem.durationUnit || "years",
    payout: mem.payout || "onMaturity", compounding: mem.compounding || "quarterly",
    tdsRate: null, notes: "",
    holderType: mem.holderType || "individual",
    certStatus: "notYet", certNo: "", certBs: null
  };
  // tdsOverride = the user typed a rate that differs from the type default
  let tdsOverride = base.tdsRate != null && +base.tdsRate !== taxRateFor(base.holderType);
  const isEdit = !!existing;
  const html = `
  <form id="depForm" class="form" autocomplete="off">
    <div class="field-row">
      <div class="field grow">
        <label>${t("holder")} *</label>
        <input id="fHolder" class="input" value="${esc(base.holder)}" placeholder="जस्तै: राम बहादुर श्रेष्ठ" required list="holderList">
        <datalist id="holderList">${[...new Set(S.deps.map(d => d.holder))].map(h => `<option value="${esc(h)}">`).join("")}</datalist>
      </div>
    </div>
    <div class="holder-type">
      <label class="type-box ${base.holderType === "individual" ? "on" : ""}" data-type="individual">
        <input type="checkbox" id="fTypeInd" ${base.holderType === "individual" ? "checked" : ""}>
        <span class="tb-ico">👤</span>
        <span class="tb-txt"><b>${LANG === "ne" ? "व्यक्तिगत" : "Individual"}</b><small>${LANG === "ne" ? "टीडीएस" : "TDS"} ${fmtNum(taxRates().individual, 2)}%</small></span>
      </label>
      <label class="type-box ${base.holderType === "organization" ? "on" : ""}" data-type="organization">
        <input type="checkbox" id="fTypeOrg" ${base.holderType === "organization" ? "checked" : ""}>
        <span class="tb-ico">🏢</span>
        <span class="tb-txt"><b>${LANG === "ne" ? "संस्था" : "Organisation"}</b><small>${LANG === "ne" ? "टीडीएस" : "TDS"} ${fmtNum(taxRates().organization, 2)}%</small></span>
      </label>
    </div>
    <div class="field-row">
      <div class="field grow">
        <label>${t("bank")}</label>
        <input id="fBank" class="input" value="${esc(base.bank)}" list="bankList" placeholder="बैंक छान्नुहोस्…">
        <datalist id="bankList">${BANKS.map(b => `<option value="${esc(b)}">`).join("")}</datalist>
      </div>
      <div class="field">
        <label>${t("branch")}</label>
        <input id="fBranch" class="input" value="${esc(base.branch)}" placeholder="काठमाडौं">
      </div>
    </div>
    <div class="field-row">
      <div class="field">
        <label>${t("fdNo")}</label>
        <input id="fFdNo" class="input" value="${esc(base.fdNo)}" placeholder="FD-00123">
      </div>
      <div class="field">
        <label>${t("status")}</label>
        <select id="fStatus" class="input">${[["active", t("active")], ["matured", t("matured")], ["closed", t("closed")]].map(([k, l]) => `<option value="${k}" ${base.status === k ? "selected" : ""}>${l}</option>`).join("")}</select>
      </div>
    </div>
    <div class="field-row">
      <div class="field">
        <label>${t("principal")} *</label>
        <input id="fPrincipal" class="input amt" inputmode="decimal" value="${base.principal || ""}" placeholder="1,00,000">
      </div>
      <div class="field">
        <label>${t("rate")}</label>
        <input id="fRate" class="input" inputmode="decimal" value="${base.rate || ""}" placeholder="10.5">
      </div>
    </div>
    <div class="quick-amounts" data-target="fPrincipal">
      ${[50000, 100000, 500000, 1000000, 2500000].map(v => `<button type="button" class="q-amt" data-v="${v}">${fmtMoneyShort(v)}</button>`).join("")}
    </div>
    <div class="field-row">
      ${bsFieldHtml("fStart", base.startDate, t("start"))}
      <div class="field">
        <label>${t("duration")}</label>
        <div class="input-group">
          <input id="fDurVal" class="input" inputmode="numeric" value="${base.durationValue}">
          <select id="fDurUnit" class="input sm-select">
            <option value="months" ${base.durationUnit === "months" ? "selected" : ""}>महिना</option>
            <option value="years" ${base.durationUnit === "years" ? "selected" : ""}>वर्ष</option>
            <option value="days" ${base.durationUnit === "days" ? "selected" : ""}>दिन</option>
          </select>
        </div>
        <div class="quick-amounts small">${DURATION_PRESETS.map(p => `<button type="button" class="q-amt" data-dur="${p.v}" data-unit="${p.u}">${p.label}</button>`).join("")}</div>
      </div>
    </div>
    ${bsFieldHtml("fMat", base.maturityDate || "", t("maturity") + " (auto)")}
    <div class="field-row">
      <div class="field">
        <label>${t("payout")}</label>
        <select id="fPayout" class="input">
          ${[["onMaturity", t("atEnd")], ["monthly", t("monthly")], ["quarterly", t("quarterly")], ["halfYearly", t("halfYearly")], ["yearly", t("yearly")]].map(([k, l]) => `<option value="${k}" ${base.payout === k ? "selected" : ""}>${l}</option>`).join("")}
        </select>
      </div>
      <div class="field">
        <label>${t("compounding")}</label>
        <select id="fComp" class="input">
          ${[["simple", t("simple")], ["quarterly", t("quarterly")], ["monthly", t("monthly")], ["halfYearly", t("halfYearly")], ["yearly", t("yearly")]].map(([k, l]) => `<option value="${k}" ${base.compounding === k ? "selected" : ""}>${l}</option>`).join("")}
        </select>
      </div>
    </div>
    <div class="field-row">
      <div class="field">
        <label>${LANG === "ne" ? "टीडीएस %" : "TDS %"} <span class="auto-tag" id="tdsAuto"></span></label>
        <input id="fTds" class="input" inputmode="decimal" value="${base.tdsRate != null ? base.tdsRate : taxRateFor(base.holderType)}">
        <small class="hint" id="tdsHint"></small>
      </div>
      <div class="field">
        <label>📄 ${LANG === "ne" ? "प्रमाणपत्र" : "Certificate"}</label>
        <select id="fCert" class="input">
          ${Object.entries(CERT_STATES).map(([k, v]) => `<option value="${k}" ${base.certStatus === k ? "selected" : ""}>${v.ico} ${LANG === "ne" ? v.ne : v.en}</option>`).join("")}
        </select>
      </div>
    </div>
    <div class="field-row" id="certDetail" ${base.certStatus === "obtained" ? "" : "hidden"}>
      <div class="field"><label>${LANG === "ne" ? "प्रमाणपत्र नं." : "Certificate no."}</label>
        <input id="fCertNo" class="input" value="${esc(base.certNo || "")}" placeholder="TDS/2083/0142"></div>
      <div class="field"><label>${LANG === "ne" ? "प्राप्त मिति (वि.सं.)" : "Received (BS)"}</label>
        ${bsFieldHtml("fCertBs", base.certBs || todayKey(), "")}</div>
    </div>
    <div class="field"><label>${t("notes")}</label>
      <textarea id="fNotes" class="input" rows="2" placeholder="थप विवरण…">${esc(base.notes)}</textarea></div>
    <div class="field">
      <label>📎 ${t("certificates")} (${LANG === "ne" ? "जम्मा गरिएका" : "attached"})</label>
      <div class="cert-chips" id="certChips"></div>
      <label class="btn ghost sm cert-add">
        <input type="file" id="certInput" accept="image/*,application/pdf" hidden>
        + ${LANG === "ne" ? "प्रमाणपत्र थप्नुहोस्" : "Add certificate"}
      </label>
    </div>

    <div class="calc-preview" id="pv"></div>
    <div class="sticky-actions">
      <button type="button" class="btn ghost" data-cancel>${t("cancel")}</button>
      <button type="submit" class="btn primary">${isEdit ? t("save") : t("addFD")}</button>
    </div>
  </form>`;

  const w = Modal.open(html, { title: isEdit ? t("edit") + " · " + (existing.holder || "") : t("addFD"), size: "md", sub: isEdit ? (existing.fdNo || "") : t("maturityNote") });
  /* ---- depositor type ⇄ TDS rate ---- */
  const tdsEl = $("#fTds", w), autoTag = $("#tdsAuto", w), tdsHint = $("#tdsHint", w);
  const paintTds = () => {
    const type = $("#fTypeOrg", w).checked ? "organization" : "individual";
    const def = taxRateFor(type);
    const shown = parseFloat(toEnDigits(tdsEl.value));
    const isAuto = !isFinite(shown) || Math.abs(shown - def) < 1e-9;
    autoTag.textContent = isAuto ? (LANG === "ne" ? "स्वतः" : "auto") : (LANG === "ne" ? "परिवर्तित" : "custom");
    autoTag.className = "auto-tag" + (isAuto ? "" : " custom");
    tdsHint.textContent = LANG === "ne"
      ? `${type === "organization" ? "संस्था" : "व्यक्ति"}को दर ${fmtNum(def, 2)}% — आवश्यक भए फरक हाल्नुहोस्।`
      : `${type === "organization" ? "Organisation" : "Individual"} rate ${fmtNum(def, 2)}% — type a different one to override.`;
  };
  const setType = (type) => {
    $("#fTypeInd", w).checked = type === "individual";
    $("#fTypeOrg", w).checked = type === "organization";
    $$(".type-box", w).forEach(b => b.classList.toggle("on", b.dataset.type === type));
    // only overwrite the rate when it was still the other type's automatic value
    const prev = type === "organization" ? taxRates().individual : taxRates().organization;
    const cur = parseFloat(toEnDigits(tdsEl.value));
    if (!isFinite(cur) || Math.abs(cur - prev) < 1e-9) tdsEl.value = fmtNumPlain(taxRateFor(type), 2);
    paintTds();
    if (typeof preview === "function") preview();
  };
  $("#fTypeInd", w).onchange = () => setType("individual");
  $("#fTypeOrg", w).onchange = () => setType("organization");
  tdsEl.oninput = () => { paintTds(); if (typeof preview === "function") preview(); };
  paintTds();

  /* ---- certificate detail row ---- */
  const certSel = $("#fCert", w), certDetail = $("#certDetail", w);
  certSel.onchange = () => { certDetail.hidden = certSel.value !== "obtained"; };
  const fCertBsF = $("#fCertBs") ? wireBsField(w, "fCertBs") : null;

  // Stage certificate additions/removals in memory until the deposit is saved
  // so cancelling the form never leaves orphan blobs or deletes saved certs.
  const draft = isEdit ? { ...existing, certificates: (existing.certificates || []).map(c => ({ ...c })) } : { id: uid(), certificates: [] };
  const pendingAddAtts = new Map();
  const pendingDelAtts = new Set();
  const drawCerts = () => {
    $("#certChips", w).innerHTML = (draft.certificates || []).length
      ? draft.certificates.map(c => `<span class="cert-chip">📎 ${esc(c.name)} <button type="button" data-certrm="${esc(c.id)}">✕</button></span>`).join("")
      : `<span class="hint">${LANG === "ne" ? "कुनै छैन" : "none"}</span>`;
    $$("[data-certrm]", w).forEach(b => b.onclick = () => {
      const cid = b.dataset.certrm;
      if (pendingAddAtts.has(cid)) pendingAddAtts.delete(cid);
      else pendingDelAtts.add(cid);
      draft.certificates = draft.certificates.filter(c => c.id !== cid);
      drawCerts();
    });
  };
  drawCerts();
  $("#certInput", w).onchange = e => {
    const file = e.target.files && e.target.files[0];
    attachCertificateFile(file, draft, (_certs, att) => {
      if (att) pendingAddAtts.set(att.id, att);
      drawCerts();
      e.target.value = "";
    }, { deferStore: true });
  };
  // maturity auto-follows start+duration until the user types a date by hand
  let matAuto = !isEdit, matSetting = false;
  const startF = wireBsField(w, "fStart", () => { autoMat(); preview(); });
  const matF = wireBsField(w, "fMat", () => { if (!matSetting) matAuto = false; preview(); });
  const g = id => $("#" + id, w);

  function currentDuration() {
    return { value: +toEnDigits(g("fDurVal").value) || 0, unit: g("fDurUnit").value };
  }
  function autoMat() {
    const s = startF.get(); if (!s) return;
    const { value, unit } = currentDuration();
    if (!value) return;
    const m = maturityFromDuration(s, value, unit);
    if (m && (matAuto || !matF.get())) {
      matSetting = true;
      matF.set(bsKey(m.y, m.m, m.d));
      matSetting = false;
      matAuto = true;
    }
  }
  function preview() {
    const s = startF.get(), m = matF.get();
    const P = parseAmount(g("fPrincipal").value), r = parseFloat(toEnDigits(g("fRate").value)) || 0;
    if (!s || !m || m.y < s.y || (m.y === s.y && m.m < s.m)) { $("#pv", w).innerHTML = ""; return; }
    const days = diffDaysBs(s, m);
    const mo = monthsDiffBs(s, m);
    const tmp = { principal: P, rate: r, startDate: bsKey(s.y, s.m, s.d), maturityDate: bsKey(m.y, m.m, m.d), payout: g("fPayout").value, compounding: g("fComp").value };
    const math = depositMath(tmp, m);
    $("#pv", w).innerHTML = `
      <div class="pv-grid">
        <div><span>${t("duration")}</span><b>${fmtNum(Math.floor(mo))} ${LANG === "ne" ? "महिना" : "mo"} ${fmtNum(days)} ${LANG === "ne" ? "दिन" : "days"}</b></div>
        <div><span>${t("interest")}</span><b class="green">${fmtMoney(math.totalInterest, 2)}</b></div>
        <div><span>${t("maturityAmount")}</span><b>${fmtMoney(math.maturityAmount, 2)}</b></div>
        <div><span>${t("tdsDeducted")} (${fmtNum(effectiveTdsRate({ holderType: $("#fTypeOrg", w).checked ? "organization" : "individual", tdsRate: parseFloat(toEnDigits($("#fTds", w).value)) }), 1)}%)</span><b class="rose">${fmtMoney(math.tds, 2)}</b></div>
      </div>
      <p class="pv-note">${words(math.maturityAmount)}</p>`;
  }
  const refresh = () => { autoMat(); preview(); };
  ["fPrincipal", "fRate"].forEach(id => g(id).addEventListener("input", debounce(preview, 200)));
  ["fPayout", "fComp"].forEach(id => g(id).addEventListener("change", preview));
  ["fDurVal", "fDurUnit"].forEach(id => g(id).addEventListener("change", refresh));
  g("fDurVal").addEventListener("input", debounce(refresh, 400));
  g("fDurUnit").addEventListener("input", debounce(refresh, 400));
  $$("[data-dur]", w).forEach(b => b.onclick = e => { e.preventDefault(); g("fDurVal").value = b.dataset.dur; g("fDurUnit").value = b.dataset.unit; refresh(); });
  $$(".quick-amounts[data-target] [data-v]", w).forEach(b => b.onclick = e => {
    e.preventDefault(); const tgt = g(b.closest(".quick-amounts").dataset.target);
    tgt.value = (parseAmount(tgt.value) || 0) + +b.dataset.v; preview();
  });
  $("[data-cancel]", w).onclick = () => Modal.close();
  refresh();

  g("depForm").onsubmit = async e => {
    e.preventDefault();
    const holder = g("fHolder").value.trim();
    if (!holder) { toast(t("nameRequired"), { type: "error" }); g("fHolder").focus(); return; }
    const P = parseAmount(g("fPrincipal").value);
    if (P <= 0) { toast(t("amountRequired"), { type: "error" }); g("fPrincipal").focus(); return; }
    const s = startF.get(), m = matF.get();
    if (!s) { toast("BS start date गलत छ (2000–2199)", { type: "error" }); return; }
    if (!m) { toast("BS maturity date गलत छ", { type: "error" }); return; }
    if (diffDaysBs(s, m) <= 0) { toast(LANG === "ne" ? "परिपक्वता सुरु मितिपछि हुनुपर्छ" : "Maturity must be after the start date", { type: "error" }); g("fMat").focus(); return; }
    const rateV = parseFloat(toEnDigits(g("fRate").value));
    if (!isFinite(rateV) || rateV < 0 || rateV > 50) { toast(LANG === "ne" ? "दर ०–५०% बीच हुनुपर्छ" : "Rate must be between 0 and 50%", { type: "error" }); g("fRate").focus(); return; }
    const dep = safeNormalizeDep({
      ...(existing || {}),
      id: existing ? existing.id : draft.id,
      holder, bank: g("fBank").value.trim(), branch: g("fBranch").value.trim(), fdNo: g("fFdNo").value.trim(),
      principal: P, rate: rateV,
      startDate: bsKey(s.y, s.m, s.d), maturityDate: bsKey(m.y, m.m, m.d),
      durationValue: +toEnDigits(g("fDurVal").value) || 12, durationUnit: g("fDurUnit").value,
      payout: g("fPayout").value, compounding: g("fComp").value,
      tdsRate: (() => { const v = parseFloat(toEnDigits(g("fTds").value)); return isFinite(v) ? v : null; })(),
      holderType: g("fTypeOrg").checked ? "organization" : "individual",
      certStatus: g("fCert").value,
      certNo: g("fCertNo") ? g("fCertNo").value.trim() : "",
      certBs: g("fCert").value === "obtained" && fCertBsF ? bsFieldKey(fCertBsF) : null,
      status: g("fStatus").value, notes: g("fNotes").value.trim(),
      certificates: draft.certificates || []
    }, "Invalid FD");
    if (!dep) return;
    const ops = [{ type: "deposits.put", value: dep }];
    pendingAddAtts.forEach(att => ops.push({ type: "attachments.put", value: { ...att, depositId: dep.id } }));
    pendingDelAtts.forEach(cid => ops.push({ type: "attachments.remove", id: cid }));
    if (pendingAddAtts.size || pendingDelAtts.size) {
      const before = isEdit ? S.deps.find(d => d.id === dep.id) : null;
      const diff = depDiff(before, dep);
      await Store.commit(ops);
      const i = S.deps.findIndex(d => d.id === dep.id);
      if (i >= 0) S.deps[i] = dep; else S.deps.unshift(dep);
      logAudit(isEdit ? "edit" : "add", `${dep.holder} · ${fmtMoney(dep.principal, 0)}`, diff);
      toast(isEdit ? t("updated") : t("saved"), { type: "success" });
      render();
    } else {
      await saveDeposit(dep, isEdit);
    }
    rememberLast(dep);
    Modal.close();
  };
}

async function saveDeposit(dep, isEdit) {
  const before = isEdit ? S.deps.find(d => d.id === dep.id) : null;
  const diff = depDiff(before, dep);
  await Store.put(dep);
  const i = S.deps.findIndex(d => d.id === dep.id);
  if (i >= 0) S.deps[i] = dep; else S.deps.unshift(dep);
  logAudit(isEdit ? "edit" : "add", `${dep.holder} · ${fmtMoney(dep.principal, 0)}`, diff);
  toast(isEdit ? t("updated") : t("saved"), { type: "success" });
  render();
}

function rememberLast(dep) {
  S.memory = {
    bank: dep.bank, branch: dep.branch, principal: dep.principal, rate: dep.rate,
    durationValue: dep.durationValue, durationUnit: dep.durationUnit,
    payout: dep.payout, compounding: dep.compounding, tdsRate: dep.tdsRate, holder: dep.holder,
    holderType: dep.holderType
  };
  Store.kvSet("memory", S.memory).catch(() => {});
}

/* ---------------- quick entry (numeric keypad, remembers last) ---------------- */
function openQuickEntry(prefill) {
  const mem = S.memory || {};
  const q = {
    holder: (prefill && prefill.holder) || "",
    bank: (prefill && prefill.bank) || mem.bank || "",
    branch: (prefill && prefill.branch) || mem.branch || "",
    principal: (prefill && prefill.principal) || "",
    rate: (prefill && prefill.rate) || mem.rate || "",
    dur: (prefill && prefill.dur) || mem.durationValue || 1,
    unit: (prefill && prefill.unit) || mem.durationUnit || "years",
    start: (prefill && prefill.start) || bsKey(todayBs().y, todayBs().m, todayBs().d)
  };
  const html = `
  <div class="quick">
    <div class="quick-grid">
      <div class="field">
        <label>${t("holder")}</label>
        <input id="qHolder" class="input q-big" value="${esc(q.holder)}" placeholder="नाम" list="qHolders">
        <datalist id="qHolders">${[...new Set(S.deps.map(d => d.holder))].map(h => `<option value="${esc(h)}">`).join("")}</datalist>
      </div>
      <div class="field">
        <label>${t("bank")}</label>
        <input id="qBank" class="input" value="${esc(q.bank)}" list="qBanks" placeholder="बैंक">
        <datalist id="qBanks">${BANKS.map(b => `<option value="${esc(b)}">`).join("")}</datalist>
      </div>
    </div>
    <div class="quick-amounts" data-target="qPrincipal">
      ${[100000, 500000, 1000000, 2500000].map(v => `<button type="button" class="q-amt" data-v="${v}">+${fmtMoneyShort(v)}</button>`).join("")}
    </div>
    <div class="amount-display">
      <label>${t("principal")}</label>
      <div class="big-amount" id="qAmtDisp">${q.principal ? fmtNum(parseAmount(q.principal), 0) : "0"}</div>
      <input id="qPrincipal" class="ghost-input" inputmode="decimal" value="${q.principal}">
    </div>
    <div class="pad" id="pad">
      ${["1","2","3","4","5","6","7","8","9","00","0","⌫"].map(k => `<button type="button" class="pad-key" data-k="${k}">${k}</button>`).join("")}
    </div>
    <div class="quick-more" id="qMore">
    <div class="quick-grid two">
      <div class="field"><label>${t("rate")}</label>
        <div class="input-group"><input id="qRate" class="input" inputmode="decimal" value="${q.rate}" placeholder="10.5"><span class="suffix">%</span></div>
      </div>
      <div class="field"><label>${t("duration")}</label>
        <div class="input-group">
          <input id="qDur" class="input" inputmode="numeric" value="${q.dur}">
          <select id="qUnit" class="input sm-select">
            <option value="months" ${q.unit === "months" ? "selected" : ""}>महिना</option>
            <option value="years" ${q.unit === "years" ? "selected" : ""}>वर्ष</option>
            <option value="days" ${q.unit === "days" ? "selected" : ""}>दिन</option>
          </select>
        </div>
      </div>
    </div>
    ${bsFieldHtml("qStart", q.start, t("start"))}
    </div>
    <button type="button" class="q-toggle" id="qToggle"><span>⚙ ${LANG === "ne" ? "ब्याजदर, अवधि र मिति" : "Rate, duration & date"}</span><span class="q-sum" id="qSum"></span></button>
    <div class="quick-preview" id="qpv"></div>
    <div class="sticky-actions">
      <button class="btn ghost" data-cancel>${t("cancel")}</button>
      <button class="btn primary" id="qSave">✓ ${t("save")}</button>
    </div>
  </div>`;
  const w = Modal.open(html, { title: "⚡ " + t("quickEntry"), size: "sm", sub: t("quickEntryHint") || "सबै भर्नु नपर्ने — पछिल्लो डाटा सम्झन्छ" });
  const g = id => $("#" + id, w);
  const startF = wireBsField(w, "qStart", preview);
  const amtInput = g("qPrincipal");
  const syncAmt = () => {
    const v = amtInput.value.replace(/[^\d.]/g, "");
    amtInput.value = v;
    $("#qAmtDisp", w).textContent = fmtNum(parseAmount(v), 0);
    preview();
  };
  amtInput.addEventListener("input", syncAmt);
  $$(".pad-key", w).forEach(b => b.onclick = () => {
    const k = b.dataset.k;
    if (k === "⌫") amtInput.value = amtInput.value.slice(0, -1);
    else amtInput.value = (amtInput.value === "0" ? "" : amtInput.value) + k;
    syncAmt();
    if (navigator.vibrate) navigator.vibrate(8);
  });
  $$(".quick-amounts[data-target] [data-v]", w).forEach(b => b.onclick = () => { amtInput.value = String(+amtInput.value + +b.dataset.v); syncAmt(); });
  ["qRate", "qDur", "qUnit"].forEach(id => g(id).addEventListener("input", preview));
  g("qUnit").addEventListener("change", preview);

  function preview() {
    const s = startF.get();
    const P = parseAmount(amtInput.value), r = parseFloat(g("qRate").value) || 0;
    const val = +g("qDur").value || 0;
    if (!s || !P || !r || !val) { $("#qpv", w).innerHTML = `<p class="muted sm center">${t("maturityNote")}</p>`; return; }
    const m = maturityFromDuration(s, val, g("qUnit").value);
    const math = depositMath({ principal: P, rate: r, startDate: bsKey(s.y, s.m, s.d), maturityDate: bsKey(m.y, m.m, m.d), payout: (S.memory && S.memory.payout) || "onMaturity", compounding: (S.memory && S.memory.compounding) || "quarterly" }, m);
    $("#qpv", w).innerHTML = `
      <div class="pv-grid">
        <div><span>${t("maturity")}</span><b>${formatBs(m.y, m.m, m.d, "ne")}</b><small>${formatBs(m.y, m.m, m.d, "long")}</small></div>
        <div><span>${t("interest")}</span><b class="green">${fmtMoney(math.totalInterest, 0)}</b></div>
        <div><span>${t("maturityAmount")}</span><b>${fmtMoney(math.maturityAmount, 0)}</b></div>
      </div>
      <p class="pv-note sm">${words(math.maturityAmount)}</p>`;
  }
  const more = $("#qMore", w), toggle = $("#qToggle", w);
  const updSum = () => {
    const r = g("qRate").value || "—", d = g("qDur").value || "—", u = g("qUnit").value;
    const un = u === "years" ? (LANG === "ne" ? "वर्ष" : "y") : u === "months" ? (LANG === "ne" ? "महिना" : "mo") : (LANG === "ne" ? "दिन" : "d");
    $("#qSum", w).textContent = `${r}% · ${d} ${un}`;
  };
  toggle.onclick = () => { more.classList.toggle("open"); toggle.classList.toggle("open"); };
  ["qRate", "qDur", "qUnit"].forEach(id => g(id).addEventListener("input", updSum));
  g("qUnit").addEventListener("change", updSum);
  updSum();
  $("[data-cancel]", w).onclick = () => Modal.close();
  g("qSave").onclick = async () => {
    const holder = g("qHolder").value.trim();
    const P = parseAmount(amtInput.value);
    if (!holder) { toast(t("nameRequired"), { type: "error" }); g("qHolder").focus(); return; }
    if (P <= 0) { toast(t("amountRequired"), { type: "error" }); return; }
    const s = startF.get();
    if (!s) { toast(LANG === "ne" ? "सुरु मिति गलत छ" : "Invalid BS start date", { type: "error" }); g("qStart").focus(); return; }
    const rateV = parseFloat(toEnDigits(g("qRate").value));
    if (!isFinite(rateV) || rateV < 0 || rateV > 50) { toast(LANG === "ne" ? "दर ०–५०% बीच हुनुपर्छ" : "Rate must be between 0 and 50%", { type: "error" }); g("qRate").focus(); return; }
    const val = +toEnDigits(g("qDur").value) || 12;
    if (val <= 0) { toast(LANG === "ne" ? "अवधि ० भन्दा ठूलो हुनुपर्छ" : "Duration must be positive", { type: "error" }); g("qDur").focus(); return; }
    const m = maturityFromDuration(s, val, g("qUnit").value);
    if (!m) { toast(LANG === "ne" ? "परिपक्वता मिति गणना गर्न सकिएन" : "Could not compute maturity date", { type: "error" }); return; }
    const dep = safeNormalizeDep({
      holder, bank: g("qBank").value.trim(), branch: q.branch, principal: P,
      rate: rateV,
      startDate: bsKey(s.y, s.m, s.d), maturityDate: bsKey(m.y, m.m, m.d),
      durationValue: val, durationUnit: g("qUnit").value,
      payout: (S.memory && S.memory.payout) || "onMaturity",
      compounding: (S.memory && S.memory.compounding) || "quarterly",
      tdsRate: (S.memory && S.memory.tdsRate != null) ? S.memory.tdsRate : taxRateFor(S.memory && S.memory.holderType),
      holderType: (S.memory && S.memory.holderType) || "individual"
    }, "Invalid FD");
    if (!dep) return;
    await saveDeposit(dep, false);
    rememberLast(dep);
    Modal.close();
    setTimeout(() => {
      toast("⚡ " + t("saved") + " · " + esc(holder), {
        type: "success", action: t("another") || "Next", onAction: () => openQuickEntry({ bank: dep.bank, rate: dep.rate, dur: dep.durationValue, unit: dep.durationUnit })
      });
    }, 200);
  };
  preview();
  setTimeout(() => g("qHolder").focus(), 250);
}

function unitLabel(u) {
  if (LANG !== "ne") return u === "months" ? "months" : u === "years" ? "years" : "days";
  return u === "months" ? "महिना" : u === "years" ? "वर्ष" : "दिन";
}
/* ---------------- smart entry (free text parsing) ---------------- */
function openSmartEntry() {
  const html = `
  <div class="smart">
    <div class="field">
      <label>${LANG === "ne" ? "लेख्नुहोस्" : "Type here"}</label>
      <textarea id="smartTxt" class="input smart-input" rows="4" placeholder="राम बहादुर, नबिल बैंक, 5 लाख, 10.5%, 1 वर्ष
सीता श्रेष्ठ / एभरेष्ट बैंक / 250000 / 9.5% / 6 महिना
Hari, RBB, 12 lakh, 11%, 2 years"></textarea>
    </div>
    <div class="smart-examples">
      ${["राम, नबिल, 5 लाख, 10.5%, १ वर्ष", "Sita / Everest Bank / 250000 / 9.5% / 6 months", "Hari RBB 12 lakh 11% 2y"].map(e => `<button class="ex-chip" data-ex="${esc(e)}">${esc(e)}</button>`).join("")}
    </div>
    <div id="smartOut" class="smart-out"></div>
    <div class="sticky-actions">
      <button class="btn ghost" data-cancel>${t("cancel")}</button>
      <button class="btn primary" id="smartGo">✨ ${t("parse") || "Parse & continue"}</button>
    </div>
  </div>`;
  const w = Modal.open(html, { title: "✨ " + t("smartEntry"), sub: t("smartHint"), size: "sm" });
  const ta = $("#smartTxt", w);
  ta.focus();
  const parse = line => {
    const raw = toEnDigits(line).trim();
    if (!raw) return null;
    const parts = raw.split(/[,;\/|]+|\s{2,}/).map(s => s.trim()).filter(Boolean);
    let holder = "", bank = "", principal = 0, rate = 0, dur = null, unit = "years", startDate = null;
    const used = new Set();
    parts.forEach((p, i) => {
      const low = p.toLowerCase();
      // rate
      const rm = low.match(/(\d+(?:\.\d+)?)\s*(?:%|percent|प्रतिशत)/);
      if (rm && !rate) { rate = parseFloat(rm[1]); used.add(i); return; }
      // duration
      const dm = low.match(/(\d+(?:\.\d+)?)\s*(महिना?|months?|mo|वर्ष|years?|yrs?|y|days?|दिन)/);
      if (dm && !dur) {
        dur = parseFloat(dm[1]);
        unit = /महिना|month|mo/.test(dm[2]) ? "months" : /दिन|day/.test(dm[2]) ? "days" : "years";
        used.add(i); return;
      }
      // BS date
      const bsd = low.match(/(20\d{2})[-\/.](\d{1,2})[-\/.](\d{1,2})/);
      if (bsd && !startDate) { const o = parseLooseBs(bsd[0]); if (o) { startDate = o; used.add(i); return; } }
      // amount
      const am = low.match(/(?:rs\.?\s*)?(\d+(?:[.,]\d+)*)\s*(k|lakh|lac|cr|crore)?/);
      if (am && !principal) {
        let v = parseFloat(am[1].replace(/,/g, ""));
        const suf = am[2];
        if (suf) v *= suf === "k" ? 1e3 : /lakh|lac/.test(suf) ? 1e5 : 1e7;
        else if (v < 1000) { /* probably not an amount */ }
        if (v >= 1000) { principal = v; used.add(i); return; }
      }
      const bankHit = BANKS.find(b => low.includes(b.toLowerCase().split(" ")[0]) && b.toLowerCase().split(" ")[0].length > 3);
      if (!bank && (bankHit || /bank|बैंक|finance|बित्त|coop|सहकारी|संस्था/i.test(p))) { bank = bankHit || p; used.add(i); return; }
      if (!holder && /[a-zA-Zअ-ह]/.test(p)) { holder = p; used.add(i); }
    });
    const leftover = parts.filter((p, i) => !used.has(i));
    if (!holder && leftover.length) holder = leftover[0];
    return { holder, bank, principal, rate, dur, unit, startDate };
  };
  const showPreview = () => {
    const line = ta.value.split("\n").filter(l => l.trim())[0] || ta.value;
    const p = parse(line);
    if (!p || (!p.principal && !p.holder)) { $("#smartOut", w).innerHTML = ""; return; }
    $("#smartOut", w).innerHTML = `<div class="smart-preview">
      <div class="chip-line"><span class="muted sm">${t("preview") || "पूर्वावलोकन"}</span></div>
      <div class="pv-grid">
        <div><span>${t("holder")}</span><b>${esc(p.holder || "—")}</b></div>
        <div><span>${t("bank")}</span><b>${esc(p.bank || "—")}</b></div>
        <div><span>${t("principal")}</span><b>${fmtMoney(p.principal, 0)}</b></div>
        <div><span>${t("rate")}</span><b>${p.rate ? fmtNum(p.rate, 2) + "%" : "—"}</b></div>
        <div><span>${t("duration")}</span><b>${p.dur ? p.dur + " " + unitLabel(p.unit) : "—"}</b></div>
      </div></div>`;
  };
  ta.addEventListener("input", debounce(showPreview, 250));
  $$("[data-ex]", w).forEach(b => b.onclick = () => { ta.value = b.dataset.ex; showPreview(); });
  $("[data-cancel]", w).onclick = () => Modal.close();
  $("#smartGo", w).onclick = async () => {
    const lines = ta.value.split("\n").map(l => l.trim()).filter(Boolean);
    if (!lines.length) { toast("पहिले केही लेख्नुहोस्", { type: "error" }); return; }
    const parsed = lines.map(parse).filter(p => p && (p.principal > 0 || p.holder));
    if (!parsed.length) { toast("बुझ्न सकिएन — रकम र नाम स्पष्ट लेख्नुहोस्", { type: "error" }); return; }
    if (parsed.length === 1) {
      Modal.close();
      const p = parsed[0];
      setTimeout(() => openQuickEntry({
        holder: p.holder, bank: p.bank, principal: p.principal, rate: p.rate,
        dur: p.dur || 1, unit: p.unit, start: p.startDate ? bsKey(p.startDate.y, p.startDate.m, p.startDate.d) : null
      }), 150);
      return;
    }
    // bulk import from multiple lines
    const ok = await confirmDialog({
      title: t("smartEntry"), confirmText: t("save"),
      message: `${fmtNum(parsed.length)} ${t("entries")} ${t("save")}?`
    });
    if (!ok) return;
    const mem = S.memory || {};
    const list = parsed.map(p => {
      const start = p.startDate || todayBs();
      const m = maturityFromDuration(start, p.dur || 12, p.unit);
      return safeNormalizeDep({
        holder: p.holder || "—", bank: p.bank || mem.bank || "", principal: p.principal,
        rate: p.rate || mem.rate || 0, startDate: bsKey(start.y, start.m, start.d),
        maturityDate: bsKey(m.y, m.m, m.d), durationValue: p.dur || 12, durationUnit: p.unit,
        payout: mem.payout || "onMaturity", compounding: mem.compounding || "quarterly",
        tdsRate: mem.tdsRate != null ? mem.tdsRate : taxRateFor(mem.holderType),
        holderType: mem.holderType || "individual", certStatus: "notYet"
      }, "Invalid smart entry");
    }).filter(Boolean);
    if (!list.length) return;
    await Store.putMany(list);
    S.deps.unshift(...list);
    logAudit("smart_add", `${list.length} deposits`);
    Modal.close(); render();
    toast(`✨ ${fmtNum(list.length)} ${t("saved")}`, { type: "success" });
  };
}

/* ---------------- detail sheet ---------------- */
function openDepositView(id) {
  const d = enriched().find(x => x.id === id);
  if (!d) return;
  const m = d._math;
  const rows = [
    [t("holder"), esc(d.holder)], [t("bank"), esc(d.bank || "—")], [t("branch"), esc(d.branch || "—")],
    [t("fdNo"), esc(d.fdNo || "—")], [t("principal"), fmtMoney(d.principal, 2)], [t("rate"), fmtNum(d.rate, 2) + " %"],
    [t("start"), `${formatBs(d._start.y, d._start.m, d._start.d, "ne-long")}`],
    [t("maturity"), d._mat ? `${formatBs(d._mat.y, d._mat.m, d._mat.d, "ne-long")}` : "—"],
    [t("duration"), `${fmtNum(Math.floor(monthsDiffBs(d._start, d._mat)))} ${LANG === "ne" ? "महिना" : "months"} · ${fmtNum(m.totalDays)} ${LANG === "ne" ? "दिन" : "days"}`],
    [t("payout"), t(d.payout === "onMaturity" ? "atEnd" : d.payout)], [t("compounding"), t(d.compounding === "simple" ? "simple" : d.compounding)],
    [L3("अर्जित ब्याज (कुल)", "Interest accrued (gross)"), fmtMoney(m.accrued, 2)],
    [L3(`अर्जित टीडीएस (${fmtNum(m.tdsRate, 1)}%)`, `TDS accrued (${fmtNum(m.tdsRate, 1)}%)`), `<span class="rose">− ${fmtMoney(m.accruedTds, 2)}</span>`],
    [L3("अर्जित ब्याज (करपछि)", "Interest accrued (after tax)"), `<b class="green">${fmtMoney(m.accruedNet, 2)}</b>`],
    [L3("अहिलेको मूल्य (करपछि)", "Value today (after tax)"), fmtMoney(m.netAccruedValue, 2)],
    [t("maturityAmount"), fmtMoney(m.maturityAmount, 2)],
    [t("tdsDeducted"), fmtMoney(m.tds, 2)], ["Net " + t("maturityAmount"), fmtMoney(m.netMaturity, 2)],
    [t("effectiveYield") || "Effective yield", fmtNum(m.effYield * 100, 2) + " %"],
    [t("status"), statusChip(d._status)]
  ];
  rows.push([L3("निक्षेपकर्ता", "Depositor"), d.holderType === "organization" ? L3("संस्था", "Organisation") : L3("व्यक्ति", "Individual") + " · TDS " + fmtNum(effectiveTdsRate(d), 2) + "%"]);
  rows.push([L3("प्रमाणपत्र", "Certificate"), certBadge(d)]);
  if (d.notes) rows.push([t("notes"), esc(d.notes)]);

  const html = `
  <div class="detail">
    <div class="detail-head">
      <div class="detail-av">${esc(d.holder.charAt(0).toUpperCase())}</div>
      <div class="detail-id"><h3>${esc(d.holder)}</h3><p>${esc(d.bank || "—")}${d.branch ? " · " + esc(d.branch) : ""}</p></div>
      ${statusChip(d._status)}
    </div>
    <div class="detail-hero">
      <div><span>${t("principal")}</span><b>${fmtMoney(d.principal, 0)}</b></div>
      <div><span>${L3("अर्जित (करपछि)", "accrued after tax")}</span><b class="green">+${fmtMoney(m.accruedNet, 0)}</b>
        <small class="dh-sub">${L3("कुल", "gross")} ${fmtMoneyShort(m.accrued)} − TDS ${fmtMoneyShort(m.accruedTds)}</small></div>
      <div><span>${t("maturityValue")}</span><b>${fmtMoney(m.maturityAmount, 0)}</b></div>
    </div>
    ${d._math && d._math.overdue > 0 && d._status !== "closed" ? `<div class="pm-banner">
      ⏳ ${L3(`परिपक्व भइसकेको — ${toNeDigits(d._math.overdue)} दिनदेखि ब्याज रोकिएको छ। नवीकरण वा भुक्तानी छान्नुहोस् (बैंकले अब मुद्दती दर दिँदैन)।`, `Matured — interest has stopped for ${d._math.overdue} days. Pick renew or settle; the bank no longer pays the FD rate.`)}
    </div>` : ""}
    ${d._status === "active" ? `<div class="prog-block">
      ${progressBar(m.progress)}
      <div class="prog-meta"><span>${fmtNum(m.elapsed)}/${fmtNum(m.totalDays)} ${t("daysHeld")}</span><span>${m.remaining === 0 ? t("matured") : fmtNum(m.remaining) + " d " + t("dueIn")}</span></div>
    </div>` : ""}
    <div class="kv-table">${rows.map(([k, v]) => `<div class="kv"><span>${k}</span><div>${v}</div></div>`).join("")}</div>
    <p class="note-line">${t("maturityNote")} · ${words(m.maturityAmount)}</p>
    ${(d.certificates || []).length ? `<button class="btn ghost sm wide-btn" data-a="certs">📎 ${t("certificates")} (${fmtNum(d.certificates.length)})</button>` : ""}
    ${d.source && d.source.app ? `<p class="note-line">⤒ ${LANG === "ne" ? "आयातित" : "imported"} · ${esc(d.source.app)}${d.source.profile ? " · " + esc(d.source.profile) : ""}</p>` : ""}
    ${ledgerBlockHtml(d)}
    <div class="detail-actions">
      <button class="btn primary sm" data-a="ledger">₨ ${L3("भुक्तानी खाता", "Payout ledger")}</button>
      <button class="btn ghost sm" data-a="cashflow">📈 ${L3("नगद प्रवाह", "Cashflow")}</button>
      <button class="btn ghost sm" data-a="cert">📄 ${L3("प्रमाणपत्र", "Certificate")}</button>
      <button class="btn primary sm" data-a="edit">✎ ${t("edit")}</button>
      <button class="btn ghost sm" data-a="renew">↻ ${t("renew")}</button>
      <button class="btn ghost sm" data-a="dup">⧉ ${t("duplicate")}</button>
      <button class="btn ghost sm" data-a="pdf">⎙ ${t("pdf")}</button>
      <button class="btn ghost sm" data-a="share">⇪ ${t("share")}</button>
      <button class="btn danger sm" data-a="del">🗑 ${t("delete")}</button>
    </div>
  </div>`;
  const w = Modal.open(html, { title: t("deposits"), size: "sm", sheet: true });
  $$("[data-a]", w).forEach(b => b.onclick = async () => {
    const a = b.dataset.a;
    if (a === "edit") { Modal.close(); setTimeout(() => openDepositForm(S.deps.find(x => x.id === id)), 180); }
    if (a === "dup") {
      Modal.close();
      const src = S.deps.find(x => x.id === id);
      setTimeout(() => openDepositForm({ ...src, id: null, holder: src.holder + (LANG === "ne" ? " (प्रतिलिपि)" : " (copy)"), fdNo: "" }), 180);
    }
    if (a === "renew") { Modal.close(); setTimeout(() => openRenew(d), 180); }
    if (a === "pdf") { exportPdfOne(d); }
    if (a === "certs") { openCertificates(d.id); }
    if (a === "ledger") { Modal.close(); setTimeout(() => openPayoutLedger(d.id), 160); }
    if (a === "cashflow") { Modal.close(); setTimeout(() => go("cashflow"), 160); }
    if (a === "cert") {
      const before = { ...S.deps.find(x => x.id === d.id) };
      const cur = before.certStatus || "notYet";
      const next = cur === "notYet" ? "obtained" : cur === "obtained" ? "notApplicable" : "notYet";
      before.certStatus = next;
      if (next === "obtained" && !before.certBs) before.certBs = todayKey();
      const i = S.deps.findIndex(x => x.id === d.id);
      S.deps[i] = { ...before, updatedAt: new Date().toISOString() };
      await Store.put(S.deps[i]);
      await logAudit("cert_status", `${d.holder} · ${next}`, depDiff({ ...d }, S.deps[i]));
      toast("✓ " + certState(S.deps[i]).ne, { type: "success" });
      Modal.close(); setTimeout(() => openDepositView(d.id), 160); render();
    }
    if (a === "receipt") { openReceiptForm(d.id); }
    if (a === "break") { Modal.close(); setTimeout(() => openPremature(d.id), 180); }
    if (a === "share") { shareDeposit(d); }
    if (a === "del") {
      const ok = await confirmDialog({
        title: t("delete"), danger: true, confirmText: L3("रद्दीमा हाल्ने", "Move to bin"),
        message: `${d.holder} — ${fmtMoney(d.principal, 0)}?`,
        extra: `<p class="hint">${L3("रद्दी टोकरीबाट ३० दिनभित्र फिर्ता ल्याउन सकिन्छ।", "It can be restored from the recycle bin for 30 days.")}</p>`
      });
      if (!ok) return;
      await trashDeps([id], "single");
      Modal.close();
      undoToast(1, [id]);
      render();
    }
  });
}

/* ---------------- renew ---------------- */
function openRenew(d) {
  const start = addDaysBs(d._mat, 1);
  const mem = S.memory || {};
  const html = `
  <div class="renew">
    <div class="quick-banner"><span class="qb-ico">↻</span><div><b>${t("renew")}</b><p>${esc(d.holder)} · ${fmtMoney(d.principal + d._math.totalInterest, 0)} मा नवीकरण</p></div></div>
    <div class="field"><label>${t("principal")}</label><input id="rP" class="input amt" value="${Math.round(d.principal + d._math.totalInterest)}"></div>
    <div class="field-row">
      <div class="field"><label>${t("rate")}</label><input id="rR" class="input" value="${d.rate}"></div>
      <div class="field"><label>${t("duration")}</label>
        <div class="input-group"><input id="rD" class="input" value="${d.durationValue}">
        <select id="rU" class="input sm-select"><option value="months" ${d.durationUnit === "months" ? "selected" : ""}>महिना</option><option value="years" ${d.durationUnit === "years" ? "selected" : ""}>वर्ष</option></select></div>
      </div>
    </div>
    ${bsFieldHtml("rStart", bsKey(start.y, start.m, start.d), t("start"))}
    <div class="pv-grid" id="rPv"></div>
    <div class="sticky-actions"><button class="btn ghost" data-cancel>${t("cancel")}</button><button class="btn primary" id="rGo">${t("renew")}</button></div>
  </div>`;
  const w = Modal.open(html, { title: t("renew"), size: "sm" });
  const g = id => $("#" + id, w);
  const startF = wireBsField(w, "rStart", pv);
  function pv() {
    const P = parseAmount(g("rP").value), r = parseFloat(g("rR").value) || 0;
    const s = startF.get(); const v = +g("rD").value || 12;
    if (!s || !P) return;
    const m = maturityFromDuration(s, v, g("rU").value);
    if (!m) { $("#rPv", w).innerHTML = ""; return; }
    // the renewed FD starts on the date picked in this form, not the old one
    const math = depositMath({ principal: P, rate: r, startDate: bsKey(s.y, s.m, s.d), maturityDate: bsKey(m.y, m.m, m.d), payout: d.payout, compounding: d.compounding, holderType: d.holderType, tdsRate: d.tdsRate }, m);
    $("#rPv", w).innerHTML = `<div><span>${t("maturity")}</span><b>${formatBs(m.y, m.m, m.d, "ne")}</b></div>
      <div><span>${t("interest")}</span><b class="green">${fmtMoney(math.totalInterest, 0)}</b></div>
      <div><span>${t("maturityAmount")}</span><b>${fmtMoney(math.maturityAmount, 0)}</b></div>`;
  }
  ["rP", "rR", "rD", "rU"].forEach(id => g(id).addEventListener("input", debounce(pv, 200)));
  $("[data-cancel]", w).onclick = () => Modal.close();
  $("#rGo", w).onclick = async () => {
    const P = parseAmount(g("rP").value); const s = startF.get();
    if (!s || P <= 0) { toast(t("amountRequired"), { type: "error" }); return; }
    const v = +g("rD").value || 12, u = g("rU").value;
    const m = maturityFromDuration(s, v, u);
    if (!m) { toast(L3("परिपक्वता मिति मान्य दायराबाहिर छ", "Maturity date is outside the supported BS range"), { type: "error" }); return; }
    const cur = S.deps.find(x => x.id === d.id);
    if (!cur) { toast(L3("मूल निक्षेप भेटिएन", "Original deposit not found"), { type: "error" }); return; }
    const rateIn = parseFloat(toEnDigits(g("rR").value));
    const nd = safeNormalizeDep({
      holder: d.holder, bank: d.bank, branch: d.branch, fdNo: d.fdNo,
      principal: P, rate: isFinite(rateIn) ? rateIn : d.rate,
      startDate: bsKey(s.y, s.m, s.d), maturityDate: bsKey(m.y, m.m, m.d),
      durationValue: v, durationUnit: u, payout: d.payout, compounding: d.compounding,
      tdsRate: d.tdsRate, holderType: d.holderType, renewalOfId: d.id, renewOf: d.id,
      notes: `Renewed from ${d.startDate}`
    }, "Invalid renewal");
    if (!nd) return;
    const now = todayBs();
    const old = {
      ...cur, status: "closed", resolution: "renewed",
      resolvedAt: new Date().toISOString(), resolvedBs: bsKey(now.y, now.m, now.d),
      renewalToId: nd.id
    };
    await Store.commit([
      { type: "deposits.put", value: old },
      { type: "deposits.put", value: nd }
    ]);
    const i = S.deps.findIndex(x => x.id === old.id); if (i >= 0) S.deps[i] = old;
    S.deps.unshift(nd);
    logAudit("renew", `${d.holder} → ${fmtMoney(P, 0)} @ ${nd.rate}%`);
    Modal.close(); render();
    toast("↻ " + t("renew") + " — " + t("saved"), { type: "success" });
  };
  pv();
}

/* ---------------- bulk edit ---------------- */
function openBulkEdit() {
  const ids = [...S.sel];
  if (!ids.length) { toast(`${t("selected")} 0 — ${t("selectAll")}`, { type: "info" }); return; }
  const items = S.deps.filter(d => ids.includes(d.id));
  const L = (ne, en) => (LANG === "ne" ? ne : en);
  const html = `
  <div class="bulk-edit">
    <div class="quick-banner"><span class="qb-ico">✎</span><div><b>${fmtNum(ids.length)} ${t("fdCount")} ${L("छानिएको", "selected")}</b>
      <p>${L("खाली छोडिएका फाँट परिवर्तन हुँदैनन्।", "Blank fields are left untouched.")}</p></div></div>

    <div class="field"><label>${t("rate")} (% p.a.)</label><input id="bRate" class="input" placeholder="${L("जस्तै: 11.25", "e.g. 11.25")}"></div>

    <div class="field-row">
      <div class="field">
        <label>${L("टीडीएस %", "TDS %")}</label>
        <input id="bTds" class="input" inputmode="decimal" placeholder="${L("जस्तै: 15", "e.g. 15")}">
        <div class="quick-amounts small">
          <button type="button" class="q-amt" data-tds="${taxRates().individual}">${L("व्यक्ति", "Individual")} ${fmtNum(taxRates().individual, 2)}%</button>
          <button type="button" class="q-amt" data-tds="${taxRates().organization}">${L("संस्था", "Organisation")} ${fmtNum(taxRates().organization, 2)}%</button>
        </div>
      </div>
      <div class="field">
        <label>${L("निक्षेपकर्ताको प्रकार", "Depositor type")}</label>
        <select id="bType" class="input">
          <option value="">—</option>
          <option value="individual">👤 ${L("व्यक्तिगत", "Individual")}</option>
          <option value="organization">🏢 ${L("संस्था", "Organisation")}</option>
        </select>
      </div>
    </div>

    <div class="field-row">
      <div class="field">
        <label>📄 ${L("प्रमाणपत्र अवस्था", "Certificate status")}</label>
        <select id="bCert" class="input">
          <option value="">—</option>
          ${Object.entries(CERT_STATES).map(([k, v]) => `<option value="${k}">${v.ico} ${LANG === "ne" ? v.ne : v.en}</option>`).join("")}
        </select>
      </div>
      <div class="field">
        <label>${L("प्रमाणपत्र नं.", "Certificate no.")}</label>
        <input id="bCertNo" class="input" placeholder="TDS/2083/0142">
      </div>
    </div>
    <div class="field" id="bCertDateWrap" hidden>
      <label>${L("प्रमाणपत्र प्राप्त मिति (वि.सं.)", "Certificate received (BS)")}</label>
      ${bsFieldHtml("bCertBs", todayKey(), "")}
    </div>

    <div class="field"><label>${t("institution")}</label><input id="bBank" class="input" placeholder="${t("bank")}" list="bBankList"><datalist id="bBankList">${BANKS.map(b => `<option value="${esc(b)}">`).join("")}</datalist></div>
    <div class="field"><label>${t("branch")}</label><input id="bBranch" class="input" placeholder="${t("branch")}"></div>
    <div class="field"><label>${t("status")}</label>
      <select id="bStatus" class="input"><option value="">—</option><option value="active">${t("active")}</option><option value="matured">${t("matured")}</option><option value="closed">${t("closed")}</option></select></div>
    <div class="field-row">
      <div class="field">
        <label>${t("payout")}</label>
        <select id="bPayout" class="input"><option value="">—</option>${[["onMaturity", t("atEnd")], ["monthly", t("monthly")], ["quarterly", t("quarterly")], ["halfYearly", t("halfYearly")], ["yearly", t("yearly")]].map(([k, l]) => `<option value="${k}">${l}</option>`).join("")}</select>
      </div>
      <div class="field">
        <label>${t("compounding")}</label>
        <select id="bComp" class="input"><option value="">—</option>${[["simple", t("simple")], ["quarterly", t("quarterly")], ["monthly", t("monthly")], ["halfYearly", t("halfYearly")], ["yearly", t("yearly")]].map(([k, l]) => `<option value="${k}">${l}</option>`).join("")}</select>
      </div>
    </div>
    <div class="field"><label>${t("duration")} (${L("परिपक्व मिति", "maturity")})</label>
      <div class="input-group"><input id="bMonths" class="input" placeholder="+/- ${L("महिना", "months")}" inputmode="numeric"><span class="suffix">${L("महिना", "months")}</span></div>
      <small class="hint">${L("सकारात्मक वा ऋणात्मक संख्या — सबैको परिपक्व मिति सर्छ", "Positive or negative — every maturity date shifts")}</small></div>
    <div class="field"><label>${t("notes")}</label><input id="bNotes" class="input" placeholder="${t("notes")}"></div>

    <div class="bulk-list">${items.map(d => `<div class="mini-row"><b>${esc(d.holder)}</b><span>${fmtMoney(d.principal, 0)} · ${fmtNum(d.rate, 2)}% · TDS ${fmtNum(effectiveTdsRate(d), 2)}%</span></div>`).join("")}</div>
    <div class="sticky-actions"><button class="btn ghost" data-cancel>${t("cancel")}</button><button class="btn primary" id="bGo">${t("save")}</button></div>
  </div>`;
  const w = Modal.open(html, { title: t("bulkEdit"), size: "sm" });
  const g = id => $("#" + id, w);

  $$("[data-tds]", w).forEach(b => b.onclick = () => { g("bTds").value = b.dataset.tds; });
  g("bCert").onchange = () => { g("bCertDateWrap").hidden = g("bCert").value !== "obtained"; };
  const bCertBsF = wireBsField(w, "bCertBs");

  $("[data-cancel]", w).onclick = () => Modal.close();
  $("#bGo", w).onclick = async () => {
    const rate = g("bRate").value.trim();
    const tdsRaw = g("bTds").value.trim();
    const type = g("bType").value;
    const cert = g("bCert").value;
    const certNo = g("bCertNo").value.trim();
    const certBs = bsFieldKey(bCertBsF);
    const bank = g("bBank").value.trim();
    const branch = g("bBranch").value.trim();
    const status = g("bStatus").value;
    const payout = g("bPayout").value;
    const comp = g("bComp").value;
    const months = g("bMonths").value.trim();
    const notes = g("bNotes").value.trim();
    if (!rate && !tdsRaw && !type && !cert && !certNo && !bank && !branch && !status && !payout && !comp && !months && !notes) {
      toast(L("केही परिवर्तन छैन", "Nothing to change"), { type: "error" }); return;
    }
    const rateNum = rate ? parseFloat(toEnDigits(rate)) : null;
    if (rateNum != null && (!isFinite(rateNum) || rateNum < 0 || rateNum > 50)) {
      toast(L("दर ०–५०% बीच हुनुपर्छ", "Rate must be between 0 and 50%"), { type: "error" }); return;
    }
    const tdsNum = tdsRaw ? parseFloat(toEnDigits(tdsRaw)) : null;
    if (tdsNum != null && (!isFinite(tdsNum) || tdsNum < 0 || tdsNum > 100)) {
      toast(L("टीडीएस ०–१००% बीच हुनुपर्छ", "TDS must be between 0 and 100%"), { type: "error" }); return;
    }
    const moNum = months ? parseInt(toEnDigits(months), 10) : null;
    if (moNum != null && (!isFinite(moNum) || moNum <= 0)) {
      toast(L("अवधि ० भन्दा ठूलो हुनुपर्छ", "Duration must be positive"), { type: "error" }); return;
    }
    const updated = [];
    S.deps.forEach(d => {
      if (!ids.includes(d.id)) return;
      const before = { ...d };
      const nd = { ...d };
      if (rateNum != null) nd.rate = rateNum;
      if (type) nd.holderType = type;
      if (tdsNum != null) nd.tdsRate = tdsNum;
      else if (type) nd.tdsRate = taxRateFor(type);
      if (cert) {
        nd.certStatus = cert;
        if (certNo) nd.certNo = certNo;
        if (cert === "obtained") nd.certBs = certBs || nd.certBs || todayKey();
      } else if (certNo) {
        nd.certNo = certNo;
      }
      if (bank) nd.bank = bank;
      if (branch) nd.branch = branch;
      if (status) nd.status = status;
      if (payout) nd.payout = payout;
      if (comp) nd.compounding = comp;
      if (months) {
        const mo = moNum;
        const mat = parseBsKey(nd.maturityDate);
        if (mat && mo) { const nm = addMonthsBs(mat, mo); nd.maturityDate = bsKey(nm.y, nm.m, nm.d); }
      }
      if (notes) nd.notes = notes;
      nd.updatedAt = new Date().toISOString();
      logAudit("bulk_edit", `${nd.holder} · ${fmtMoney(nd.principal, 0)}`, depDiff(before, nd));
      updated.push(nd);
    });
    await Store.putMany(updated);
    S.deps = S.deps.map(d => updated.find(u => u.id === d.id) || d);
    await logAudit("bulk_edit", `${updated.length} deposits · ${[rate && "rate", tdsRaw && "TDS", type && "type", cert && "certificate", payout && "payout", comp && "compounding"].filter(Boolean).join("+") || "fields"}`);
    S.sel.clear();
    Modal.close(); render();
    toast(`${fmtNum(updated.length)} ${t("updated")}`, { type: "success" });
  };
}

/* ===========================================================
   Pages: interest calculator, BS calendar, reports
   =========================================================== */

/* ---------------- interest calculator ---------------- */
/* ---------------- financial calculator hub ---------------- */
const CALCULATOR_DEFS = [
  { id: "fdInterest", icon: "÷", en: "FD interest", ne: "मुद्दती ब्याज", status: "ready", calendars: ["bs"], render: renderFdInterestCalculator },
  { id: "emi", icon: "₨", en: "Loan / EMI", ne: "कर्जा / ईएमआई", status: "ready", calendars: ["bs", "ad"], render: renderEmiCalculator },
  { id: "sip", icon: "↗", en: "RD / SIP", ne: "आवर्ती / SIP", status: "ready", calendars: ["bs", "ad"], render: renderSipCalculator },
  { id: "goal", icon: "◎", en: "Goal planner", ne: "लक्ष्य योजना", status: "ready", calendars: ["bs", "ad"], render: renderGoalCalculator }
];

function calculatorLabel(def) { return L3(def.ne, def.en); }
function activeCalculatorSubtitle() {
  const def = CALCULATOR_DEFS.find(d => d.id === S.calcHub.activeTool) || CALCULATOR_DEFS[0];
  return def.status === "ready"
    ? L3("अनुमान, तालिका र सुरक्षित परिदृश्य", "estimates, schedules and saved scenarios")
    : L3("आगामी चरणमा उपलब्ध", "planned for a later phase");
}
function defaultFdInterestState() {
  const tb = todayBs();
  return {
    principal: 100000, rate: 10,
    from: addMonthsBs(tb, -12, tb.d) || { ...tb }, to: { ...tb },
    payout: "onMaturity", compounding: "simple", holderType: "individual"
  };
}
function defaultEmiInput() {
  const tb = todayBs();
  return {
    principal: 100000, annualRate: 10, periods: 12, periodsPerYear: 12,
    rateConversion: "nominal", timing: "arrears", calendar: "bs",
    startDate: bsKey(tb.y, tb.m, tb.d), fee: 0
  };
}
function defaultSipInput() {
  const tb = todayBs();
  const end = addMonthsBs(tb, 12, tb.d);
  return {
    mode: "periods", initial: 0, contribution: 5000, annualRate: 10,
    periods: 12, periodsPerYear: 12, compoundingPerYear: 4,
    rateConversion: "nominal", timing: "end", calendar: "bs",
    startDate: bsKey(tb.y, tb.m, tb.d), endDate: bsKey(end.y, end.m, end.d),
    stepUpRate: 0, truncatedTailDays: 0
  };
}
function defaultGoalInput() {
  const tb = todayBs();
  return {
    mode: "fv", presentValue: 100000, targetValue: 1000000,
    annualRate: 10, inflationRate: 5, years: 10, contribution: 5000,
    periodsPerYear: 12, rateConversion: "nominal", timing: "end",
    calendar: "bs", startDate: bsKey(tb.y, tb.m, tb.d)
  };
}
function finiteCalcNumber(v, min, max, integer = false) {
  const n = Number(toEnDigits(String(v == null ? "" : v)).replace(/[,\s]/g, ""));
  if (!Number.isFinite(n) || n < min || n > max || (integer && !Number.isInteger(n))) return null;
  return n;
}
function cleanAdInput(v) { return cleanAdKey(v); }
function sanitizeEmiInput(x) {
  const o = x && typeof x === "object" ? x : {};
  const principal = finiteCalcNumber(o.principal, 1, 1e12);
  const annualRate = finiteCalcNumber(o.annualRate, 0, 50);
  const periods = finiteCalcNumber(o.periods, 1, 600, true);
  const periodsPerYear = finiteCalcNumber(o.periodsPerYear, 1, 12, true);
  if (principal == null || annualRate == null || periods == null || periodsPerYear == null) return null;
  if (![1, 2, 4, 12].includes(periodsPerYear)) return null;
  const rateConversion = ["nominal", "effective"].includes(o.rateConversion) ? o.rateConversion : "nominal";
  const timing = ["arrears", "advance"].includes(o.timing) ? o.timing : "arrears";
  const calendar = ["bs", "ad"].includes(o.calendar) ? o.calendar : "bs";
  const startDate = calendar === "bs" ? cleanBsKey(o.startDate) : cleanAdInput(o.startDate);
  if (!startDate) return null;
  const fee = o.fee == null || o.fee === "" ? 0 : finiteCalcNumber(o.fee, 0, 1e12);
  if (fee == null) return null;
  return { principal, annualRate, periods, periodsPerYear, rateConversion, timing, calendar, startDate, fee };
}
function fdInterestDateKey(v) {
  if (v && typeof v === "object" && Number.isFinite(v.y)) return cleanBsKey(bsKey(v.y, v.m, v.d));
  return cleanBsKey(v);
}
function sanitizeFdInterestInput(x) {
  const o = x && typeof x === "object" ? x : {};
  const principal = finiteCalcNumber(o.principal, 1, 1e12);
  const rate = finiteCalcNumber(o.rate, 0, 50);
  const from = fdInterestDateKey(o.from), to = fdInterestDateKey(o.to);
  if (principal == null || rate == null || !from || !to) return null;
  const f = parseBsKey(from), t = parseBsKey(to);
  if (!f || !t || diffDaysBs(f, t) <= 0) return null;
  const compounding = ["simple", "monthly", "quarterly", "halfYearly", "yearly"].includes(o.compounding) ? o.compounding : "simple";
  const holderType = o.holderType === "organization" ? "organization" : "individual";
  return { principal, rate, from, to, compounding, holderType };
}
function sanitizeSipInput(x) {
  const o = x && typeof x === "object" ? x : {};
  const mode = ["periods", "dates"].includes(o.mode) ? o.mode : "periods";
  const initial = o.initial == null || o.initial === "" ? 0 : finiteCalcNumber(o.initial, 0, 1e12);
  const contribution = finiteCalcNumber(o.contribution, 0, 1e12);
  const annualRate = finiteCalcNumber(o.annualRate, 0, 50);
  const ppy = finiteCalcNumber(o.periodsPerYear, 1, 12, true);
  const cpy = finiteCalcNumber(o.compoundingPerYear, 1, 12, true);
  const stepUpRate = o.stepUpRate == null || o.stepUpRate === "" ? 0 : finiteCalcNumber(o.stepUpRate, 0, 50);
  if (initial == null || contribution == null || annualRate == null || ppy == null || cpy == null || stepUpRate == null) return null;
  if (![1, 2, 4, 12].includes(ppy) || ![1, 2, 4, 12].includes(cpy)) return null;
  const rateConversion = ["nominal", "effective"].includes(o.rateConversion) ? o.rateConversion : "nominal";
  const timing = ["end", "begin"].includes(o.timing) ? o.timing : "end";
  const calendar = ["bs", "ad"].includes(o.calendar) ? o.calendar : "bs";
  const startDate = calendar === "bs" ? cleanBsKey(o.startDate) : cleanAdInput(o.startDate);
  const endDate = calendar === "bs" ? cleanBsKey(o.endDate) : cleanAdInput(o.endDate);
  if (!startDate) return null;
  let periods = finiteCalcNumber(o.periods, 1, 600, true);
  let truncatedTailDays = 0;
  if (mode === "dates") {
    if (!endDate) return null;
    const derived = deriveSipPeriodsFromDates(startDate, endDate, calendar, ppy);
    if (!derived) return null;
    periods = derived.periods;
    truncatedTailDays = derived.truncatedTailDays;
  }
  if (periods == null) return null;
  return {
    mode, initial, contribution, annualRate, periods,
    periodsPerYear: ppy, compoundingPerYear: cpy, rateConversion, timing,
    calendar, startDate, endDate: endDate || null, stepUpRate, truncatedTailDays
  };
}
function sanitizeGoalInput(x) {
  const o = x && typeof x === "object" ? x : {};
  const mode = ["fv", "pv", "cagr", "pmt"].includes(o.mode) ? o.mode : "fv";
  const presentValue = o.presentValue == null || o.presentValue === "" ? 0 : finiteCalcNumber(o.presentValue, 0, 1e12);
  const targetValue = o.targetValue == null || o.targetValue === "" ? 0 : finiteCalcNumber(o.targetValue, 0, 1e12);
  const annualRate = finiteCalcNumber(o.annualRate, 0, 50);
  const inflationRate = o.inflationRate == null || o.inflationRate === "" ? 0 : finiteCalcNumber(o.inflationRate, 0, 30);
  const years = finiteCalcNumber(o.years, 1, 50, true);
  const contribution = o.contribution == null || o.contribution === "" ? 0 : finiteCalcNumber(o.contribution, 0, 1e12);
  const ppy = finiteCalcNumber(o.periodsPerYear, 1, 12, true);
  if ([presentValue, targetValue, annualRate, inflationRate, years, contribution, ppy].some(v => v == null)) return null;
  if (![1, 2, 4, 12].includes(ppy)) return null;
  if (mode === "cagr" && (presentValue <= 0 || targetValue <= 0)) return null;
  const rateConversion = ["nominal", "effective"].includes(o.rateConversion) ? o.rateConversion : "nominal";
  const timing = ["end", "begin"].includes(o.timing) ? o.timing : "end";
  const calendar = ["bs", "ad"].includes(o.calendar) ? o.calendar : "bs";
  const startDate = calendar === "bs" ? cleanBsKey(o.startDate) : cleanAdInput(o.startDate);
  if (!startDate) return null;
  return {
    mode, presentValue, targetValue, annualRate, inflationRate, years,
    contribution, periodsPerYear: ppy, rateConversion, timing, calendar, startDate
  };
}
function collectFdInterestInput() {
  return sanitizeFdInterestInput({
    principal: S.calc.principal, rate: S.calc.rate,
    from: S.calc.from, to: S.calc.to,
    compounding: S.calc.compounding, holderType: S.calc.holderType
  });
}
function currentCalcInput(tool) {
  if (tool === "emi") return sanitizeEmiInput(S.calcHub.emi);
  if (tool === "sip") return sanitizeSipInput(S.calcHub.sip);
  if (tool === "goal") return sanitizeGoalInput(S.calcHub.goal);
  if (tool === "fdInterest") return collectFdInterestInput();
  return null;
}
function currentCalcCalendar(tool) {
  const draft = tool === "emi" ? S.calcHub.emi : tool === "sip" ? S.calcHub.sip : tool === "goal" ? S.calcHub.goal : null;
  return draft && draft.calendar === "ad" ? "ad" : "bs";
}
function defaultScenarioName(tool, calendar) {
  const def = CALCULATOR_DEFS.find(d => d.id === tool) || CALCULATOR_DEFS[0];
  return cleanStr(calculatorLabel(def) + " · " + calendar.toUpperCase() + " · " + todayAdKey(), 80);
}
function sanitizeCalcInput(tool, input) {
  if (tool === "emi") return sanitizeEmiInput(input);
  if (tool === "sip") return sanitizeSipInput(input);
  if (tool === "goal") return sanitizeGoalInput(input);
  if (tool === "fdInterest") return sanitizeFdInterestInput(input);
  return null;
}
function sanitizeCalcScenarios(arr, max = 100) {
  if (!Array.isArray(arr)) return [];
  const out = [], seen = new Set();
  for (const raw of arr.slice(0, max * 3)) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) continue;
    const tool = ["fdInterest", "emi", "sip", "goal"].includes(raw.tool) ? raw.tool : null;
    if (!tool) continue;
    let calendar = ["bs", "ad"].includes(raw.calendar) ? raw.calendar : "bs";
    if (tool === "fdInterest") calendar = "bs";
    const input = sanitizeCalcInput(tool, raw.input);
    if (!input) continue;
    if (tool !== "fdInterest") calendar = input.calendar;
    const id = cleanStr(raw.id, 120) || ("calc_" + uid());
    if (seen.has(id)) continue;
    seen.add(id);
    const now = new Date().toISOString();
    out.push({
      schema: 1, id, tool,
      name: cleanStr(raw.name, 80).trim() || defaultScenarioName(tool, calendar),
      calendar, input,
      createdAt: cleanStr(raw.createdAt, 60) || now,
      updatedAt: cleanStr(raw.updatedAt, 60) || now
    });
    if (out.length >= max) break;
  }
  return out;
}
async function persistCalcScenarios(list) {
  const clean = sanitizeCalcScenarios(list, 100);
  await Store.commit([{ type: "kv.set", key: "calcScenarios", value: clean }]);
  S.calcScenarios = clean;
  return clean;
}
function applyCalcScenario(sc) {
  S.calcHub.activeTool = sc.tool;
  S.calcHub.selectedScenarioId = sc.id;
  if (sc.tool === "emi") {
    S.calcHub.emi = sanitizeEmiInput(sc.input) || defaultEmiInput();
  } else if (sc.tool === "sip") {
    S.calcHub.sip = sanitizeSipInput(sc.input) || defaultSipInput();
  } else if (sc.tool === "goal") {
    S.calcHub.goal = sanitizeGoalInput(sc.input) || defaultGoalInput();
  } else {
    const o = sanitizeFdInterestInput(sc.input) || sanitizeFdInterestInput(defaultFdInterestState());
    S.calc = {
      principal: o.principal, rate: o.rate,
      from: parseBsKey(o.from), to: parseBsKey(o.to),
      payout: "onMaturity", compounding: o.compounding, holderType: o.holderType
    };
  }
  render();
}
async function saveCalcScenario(name, asNew) {
  const tool = S.calcHub.activeTool;
  const input = currentCalcInput(tool);
  const cleanName = cleanStr(name, 80).trim();
  if (!input || !cleanName) {
    toast(L3("मान्य इनपुट र नाम आवश्यक छ", "Valid inputs and a name are required"), { type: "error" });
    return;
  }
  const now = new Date().toISOString();
  const existing = !asNew && S.calcHub.selectedScenarioId
    ? S.calcScenarios.find(x => x.id === S.calcHub.selectedScenarioId && x.tool === tool)
    : null;
  if (!existing && S.calcScenarios.length >= 100) {
    toast(L3("बढीमा १०० परिदृश्य मात्र सुरक्षित गर्न सकिन्छ — पुरानो मेटाउनुहोस्।", "You can save up to 100 scenarios — delete an older one first."), { type: "error" });
    return;
  }
  const rec = {
    schema: 1, id: existing ? existing.id : ("calc_" + uid()),
    tool, name: cleanName, calendar: currentCalcCalendar(tool), input,
    createdAt: existing ? existing.createdAt : now, updatedAt: now
  };
  let list = S.calcScenarios.slice();
  if (existing) list = list.map(x => x.id === existing.id ? rec : x);
  else list.push(rec);
  await persistCalcScenarios(list);
  S.calcHub.selectedScenarioId = rec.id;
  await logAudit("calc_scenario", cleanName);
  toast(t("saved"), { type: "success" });
  render();
}
async function openSaveScenarioPrompt(asNew) {
  const def = CALCULATOR_DEFS.find(d => d.id === S.calcHub.activeTool);
  if (!def || def.status !== "ready") {
    toast(L3("यो क्याल्कुलेटर अर्को चरणमा आउँछ", "This calculator arrives in a later phase"), { type: "info" });
    return;
  }
  const existing = !asNew && S.calcHub.selectedScenarioId
    ? S.calcScenarios.find(x => x.id === S.calcHub.selectedScenarioId && x.tool === def.id)
    : null;
  const suggested = existing ? existing.name : defaultScenarioName(def.id, currentCalcCalendar(def.id));
  const name = await promptDialog({
    title: t("calcSave"), label: L3("परिदृश्यको नाम", "Scenario name"),
    hint: L3("इनपुट मात्र सुरक्षित हुन्छ; नतिजा लोड गर्दा पुनः गणना हुन्छ।", "Only inputs are saved; results are recomputed on load."),
    value: suggested, confirmText: t("save")
  });
  if (name == null) return;
  await saveCalcScenario(name, asNew);
}
function loadCalcScenario(id) {
  const sc = S.calcScenarios.find(x => x.id === id);
  if (!sc) return;
  applyCalcScenario(sc);
  toast(L3("परिदृश्य लोड भयो", "Scenario loaded"), { type: "success" });
}
async function renameCalcScenario(id) {
  const sc = S.calcScenarios.find(x => x.id === id);
  if (!sc) return;
  const name = await promptDialog({
    title: L3("नाम परिवर्तन", "Rename"), label: L3("परिदृश्यको नाम", "Scenario name"),
    value: sc.name, confirmText: t("save")
  });
  if (name == null) return;
  const clean = cleanStr(name, 80).trim();
  if (!clean) return;
  await persistCalcScenarios(S.calcScenarios.map(x => x.id === id ? { ...x, name: clean, updatedAt: new Date().toISOString() } : x));
  render();
}
async function duplicateCalcScenario(id) {
  const sc = S.calcScenarios.find(x => x.id === id);
  if (!sc) return;
  if (S.calcScenarios.length >= 100) {
    toast(L3("बढीमा १०० परिदृश्य मात्र सुरक्षित गर्न सकिन्छ — पुरानो मेटाउनुहोस्।", "You can save up to 100 scenarios — delete an older one first."), { type: "error" });
    return;
  }
  const now = new Date().toISOString();
  const copy = {
    ...sc, id: "calc_" + uid(),
    name: cleanStr(sc.name + " · " + L3("प्रतिलिपि", "copy"), 80),
    createdAt: now, updatedAt: now
  };
  await persistCalcScenarios(S.calcScenarios.concat(copy));
  render();
}
async function deleteCalcScenario(id) {
  const sc = S.calcScenarios.find(x => x.id === id);
  if (!sc) return;
  const ok = await confirmDialog({
    title: t("delete"), danger: true, confirmText: t("delete"),
    message: L3(`"${sc.name}" मेट्ने?`, `Delete "${sc.name}"?`)
  });
  if (!ok) return;
  await persistCalcScenarios(S.calcScenarios.filter(x => x.id !== id));
  if (S.calcHub.selectedScenarioId === id) S.calcHub.selectedScenarioId = null;
  toast(t("deleted"), { type: "success" });
  render();
}
function resetActiveCalculator() {
  const tool = S.calcHub.activeTool;
  if (tool === "emi") S.calcHub.emi = defaultEmiInput();
  else if (tool === "sip") S.calcHub.sip = defaultSipInput();
  else if (tool === "goal") S.calcHub.goal = defaultGoalInput();
  else S.calc = defaultFdInterestState();
  S.calcHub.selectedScenarioId = null;
  render();
}
function renderCalculatorScenarioPanel(active) {
  const all = S.calcScenarios.slice().sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
  const limit = S.calcHub.scenarioLimit || 20;
  const rows = all.slice(0, limit);
  const ready = active.status === "ready";
  return `
  <div class="card scenario-card" id="calcScenarioPanel" aria-live="polite">
    <div class="card-head"><h3>${t("calcScenario")}</h3><span class="chip soft">${fmtNum(all.length)}</span></div>
    <div class="scenario-actions">
      <button class="btn primary sm" id="calcSave" ${ready ? "" : "disabled"}>${t("calcSave")}</button>
      <button class="btn ghost sm" id="calcSaveAs" ${ready ? "" : "disabled"}>${t("calcSaveAs")}</button>
      <button class="btn ghost sm" id="calcReset">${t("calcReset")}</button>
    </div>
    ${rows.length ? `<div class="scenario-list">${rows.map(sc => {
      const def = CALCULATOR_DEFS.find(d => d.id === sc.tool);
      return `<div class="scenario-row">
        <div class="scenario-meta"><b>${esc(sc.name)}</b>
          <small>${esc(def ? calculatorLabel(def) : sc.tool)} · ${esc(sc.calendar.toUpperCase())} · ${esc(String(sc.updatedAt).slice(0, 10))}</small></div>
        <div class="scenario-btns">
          <button class="btn ghost sm" data-scenario-action="load" data-scenario-id="${esc(sc.id)}">${L3("लोड", "Load")}</button>
          <button class="btn ghost sm" data-scenario-action="rename" data-scenario-id="${esc(sc.id)}">${L3("नाम", "Rename")}</button>
          <button class="btn ghost sm" data-scenario-action="duplicate" data-scenario-id="${esc(sc.id)}">${t("duplicate")}</button>
          <button class="btn ghost sm danger-text" data-scenario-action="delete" data-scenario-id="${esc(sc.id)}">${t("delete")}</button>
        </div>
      </div>`;
    }).join("")}</div>` : `<p class="muted pad">${L3("अहिले कुनै सुरक्षित परिदृश्य छैन।", "No saved scenarios yet.")}</p>`}
    ${all.length > rows.length ? `<div class="pad"><button class="btn ghost sm" id="calcShowMore">${L3(`थप देखाउनुहोस् (${fmtNum(all.length - rows.length)} बाँकी)`, `Show more (${all.length - rows.length} left)`)}</button></div>` : ""}
  </div>`;
}
function wireCalculatorScenarioPanel(view, active) {
  const save = $("#calcSave", view), saveAs = $("#calcSaveAs", view), reset = $("#calcReset", view), more = $("#calcShowMore", view);
  if (save) save.onclick = () => openSaveScenarioPrompt(false);
  if (saveAs) saveAs.onclick = () => openSaveScenarioPrompt(true);
  if (reset) reset.onclick = resetActiveCalculator;
  if (more) more.onclick = () => { S.calcHub.scenarioLimit = (S.calcHub.scenarioLimit || 20) + 20; render(); };
  $$("[data-scenario-action]", view).forEach(btn => {
    btn.onclick = async () => {
      const id = btn.dataset.scenarioId, action = btn.dataset.scenarioAction;
      if (action === "load") loadCalcScenario(id);
      else if (action === "rename") await renameCalcScenario(id);
      else if (action === "duplicate") await duplicateCalcScenario(id);
      else if (action === "delete") await deleteCalcScenario(id);
    };
  });
}
function renderCalculator(view) {
  const hub = S.calcHub;
  const active = CALCULATOR_DEFS.find(d => d.id === hub.activeTool) || CALCULATOR_DEFS[0];
  hub.activeTool = active.id;
  view.innerHTML = `
    <div class="seg wide calc-tabs" role="tablist" aria-label="${esc(t("calculators"))}">
      ${CALCULATOR_DEFS.map(d => `<button type="button" class="seg-btn ${d.id === active.id ? "on" : ""}" data-calctool="${esc(d.id)}" role="tab" aria-selected="${d.id === active.id}" aria-controls="calcTool"><span class="tab-ico">${d.icon}</span> ${esc(calculatorLabel(d))}</button>`).join("")}
    </div>
    <div id="calcTool"></div>
    ${renderCalculatorScenarioPanel(active)}`;
  $$("[data-calctool]", view).forEach(b => b.onclick = () => {
    if (hub.activeTool !== b.dataset.calctool) hub.selectedScenarioId = null;
    hub.activeTool = b.dataset.calctool;
    render();
  });
  active.render($("#calcTool", view), active);
  wireCalculatorScenarioPanel(view, active);
}
function sipAssumptionText(a) {
  const rateBasis = a.rateConversion === "effective"
    ? L3("प्रभावकारी आवधिक दर", "effective periodic rate")
    : L3("वार्षिक दर ÷ चक्रवृद्धि अवधि", "annual rate ÷ compounding periods");
  const timing = a.timing === "begin"
    ? L3("योगदान अवधिको सुरुमा", "contribution at period start")
    : L3("योगदान अवधिको अन्त्यमा", "contribution at period end");
  const step = a.stepUpRate > 0
    ? L3("वार्षिक वृद्धि", "annual step-up") + " " + fmtNum(a.stepUpRate, 1) + "%"
    : L3("वृद्धि छैन", "no step-up");
  const tail = a.truncatedTailDays > 0
    ? L3("काटिएको", "truncated tail") + " " + fmtNum(a.truncatedTailDays) + " " + L3("दिन", "days")
    : L3("पूरा अवधि मात्र", "whole periods only");
  return [rateBasis, timing, step, tail, a.calendar.toUpperCase(), L3("२ दशमलव पङ्क्ति", "2-decimal rows")].join(" · ");
}
function goalAssumptionText(a) {
  const rateBasis = a.rateConversion === "effective"
    ? L3("प्रभावकारी आवधिक दर", "effective periodic rate")
    : L3("नाममात्र वार्षिक दर", "nominal annual rate");
  const timing = a.timing === "begin"
    ? L3("योगदान अवधिको सुरुमा", "contribution at period start")
    : L3("योगदान अवधिको अन्त्यमा", "contribution at period end");
  return [
    L3("कुल अनुमान; टीडीएस लागू छैन", "Gross planning estimate; no TDS applied"),
    rateBasis, timing, a.calendar.toUpperCase(),
    L3("वार्षिक पङ्क्ति", "annual rows")
  ].join(" · ");
}
function goalModeLabel(mode) {
  return ({
    fv: L3("भविष्य मूल्य", "Future value"),
    pv: L3("आवश्यक वर्तमान मूल्य", "Required present value"),
    cagr: L3("चक्रवृद्धि वार्षिक वृद्धि", "CAGR"),
    pmt: L3("आवश्यक आवधिक योगदान", "Required contribution")
  })[mode] || L3("भविष्य मूल्य", "Future value");
}
function goalModeHint(mode) {
  return ({
    fv: L3("वर्तमान मूल्य, योगदान र दरबाट भविष्य मूल्य निकालिन्छ।", "Future value is solved from the present value, contributions and return."),
    pv: L3("लक्ष्य र योगदानबाट आवश्यक वर्तमान मूल्य निकालिन्छ।", "Required present value is solved from the target and contributions."),
    cagr: L3("वर्तमान मूल्य, लक्ष्य र वर्षबाट आवश्यक वार्षिक वृद्धि निकालिन्छ।", "CAGR is solved from present value, target and years."),
    pmt: L3("लक्ष्य पूरा गर्न आवश्यक आवधिक योगदान निकालिन्छ।", "Required periodic contribution is solved to close the goal gap.")
  })[mode] || "";
}
function renderSipCalculator(container, def) {
  const d = sanitizeSipInput(S.calcHub.sip) || defaultSipInput();
  S.calcHub.sip = d;
  const opt = (v, label, sel) => `<option value="${v}" ${String(sel) === String(v) ? "selected" : ""}>${esc(label)}</option>`;
  const periodsOff = d.mode === "dates" ? "disabled" : "";
  const datesOff = d.mode === "periods" ? "disabled" : "";
  container.innerHTML = `
  <div class="card calc-card">
    <div class="card-head"><h3>${def.icon} ${esc(calculatorLabel(def))}</h3><span class="chip soft">${d.calendar === "bs" ? "BS" : "AD"}</span></div>
    <div class="field-row">
      <div class="field"><label>${L3("गणना आधार", "Compute by")}</label>
        <select id="sipMode" class="input">${opt("periods", L3("किस्ता संख्या", "Number of periods"), d.mode)}${opt("dates", L3("सुरु / अन्त्य मिति", "Start / end dates"), d.mode)}</select>
      </div>
      <div class="field"><label>${L3("सुरु लगानी (वैकल्पिक)", "Initial lump sum (optional)")}</label><input id="sipInitial" class="input" inputmode="decimal" value="${esc(d.initial)}"></div>
    </div>
    <div class="field-row">
      <div class="field"><label>${L3("आवधिक योगदान", "Periodic contribution")}</label><input id="sipPmt" class="input amt big" inputmode="decimal" value="${esc(d.contribution)}"></div>
      <div class="field"><label>${L3("वार्षिक दर (%)", "Annual rate (%)")}</label><input id="sipRate" class="input" inputmode="decimal" value="${esc(d.annualRate)}"></div>
    </div>
    <div class="field-row">
      <div class="field"><label>${L3("योगदान आवृत्ति", "Contribution frequency")}</label>
        <select id="sipFreq" class="input">${opt(12, L3("मासिक", "Monthly"), d.periodsPerYear)}${opt(4, L3("त्रैमासिक", "Quarterly"), d.periodsPerYear)}${opt(2, L3("अर्धवार्षिक", "Half-yearly"), d.periodsPerYear)}${opt(1, L3("वार्षिक", "Yearly"), d.periodsPerYear)}</select>
      </div>
      <div class="field"><label>${L3("चक्रवृद्धि आवृत्ति", "Compounding frequency")}</label>
        <select id="sipComp" class="input">${opt(12, L3("मासिक", "Monthly"), d.compoundingPerYear)}${opt(4, L3("त्रैमासिक", "Quarterly"), d.compoundingPerYear)}${opt(2, L3("अर्धवार्षिक", "Half-yearly"), d.compoundingPerYear)}${opt(1, L3("वार्षिक", "Yearly"), d.compoundingPerYear)}</select>
      </div>
    </div>
    <div class="field-row">
      <div class="field"><label>${L3("दर रूपान्तरण", "Rate conversion")}</label>
        <select id="sipConv" class="input">${opt("nominal", L3("नाममात्र", "Nominal"), d.rateConversion)}${opt("effective", L3("प्रभावकारी", "Effective"), d.rateConversion)}</select>
      </div>
      <div class="field"><label>${L3("योगदान समय", "Contribution timing")}</label>
        <select id="sipTiming" class="input">${opt("end", L3("अवधिको अन्त्यमा", "End"), d.timing)}${opt("begin", L3("अवधिको सुरुमा", "Beginning"), d.timing)}</select>
      </div>
    </div>
    <div class="field-row">
      <div class="field"><label>${L3("पात्रो", "Calendar")}</label>
        <select id="sipCal" class="input">${opt("bs", "BS / " + L3("वि.सं.", "Bikram Sambat"), d.calendar)}${opt("ad", "AD / " + L3("ई.सं.", "Gregorian"), d.calendar)}</select>
      </div>
      <div class="field"><label>${L3("सुरु मिति", "Start date")}</label>
        <input id="sipStart" class="input" value="${esc(d.startDate)}" placeholder="YYYY-MM-DD" autocomplete="off">
        <small class="hint" id="sipStartHint">${esc(emiDateHint(d))}</small>
      </div>
    </div>
    <div class="field-row">
      <div class="field"><label>${L3("किस्ता संख्या", "Number of periods")}</label><input id="sipN" class="input" inputmode="numeric" value="${esc(d.periods)}" ${periodsOff}></div>
      <div class="field"><label>${L3("अन्त्य मिति", "End date")}</label><input id="sipEnd" class="input" value="${esc(d.endDate || "")}" placeholder="YYYY-MM-DD" autocomplete="off" ${datesOff}></div>
    </div>
    <div class="field-row">
      <div class="field"><label>${L3("वार्षिक वृद्धि (%)", "Annual step-up (%)")}</label><input id="sipStep" class="input" inputmode="decimal" value="${esc(d.stepUpRate)}"></div>
      <div class="field"><label>${L3("अनुमान", "Estimate")}</label><p class="hint inline">${L3("पूरा अवधि मात्र; आंशिक अवधिमा ब्याज जोडिँदैन।", "Whole periods only; no partial-period interest.")}</p></div>
    </div>
    <div class="calc-actions">
      <button type="button" class="btn primary" id="sipGo">= ${L3("गणना गर्नुहोस्", "Calculate")}</button>
      <button type="button" class="btn ghost" id="sipReset">↺ ${t("reset")}</button>
    </div>
  </div>
  <div id="sipOut" aria-live="polite"></div>`;

  const g = id => $("#" + id, container);
  const readSipForm = () => {
    const raw = {
      mode: g("sipMode").value,
      initial: g("sipInitial").value ? parseAmount(g("sipInitial").value) : 0,
      contribution: parseAmount(g("sipPmt").value),
      annualRate: parseFloat(toEnDigits(g("sipRate").value)),
      periods: parseInt(toEnDigits(g("sipN").value), 10),
      periodsPerYear: parseInt(g("sipFreq").value, 10),
      compoundingPerYear: parseInt(g("sipComp").value, 10),
      rateConversion: g("sipConv").value,
      timing: g("sipTiming").value,
      calendar: g("sipCal").value,
      startDate: g("sipStart").value.trim(),
      endDate: g("sipEnd").value.trim(),
      stepUpRate: g("sipStep").value ? parseFloat(toEnDigits(g("sipStep").value)) : 0
    };
    S.calcHub.sip = sanitizeSipInput(raw) || raw;
    return sanitizeSipInput(raw);
  };
  const renderSipResult = (out, input, result) => {
    const sum = result.summary, a = result.assumptions;
    const lastContribution = result.rows.length ? result.rows[result.rows.length - 1].contribution : input.contribution;
    out.innerHTML = `
    <div class="calc-results">
      <div class="calc-hero sip-hero">
        <div class="ch-grad"></div>
        <div class="ch-body">
          <span>${L3("परिपक्वता मूल्य", "Maturity value")}</span>
          <div class="ch-amount">${fmtMoney(sum.maturityValue, 2)}</div>
          <div class="ch-sub">${esc(words(sum.maturityValue))}</div>
          <div class="ch-grid">
            <div><span>${L3("कुल योगदान", "Total contributions")}</span><b>${fmtMoney(sum.totalContributions, 2)}</b></div>
            <div><span>${L3("कुल ब्याज", "Total interest")}</span><b>${fmtMoney(sum.totalInterest, 2)}</b></div>
            <div><span>${L3("प्रभावकारी वार्षिक प्रतिफल", "Effective annual yield")}</span><b>${fmtNum(sum.effectiveAnnualYield, 2)}%</b></div>
          </div>
        </div>
      </div>
      <div class="grid stats four">
        ${statCard({ label: L3("सुरु लगानी", "Initial lump sum"), value: fmtMoney(sum.initial, 0), sub: L3("वैकल्पिक", "optional"), icon: "◈" })}
        ${statCard({ label: L3("अन्तिम योगदान", "Final contribution"), value: fmtMoney(lastContribution, 0), sub: L3("वृद्धिसहित", "after step-up"), icon: "↗", tone: "tone-green" })}
        ${statCard({ label: L3("काटिएको अवधि", "Truncated tail"), value: fmtNum(sum.truncatedTailDays), sub: L3("दिन", "days"), icon: "⏱", tone: "tone-amber" })}
        ${statCard({ label: L3("गणना आधार", "Compute by"), value: esc(a.mode === "dates" ? L3("मिति", "Dates") : L3("किस्ता", "Periods")), sub: `${fmtNum(sum.periods)} ${L3("अवधि", "periods")}`, icon: "▦" })}
      </div>
      <div class="card">
        <div class="card-head"><h3>${L3("योगदान तालिका", "Contribution schedule")}</h3>
          <div class="row-gap">
            <button type="button" class="btn ghost sm" id="sipCsv">⤓ ${t("csv")}</button>
            <button type="button" class="btn ghost sm" id="sipPrint">⎙ ${t("print")}</button>
          </div>
        </div>
        <div class="table-wrap"><table class="table">
          <thead><tr><th scope="col">#</th><th scope="col">${L3("मिति", "Due date")}</th><th scope="col" class="r">${L3("सुरु", "Opening")}</th><th scope="col" class="r">${L3("योगदान", "Contribution")}</th><th scope="col" class="r">${L3("ब्याज", "Interest")}</th><th scope="col" class="r">${L3("बाँकी", "Closing")}</th></tr></thead>
          <tbody>${result.rows.map(r => `<tr>
            <td>${fmtNum(r.index)}</td>
            <td>${esc(formatCalendarDate(r.dueDate, input.calendar, "short"))}</td>
            <td class="r">${fmtMoney(r.opening, 2)}</td>
            <td class="r b">${fmtMoney(r.contribution, 2)}</td>
            <td class="r">${fmtMoney(r.interest, 2)}</td>
            <td class="r">${fmtMoney(r.closing, 2)}</td>
          </tr>`).join("")}</tbody>
          <tfoot><tr><td colspan="3"><b>${t("total")}</b></td><td class="r b">${fmtMoney(sum.totalContributions - sum.initial, 2)}</td><td class="r b">${fmtMoney(sum.totalInterest, 2)}</td><td class="r b">${fmtMoney(sum.maturityValue, 2)}</td></tr></tfoot>
        </table></div>
        <p class="note-line">${esc(sipAssumptionText(a))}</p>
      </div>
    </div>`;
    const csvRows = [
      [L3("आवर्ती / SIP", "RD / SIP")],
      [L3("गणना आधार", "Compute by"), a.mode],
      [L3("सुरु लगानी", "Initial"), input.initial],
      [L3("आवधिक योगदान", "Contribution"), input.contribution],
      [L3("वार्षिक दर (%)", "Annual rate (%)"), input.annualRate],
      [L3("योगदान आवृत्ति", "Contribution frequency"), input.periodsPerYear],
      [L3("चक्रवृद्धि आवृत्ति", "Compounding frequency"), input.compoundingPerYear],
      [L3("वार्षिक वृद्धि (%)", "Annual step-up (%)"), a.stepUpRate],
      [L3("मान्यताहरू", "Assumptions"), sipAssumptionText(a)],
      [],
      ["#", "Due date", "Opening", "Contribution", "Interest", "Closing"]
    ].concat(result.rows.map(r => [r.index, r.dueDate, r.opening.toFixed(2), r.contribution.toFixed(2), r.interest.toFixed(2), r.closing.toFixed(2)]));
    g("sipCsv").onclick = () => downloadCsvText(toCSV(csvRows), `sip-schedule-${stamp()}.csv`);
    g("sipPrint").onclick = () => printHtml(L3("आवर्ती / SIP", "RD / SIP"), `
      <h2>${esc(calculatorLabel(def))}</h2>
      <p>${L3("परिपक्वता मूल्य", "Maturity value")}: <b>${esc(fmtMoney(sum.maturityValue, 2))}</b> · ${L3("कुल योगदान", "Total contributions")}: <b>${esc(fmtMoney(sum.totalContributions, 2))}</b> · ${L3("कुल ब्याज", "Total interest")}: <b>${esc(fmtMoney(sum.totalInterest, 2))}</b></p>
      <p>${L3("सुरु मिति", "Start date")}: <b>${esc(formatCalendarDate(input.startDate, input.calendar, "long"))}</b> · ${L3("अन्तिम मिति", "Maturity date")}: <b>${esc(formatCalendarDate(sum.maturityDate, input.calendar, "long"))}</b></p>
      <p>${esc(sipAssumptionText(a))}</p>
      <table class="pt"><thead><tr><th>#</th><th>${L3("मिति", "Due")}</th><th class="r">${L3("सुरु", "Opening")}</th><th class="r">${L3("योगदान", "Contribution")}</th><th class="r">${L3("ब्याज", "Interest")}</th><th class="r">${L3("बाँकी", "Closing")}</th></tr></thead>
        <tbody>${result.rows.map(r => `<tr><td>${r.index}</td><td>${esc(formatCalendarDate(r.dueDate, input.calendar, "short"))}</td><td class="r">${esc(fmtMoney(r.opening, 2))}</td><td class="r">${esc(fmtMoney(r.contribution, 2))}</td><td class="r">${esc(fmtMoney(r.interest, 2))}</td><td class="r">${esc(fmtMoney(r.closing, 2))}</td></tr>`).join("")}</tbody>
      </table>`, { wide: true });
  };
  const run = () => {
    const input = readSipForm();
    const out = g("sipOut");
    const hint = g("sipStartHint");
    if (hint) hint.textContent = emiDateHint(input || S.calcHub.sip);
    if (!input) {
      out.innerHTML = `<div class="card warn-card"><p>⚠ ${esc(L3("मान्य रकम, दर, अवधि र मिति हाल्नुहोस्।", "Enter a valid amount, rate, term and date."))}</p></div>`;
      return;
    }
    const dueDates = buildContributionDueDates(input.startDate, input.calendar, input.periods, input.periodsPerYear, input.timing);
    if (dueDates.length !== input.periods) {
      out.innerHTML = `<div class="card warn-card"><p>⚠ ${esc(L3("मिति तालिका बनाउन सकिएन।", "Could not build the due-date schedule."))}</p></div>`;
      return;
    }
    let maturityDate = dueDates[dueDates.length - 1];
    if (input.timing === "begin") {
      const sObj = parseCalendarDate(input.startDate, input.calendar);
      const mObj = sObj ? addCalendarMonths(sObj, Math.round(input.periods * (12 / input.periodsPerYear)), input.calendar) : null;
      if (mObj) maturityDate = input.calendar === "bs" ? bsKey(mObj.y, mObj.m, mObj.d) : adKey(mObj.y, mObj.m, mObj.d);
    }
    let result;
    try {
      result = FINANCE_CALC.recurringDepositSchedule({ ...input, dueDates, maturityDate });
    } catch (err) {
      out.innerHTML = `<div class="card warn-card"><p>⚠ ${esc(err.message)}</p></div>`;
      return;
    }
    renderSipResult(out, input, result);
  };
  const onModeChange = () => {
    readSipForm();
    const periodsMode = g("sipMode").value === "periods";
    g("sipN").disabled = !periodsMode;
    g("sipEnd").disabled = periodsMode;
    run();
  };
  const onCalendarChange = () => {
    const oldCal = S.calcHub.sip && S.calcHub.sip.calendar === "ad" ? "ad" : "bs";
    const newCal = g("sipCal").value;
    g("sipStart").value = convertCalendarInputValue(g("sipStart").value, oldCal, newCal);
    g("sipEnd").value = convertCalendarInputValue(g("sipEnd").value, oldCal, newCal);
    run();
  };
  ["sipInitial", "sipPmt", "sipRate", "sipN", "sipStep"].forEach(id => g(id).addEventListener("input", debounce(run, 250)));
  ["sipStart", "sipEnd"].forEach(id => g(id).addEventListener("input", debounce(run, 250)));
  ["sipFreq", "sipComp", "sipConv", "sipTiming"].forEach(id => g(id).addEventListener("change", run));
  g("sipMode").addEventListener("change", onModeChange);
  g("sipCal").addEventListener("change", onCalendarChange);
  g("sipGo").onclick = run;
  g("sipReset").onclick = () => { S.calcHub.sip = defaultSipInput(); S.calcHub.selectedScenarioId = null; render(); };
  run();
}

function renderGoalCalculator(container, def) {
  const d = sanitizeGoalInput(S.calcHub.goal) || defaultGoalInput();
  S.calcHub.goal = d;
  const opt = (v, label, sel) => `<option value="${v}" ${String(sel) === String(v) ? "selected" : ""}>${esc(label)}</option>`;
  container.innerHTML = `
  <div class="card calc-card">
    <div class="card-head"><h3>${def.icon} ${esc(calculatorLabel(def))}</h3><span class="chip soft">${d.calendar === "bs" ? "BS" : "AD"}</span></div>
    <div class="field-row">
      <div class="field"><label>${L3("के निकाल्ने?", "Solve for")}</label>
        <select id="goalMode" class="input">${opt("fv", L3("भविष्य मूल्य", "Future value"), d.mode)}${opt("pv", L3("आवश्यक वर्तमान मूल्य", "Required present value"), d.mode)}${opt("cagr", "CAGR", d.mode)}${opt("pmt", L3("आवश्यक योगदान", "Required contribution"), d.mode)}</select>
        <small class="hint" id="goalModeHint">${esc(goalModeHint(d.mode))}</small>
      </div>
      <div class="field"><label>${L3("पात्रो", "Calendar")}</label>
        <select id="goalCal" class="input">${opt("bs", "BS / " + L3("वि.सं.", "Bikram Sambat"), d.calendar)}${opt("ad", "AD / " + L3("ई.सं.", "Gregorian"), d.calendar)}</select>
      </div>
    </div>
    <div class="field-row">
      <div class="field"><label>${L3("वर्तमान मूल्य", "Present value")}</label><input id="goalPv" class="input amt big" inputmode="decimal" value="${esc(d.presentValue)}"></div>
      <div class="field"><label>${L3("लक्ष्य रकम", "Target future value")}</label><input id="goalTarget" class="input amt big" inputmode="decimal" value="${esc(d.targetValue)}"></div>
    </div>
    <div class="field-row">
      <div class="field"><label>${L3("वार्षिक प्रतिफल (%)", "Annual return (%)")}</label><input id="goalRate" class="input" inputmode="decimal" value="${esc(d.annualRate)}"></div>
      <div class="field"><label>${L3("मुद्रास्फीति (%)", "Inflation (%)")}</label><input id="goalInflation" class="input" inputmode="decimal" value="${esc(d.inflationRate)}"></div>
    </div>
    <div class="field-row">
      <div class="field"><label>${L3("वर्ष", "Years")}</label><input id="goalYears" class="input" inputmode="numeric" value="${esc(d.years)}"></div>
      <div class="field"><label>${L3("आवधिक योगदान", "Periodic contribution")}</label><input id="goalPmt" class="input" inputmode="decimal" value="${esc(d.contribution)}"></div>
    </div>
    <div class="field-row">
      <div class="field"><label>${L3("योगदान आवृत्ति", "Contribution frequency")}</label>
        <select id="goalFreq" class="input">${opt(12, L3("मासिक", "Monthly"), d.periodsPerYear)}${opt(4, L3("त्रैमासिक", "Quarterly"), d.periodsPerYear)}${opt(2, L3("अर्धवार्षिक", "Half-yearly"), d.periodsPerYear)}${opt(1, L3("वार्षिक", "Yearly"), d.periodsPerYear)}</select>
      </div>
      <div class="field"><label>${L3("योगदान समय", "Contribution timing")}</label>
        <select id="goalTiming" class="input">${opt("end", L3("अवधिको अन्त्यमा", "End"), d.timing)}${opt("begin", L3("अवधिको सुरुमा", "Beginning"), d.timing)}</select>
      </div>
    </div>
    <div class="field-row">
      <div class="field"><label>${L3("दर रूपान्तरण", "Rate conversion")}</label>
        <select id="goalConv" class="input">${opt("nominal", L3("नाममात्र", "Nominal"), d.rateConversion)}${opt("effective", L3("प्रभावकारी", "Effective"), d.rateConversion)}</select>
      </div>
      <div class="field"><label>${L3("सुरु मिति", "Start date")}</label>
        <input id="goalStart" class="input" value="${esc(d.startDate)}" placeholder="YYYY-MM-DD" autocomplete="off">
        <small class="hint" id="goalStartHint">${esc(emiDateHint(d))}</small>
      </div>
    </div>
    <div class="calc-actions">
      <button type="button" class="btn primary" id="goalGo">= ${L3("गणना गर्नुहोस्", "Calculate")}</button>
      <button type="button" class="btn ghost" id="goalReset">↺ ${t("reset")}</button>
    </div>
  </div>
  <div id="goalOut" aria-live="polite"></div>`;

  const g = id => $("#" + id, container);
  const readGoalForm = () => {
    const raw = {
      mode: g("goalMode").value,
      presentValue: g("goalPv").value ? parseAmount(g("goalPv").value) : 0,
      targetValue: g("goalTarget").value ? parseAmount(g("goalTarget").value) : 0,
      annualRate: parseFloat(toEnDigits(g("goalRate").value)),
      inflationRate: g("goalInflation").value ? parseFloat(toEnDigits(g("goalInflation").value)) : 0,
      years: parseInt(toEnDigits(g("goalYears").value), 10),
      contribution: g("goalPmt").value ? parseAmount(g("goalPmt").value) : 0,
      periodsPerYear: parseInt(g("goalFreq").value, 10),
      rateConversion: g("goalConv").value,
      timing: g("goalTiming").value,
      calendar: g("goalCal").value,
      startDate: g("goalStart").value.trim()
    };
    S.calcHub.goal = sanitizeGoalInput(raw) || raw;
    return sanitizeGoalInput(raw);
  };
  const renderGoalResult = (out, input, projection, solvedValue, solvedLabel) => {
    const sum = projection.summary, a = projection.assumptions;
    const isCagr = input.mode === "cagr";
    const solvedDisplay = isCagr ? fmtNum(solvedValue, 2) + "%" : fmtMoney(solvedValue, 2);
    out.innerHTML = `
    <div class="calc-results">
      <div class="calc-hero goal-hero">
        <div class="ch-grad"></div>
        <div class="ch-body">
          <span>${esc(solvedLabel)}</span>
          <div class="ch-amount">${esc(solvedDisplay)}</div>
          <div class="ch-sub">${isCagr ? esc(L3("आवश्यक वार्षिक वृद्धि", "required annual growth")) : esc(words(solvedValue))}</div>
          <div class="ch-grid">
            <div><span>${L3("नाममात्र भविष्य मूल्य", "Nominal future value")}</span><b>${fmtMoney(sum.nominalFutureValue, 2)}</b></div>
            <div><span>${L3("वास्तविक मूल्य", "Inflation-adjusted value")}</span><b>${fmtMoney(sum.realFutureValue, 2)}</b></div>
            <div><span>${L3("खाडल / बचत", "Gap / surplus")}</span><b>${fmtMoney(sum.gap, 2)}</b></div>
          </div>
        </div>
      </div>
      <div class="grid stats four">
        ${statCard({ label: L3("प्रभावकारी वार्षिक दर", "Effective annual rate"), value: fmtNum(sum.effectiveAnnualRate, 2) + "%", sub: `${L3("दर", "Rate")} ${fmtNum(input.annualRate, 2)}%`, icon: "%", tone: "tone-green" })}
        ${statCard({ label: L3("वास्तविक प्रतिफल", "Real return"), value: fmtNum(sum.realReturn, 2) + "%", sub: L3("मुद्रास्फीतिपछि", "after inflation"), icon: "◈" })}
        ${statCard({ label: L3("मुद्रास्फीति", "Inflation"), value: fmtNum(input.inflationRate, 2) + "%", sub: `${fmtNum(input.years)} ${L3("वर्ष", "years")}`, icon: "↑", tone: "tone-rose" })}
        ${statCard({ label: L3("योगदान", "Contribution"), value: fmtMoney(input.contribution, 0), sub: `${fmtNum(input.periodsPerYear)}× / ${L3("वर्ष", "year")}`, icon: "↗", tone: "tone-amber" })}
      </div>
      <div class="card">
        <div class="card-head"><h3>${L3("वार्षिक प्रक्षेपण", "Annual projection")}</h3>
          <div class="row-gap">
            <button type="button" class="btn ghost sm" id="goalCsv">⤓ ${t("csv")}</button>
            <button type="button" class="btn ghost sm" id="goalPrint">⎙ ${t("print")}</button>
          </div>
        </div>
        <div class="table-wrap"><table class="table">
          <thead><tr><th scope="col">${L3("वर्ष", "Year")}</th><th scope="col" class="r">${L3("सुरु", "Opening")}</th><th scope="col" class="r">${L3("योगदान", "Contributions")}</th><th scope="col" class="r">${L3("वृद्धि", "Growth")}</th><th scope="col" class="r">${L3("अन्त्य", "Closing")}</th><th scope="col" class="r">${L3("वास्तविक", "Real")}</th></tr></thead>
          <tbody>${projection.rows.map(r => `<tr>
            <td>${esc(r.label)}</td>
            <td class="r">${fmtMoney(r.opening, 2)}</td>
            <td class="r">${fmtMoney(r.contributions, 2)}</td>
            <td class="r">${fmtMoney(r.interest, 2)}</td>
            <td class="r b">${fmtMoney(r.closing, 2)}</td>
            <td class="r">${fmtMoney(r.realClosing, 2)}</td>
          </tr>`).join("")}</tbody>
        </table></div>
        <p class="note-line">${esc(goalAssumptionText(a))}</p>
      </div>
    </div>`;
    const csvRows = [
      [L3("लक्ष्य योजना", "Goal planner")],
      [L3("के निकाल्ने?", "Solve for"), solvedLabel],
      [L3("नतिजा", "Result"), solvedDisplay],
      [L3("वर्तमान मूल्य", "Present value"), input.presentValue],
      [L3("लक्ष्य रकम", "Target"), input.targetValue],
      [L3("वार्षिक प्रतिफल (%)", "Annual return (%)"), input.annualRate],
      [L3("मुद्रास्फीति (%)", "Inflation (%)"), input.inflationRate],
      [L3("वर्ष", "Years"), input.years],
      [L3("योगदान", "Contribution"), input.contribution],
      [L3("मान्यताहरू", "Assumptions"), goalAssumptionText(a)],
      [],
      ["Year", "Opening", "Contributions", "Growth", "Closing", "Real"]
    ].concat(projection.rows.map(r => [r.label, r.opening.toFixed(2), r.contributions.toFixed(2), r.interest.toFixed(2), r.closing.toFixed(2), r.realClosing.toFixed(2)]));
    g("goalCsv").onclick = () => downloadCsvText(toCSV(csvRows), `goal-projection-${stamp()}.csv`);
    g("goalPrint").onclick = () => printHtml(L3("लक्ष्य योजना", "Goal planner"), `
      <h2>${esc(calculatorLabel(def))}</h2>
      <p>${esc(solvedLabel)}: <b>${esc(solvedDisplay)}</b></p>
      <p>${L3("नाममात्र भविष्य मूल्य", "Nominal future value")}: <b>${esc(fmtMoney(sum.nominalFutureValue, 2))}</b> · ${L3("वास्तविक मूल्य", "Real value")}: <b>${esc(fmtMoney(sum.realFutureValue, 2))}</b> · ${L3("खाडल / बचत", "Gap / surplus")}: <b>${esc(fmtMoney(sum.gap, 2))}</b></p>
      <p>${L3("सुरु मिति", "Start date")}: <b>${esc(formatCalendarDate(input.startDate, input.calendar, "long"))}</b> · ${L3("वर्ष", "Years")}: <b>${esc(fmtNum(input.years))}</b></p>
      <p>${esc(goalAssumptionText(a))}</p>
      <table class="pt"><thead><tr><th>${L3("वर्ष", "Year")}</th><th class="r">${L3("सुरु", "Opening")}</th><th class="r">${L3("योगदान", "Contributions")}</th><th class="r">${L3("वृद्धि", "Growth")}</th><th class="r">${L3("अन्त्य", "Closing")}</th><th class="r">${L3("वास्तविक", "Real")}</th></tr></thead>
        <tbody>${projection.rows.map(r => `<tr><td>${esc(r.label)}</td><td class="r">${esc(fmtMoney(r.opening, 2))}</td><td class="r">${esc(fmtMoney(r.contributions, 2))}</td><td class="r">${esc(fmtMoney(r.interest, 2))}</td><td class="r">${esc(fmtMoney(r.closing, 2))}</td><td class="r">${esc(fmtMoney(r.realClosing, 2))}</td></tr>`).join("")}</tbody>
      </table>`, { wide: true });
  };
  const run = () => {
    const input = readGoalForm();
    const out = g("goalOut");
    const hint = g("goalStartHint");
    const modeHint = g("goalModeHint");
    if (hint) hint.textContent = emiDateHint(input || S.calcHub.goal);
    if (modeHint) modeHint.textContent = goalModeHint(g("goalMode").value);
    if (!input) {
      out.innerHTML = `<div class="card warn-card"><p>⚠ ${esc(L3("मान्य रकम, दर, वर्ष र मिति हाल्नुहोस्।", "Enter a valid amount, rate, years and date."))}</p></div>`;
      return;
    }
    const yearLabels = buildGoalYearLabels(input.startDate, input.calendar, input.years);
    let solvedValue, projection;
    try {
      if (input.mode === "fv") {
        solvedValue = FINANCE_CALC.solveFutureValue({ ...input, yearLabels });
        projection = FINANCE_CALC.goalProjection({ ...input, yearLabels });
      } else if (input.mode === "pv") {
        solvedValue = FINANCE_CALC.solvePresentValue(input);
        projection = FINANCE_CALC.goalProjection({ ...input, presentValue: Math.max(0, solvedValue), yearLabels });
      } else if (input.mode === "cagr") {
        solvedValue = FINANCE_CALC.solveCagr({ presentValue: input.presentValue, futureValue: input.targetValue, years: input.years });
        projection = FINANCE_CALC.goalProjection({ ...input, annualRate: Math.max(0, solvedValue), contribution: 0, rateConversion: "effective", yearLabels });
      } else {
        solvedValue = FINANCE_CALC.solveRequiredContribution(input);
        projection = FINANCE_CALC.goalProjection({ ...input, contribution: Math.max(0, solvedValue), yearLabels });
      }
    } catch (err) {
      out.innerHTML = `<div class="card warn-card"><p>⚠ ${esc(err.message)}</p></div>`;
      return;
    }
    renderGoalResult(out, input, projection, solvedValue, goalModeLabel(input.mode));
  };
  const syncGoalModeFields = () => {
    const mode = g("goalMode").value;
    const hintEl = g("goalModeHint");
    if (hintEl) hintEl.textContent = goalModeHint(mode);
    g("goalPv").disabled = mode === "pv";
    g("goalTarget").disabled = mode === "fv";
    g("goalRate").disabled = mode === "cagr";
    g("goalPmt").disabled = mode === "pmt" || mode === "cagr";
  };
  const onCalendarChange = () => {
    const oldCal = S.calcHub.goal && S.calcHub.goal.calendar === "ad" ? "ad" : "bs";
    const newCal = g("goalCal").value;
    g("goalStart").value = convertCalendarInputValue(g("goalStart").value, oldCal, newCal);
    run();
  };
  ["goalPv", "goalTarget", "goalRate", "goalInflation", "goalYears", "goalPmt"].forEach(id => g(id).addEventListener("input", debounce(run, 250)));
  g("goalStart").addEventListener("input", debounce(run, 250));
  ["goalFreq", "goalConv", "goalTiming"].forEach(id => g(id).addEventListener("change", run));
  g("goalMode").addEventListener("change", () => { syncGoalModeFields(); run(); });
  g("goalCal").addEventListener("change", onCalendarChange);
  g("goalGo").onclick = run;
  g("goalReset").onclick = () => { S.calcHub.goal = defaultGoalInput(); S.calcHub.selectedScenarioId = null; render(); };
  syncGoalModeFields();
  run();
}

function emiDateHint(d) {
  if (d.calendar === "bs") return L3("वि.सं. २०००–२१९९ · 2082-01-01", "BS 2000–2199 · 2082-01-01");
  return L3("ए.डी. १९००–२२०० · 2026-01-31", "AD 1900–2200 · 2026-01-31");
}
function emiAssumptionText(a) {
  const rateBasis = a.rateConversion === "effective"
    ? L3("प्रभावकारी आवधिक दर", "effective periodic rate")
    : L3("वार्षिक दर ÷ वर्षमा अवधि", "annual rate ÷ periods per year");
  const timing = a.timing === "advance"
    ? L3("पहिलो किस्ता सुरु मितिमा", "first instalment on start date")
    : L3("पहिलो किस्ता पहिलो अवधिको अन्त्यमा", "first instalment at end of first period");
  const rounding = L3("प्रति पङ्क्ति २ दशमलव; अन्तिम किस्ता समायोजित", "2 decimals per row; final instalment adjusted");
  return rateBasis + " · " + timing + " · " + (a.calendar === "bs" ? "BS" : "AD") + " · " + rounding;
}
function renderEmiCalculator(container, def) {
  const d = sanitizeEmiInput(S.calcHub.emi) || defaultEmiInput();
  S.calcHub.emi = d;
  const opt = (v, label, sel) => `<option value="${v}" ${String(sel) === String(v) ? "selected" : ""}>${esc(label)}</option>`;
  container.innerHTML = `
  <div class="card calc-card">
    <div class="card-head"><h3>${def.icon} ${esc(calculatorLabel(def))}</h3><span class="chip soft">${d.calendar === "bs" ? "BS" : "AD"}</span></div>
    <div class="field-row">
      <div class="field"><label>${L3("साँवा (रु.)", "Principal (Rs)")}</label><input id="emiP" class="input amt big" inputmode="decimal" value="${esc(d.principal)}"></div>
      <div class="field"><label>${L3("वार्षिक दर (%)", "Annual rate (%)")}</label><input id="emiR" class="input" inputmode="decimal" value="${esc(d.annualRate)}"></div>
    </div>
    <div class="field-row">
      <div class="field"><label>${L3("किस्ता संख्या", "Number of instalments")}</label><input id="emiN" class="input" inputmode="numeric" value="${esc(d.periods)}"></div>
      <div class="field"><label>${L3("भुक्तानी आवृत्ति", "Payment frequency")}</label>
        <select id="emiFreq" class="input">${opt(12, L3("मासिक", "Monthly"), d.periodsPerYear)}${opt(4, L3("त्रैमासिक", "Quarterly"), d.periodsPerYear)}${opt(2, L3("अर्धवार्षिक", "Half-yearly"), d.periodsPerYear)}${opt(1, L3("वार्षिक", "Yearly"), d.periodsPerYear)}</select>
      </div>
    </div>
    <div class="field-row">
      <div class="field"><label>${L3("दर रूपान्तरण", "Rate conversion")}</label>
        <select id="emiConv" class="input">${opt("nominal", L3("नाममात्र (वार्षिक ÷ अवधि)", "Nominal (annual ÷ periods)"), d.rateConversion)}${opt("effective", L3("प्रभावकारी आवधिक", "Effective periodic"), d.rateConversion)}</select>
      </div>
      <div class="field"><label>${L3("भुक्तानी समय", "Payment timing")}</label>
        <select id="emiTiming" class="input">${opt("arrears", L3("अवधिको अन्त्यमा", "Arrears / end"), d.timing)}${opt("advance", L3("सुरु मितिमा अग्रिम", "Advance / start"), d.timing)}</select>
      </div>
    </div>
    <div class="field-row">
      <div class="field"><label>${L3("पात्रो", "Calendar")}</label>
        <select id="emiCal" class="input">${opt("bs", "BS / " + L3("वि.सं.", "Bikram Sambat"), d.calendar)}${opt("ad", "AD / " + L3("ई.सं.", "Gregorian"), d.calendar)}</select>
      </div>
      <div class="field"><label>${L3("सुरु मिति", "Start date")}</label>
        <input id="emiStart" class="input" value="${esc(d.startDate)}" placeholder="YYYY-MM-DD" autocomplete="off">
        <small class="hint" id="emiStartHint">${esc(emiDateHint(d))}</small>
      </div>
    </div>
    <div class="field-row">
      <div class="field"><label>${L3("अग्रिम शुल्क (वैकल्पिक)", "Upfront fee (optional)")}</label><input id="emiFee" class="input" inputmode="decimal" value="${esc(d.fee)}"></div>
      <div class="field"><label>${L3("अनुमान", "Estimate")}</label><p class="hint inline">${L3("बैंकको उद्धरण होइन। शुल्क APR मा समावेश छैन।", "Not a bank quote. Fee is excluded from APR.")}</p></div>
    </div>
    <div class="calc-actions">
      <button class="btn primary" id="emiGo">= ${L3("गणना गर्नुहोस्", "Calculate")}</button>
      <button class="btn ghost" id="emiReset">↺ ${t("reset")}</button>
    </div>
  </div>
  <div id="emiOut" aria-live="polite"></div>`;

  const g = id => $("#" + id, container);
  const readEmiForm = () => {
    const raw = {
      principal: parseAmount(g("emiP").value),
      annualRate: parseFloat(toEnDigits(g("emiR").value)),
      periods: parseInt(toEnDigits(g("emiN").value), 10),
      periodsPerYear: parseInt(g("emiFreq").value, 10),
      rateConversion: g("emiConv").value,
      timing: g("emiTiming").value,
      calendar: g("emiCal").value,
      startDate: g("emiStart").value.trim(),
      fee: g("emiFee").value ? parseAmount(g("emiFee").value) : 0
    };
    S.calcHub.emi = sanitizeEmiInput(raw) || raw;
    return sanitizeEmiInput(raw);
  };
  const renderEmiResult = (out, input, result) => {
    const s = result.summary, a = result.assumptions;
    const payoff = formatCalendarDate(s.payoffDate, input.calendar, "short");
    out.innerHTML = `
    <div class="calc-results">
      <div class="calc-hero emi-hero">
        <div class="ch-grad"></div>
        <div class="ch-body">
          <span>${L3("नियमित किस्ता", "Regular instalment")}</span>
          <div class="ch-amount">${fmtMoney(s.regularPayment, 2)}</div>
          <div class="ch-sub">${esc(words(s.regularPayment))}</div>
          <div class="ch-grid">
            <div><span>${L3("कुल ब्याज", "Total interest")}</span><b>${fmtMoney(s.totalInterest, 2)}</b></div>
            <div><span>${L3("कुल भुक्तानी", "Total paid")}</span><b>${fmtMoney(s.totalPaid, 2)}</b></div>
            <div><span>${L3("अन्तिम मिति", "Payoff date")}</span><b>${esc(payoff)}</b></div>
          </div>
        </div>
      </div>
      <div class="grid stats four">
        ${statCard({ label: L3("प्रभावकारी वार्षिक दर", "Effective annual rate"), value: fmtNum(s.effectiveAnnualRate, 2) + "%", sub: `${L3("दर", "Rate")} ${fmtNum(input.annualRate, 2)}%`, icon: "%", tone: "tone-green" })}
        ${statCard({ label: L3("कुल साँवा", "Principal repaid"), value: fmtMoney(s.totalPrincipal, 0), sub: `${fmtNum(input.periods)} ${L3("किस्ता", "instalments")}`, icon: "₨" })}
        ${statCard({ label: L3("अग्रिम शुल्क", "Upfront fee"), value: fmtMoney(s.fee, 0), sub: L3("APR बाहिर", "excluded from APR"), icon: "−", tone: "tone-rose" })}
        ${statCard({ label: L3("अन्तिम मौज्दात", "Final balance"), value: fmtMoney(s.finalBalance, 2), sub: L3("शून्य हुनुपर्छ", "should be zero"), icon: "✓", tone: "tone-amber" })}
      </div>
      <div class="card">
        <div class="card-head"><h3>${L3("किस्ता तालिका", "Amortisation schedule")}</h3>
          <div class="row-gap">
            <button class="btn ghost sm" id="emiCsv">⤓ ${t("csv")}</button>
            <button class="btn ghost sm" id="emiPrint">⎙ ${t("print")}</button>
          </div>
        </div>
        <div class="table-wrap"><table class="table">
          <thead><tr><th>#</th><th>${L3("मिति", "Due date")}</th><th class="r">${L3("सुरु मौज्दात", "Opening")}</th><th class="r">${L3("ब्याज", "Interest")}</th><th class="r">${L3("किस्ता", "Payment")}</th><th class="r">${L3("साँवा", "Principal")}</th><th class="r">${L3("बाँकी", "Closing")}</th></tr></thead>
          <tbody>${result.rows.map(r => `<tr>
            <td>${fmtNum(r.index)}</td>
            <td>${esc(formatCalendarDate(r.dueDate, input.calendar, "short"))}</td>
            <td class="r">${fmtMoney(r.opening, 2)}</td>
            <td class="r">${fmtMoney(r.interest, 2)}</td>
            <td class="r b">${fmtMoney(r.payment, 2)}</td>
            <td class="r">${fmtMoney(r.principal, 2)}</td>
            <td class="r">${fmtMoney(r.closing, 2)}</td>
          </tr>`).join("")}</tbody>
          <tfoot><tr><td colspan="3"><b>${t("total")}</b></td><td class="r b">${fmtMoney(s.totalInterest, 2)}</td><td class="r b">${fmtMoney(s.totalPaid, 2)}</td><td class="r b">${fmtMoney(s.totalPrincipal, 2)}</td><td class="r b">${fmtMoney(s.finalBalance, 2)}</td></tr></tfoot>
        </table></div>
        <p class="note-line">${esc(emiAssumptionText(a))}</p>
      </div>
    </div>`;
    const csvRows = [
      [L3("कर्जा / ईएमआई", "Loan / EMI")],
      [L3("साँवा", "Principal"), input.principal],
      [L3("वार्षिक दर (%)", "Annual rate (%)"), input.annualRate],
      [L3("किस्ता", "Instalments"), input.periods],
      [L3("पात्रो", "Calendar"), input.calendar.toUpperCase()],
      [L3("सुरु मिति", "Start date"), input.startDate],
      [L3("दर रूपान्तरण", "Rate conversion"), a.rateConversion],
      [L3("भुक्तानी समय", "Timing"), a.timing],
      [L3("मान्यताहरू", "Assumptions"), emiAssumptionText(a)],
      [],
      ["#", "Due date", "Opening", "Interest", "Payment", "Principal", "Closing"]
    ].concat(result.rows.map(r => [r.index, r.dueDate, r.opening.toFixed(2), r.interest.toFixed(2), r.payment.toFixed(2), r.principal.toFixed(2), r.closing.toFixed(2)]));
    g("emiCsv").onclick = () => downloadCsvText(toCSV(csvRows), `emi-schedule-${stamp()}.csv`);
    g("emiPrint").onclick = () => printHtml(L3("कर्जा / ईएमआई", "Loan / EMI"), `
      <h2>${esc(calculatorLabel(def))}</h2>
      <p>${L3("साँवा", "Principal")}: <b>${esc(fmtMoney(input.principal, 2))}</b> · ${L3("दर", "Rate")}: <b>${esc(fmtNum(input.annualRate, 2))}%</b> · ${esc(fmtNum(input.periods))} ${L3("किस्ता", "instalments")}</p>
      <p>${L3("नियमित किस्ता", "Regular instalment")}: <b>${esc(fmtMoney(s.regularPayment, 2))}</b> · ${L3("कुल ब्याज", "Total interest")}: <b>${esc(fmtMoney(s.totalInterest, 2))}</b></p>
      <p>${L3("सुरु मिति", "Start date")}: <b>${esc(formatCalendarDate(input.startDate, input.calendar, "long"))}</b> · ${L3("अन्तिम मिति", "Payoff date")}: <b>${esc(formatCalendarDate(s.payoffDate, input.calendar, "long"))}</b></p>
      <p>${esc(emiAssumptionText(a))}</p>
      <table class="pt"><thead><tr><th>#</th><th>${L3("मिति", "Due")}</th><th class="r">${L3("सुरु", "Opening")}</th><th class="r">${L3("ब्याज", "Interest")}</th><th class="r">${L3("किस्ता", "Payment")}</th><th class="r">${L3("साँवा", "Principal")}</th><th class="r">${L3("बाँकी", "Closing")}</th></tr></thead>
        <tbody>${result.rows.map(r => `<tr><td>${r.index}</td><td>${esc(formatCalendarDate(r.dueDate, input.calendar, "short"))}</td><td class="r">${esc(fmtMoney(r.opening, 2))}</td><td class="r">${esc(fmtMoney(r.interest, 2))}</td><td class="r">${esc(fmtMoney(r.payment, 2))}</td><td class="r">${esc(fmtMoney(r.principal, 2))}</td><td class="r">${esc(fmtMoney(r.closing, 2))}</td></tr>`).join("")}</tbody>
      </table>`, { wide: true });
  };
  const run = () => {
    const input = readEmiForm();
    const out = g("emiOut");
    const hint = g("emiStartHint");
    if (hint) hint.textContent = emiDateHint(input || S.calcHub.emi);
    if (!input) {
      out.innerHTML = `<div class="card warn-card"><p>⚠ ${esc(L3("मान्य रकम, दर, अवधि र मिति हाल्नुहोस्।", "Enter a valid amount, rate, term and date."))}</p></div>`;
      return;
    }
    const dueDates = buildEmiDueDates(input.startDate, input.calendar, input.periods, input.periodsPerYear, input.timing);
    if (dueDates.length !== input.periods) {
      out.innerHTML = `<div class="card warn-card"><p>⚠ ${esc(L3("मिति तालिका बनाउन सकिएन।", "Could not build the due-date schedule."))}</p></div>`;
      return;
    }
    let result;
    try {
      result = FINANCE_CALC.emiSchedule({ ...input, dueDates });
    } catch (err) {
      out.innerHTML = `<div class="card warn-card"><p>⚠ ${esc(err.message)}</p></div>`;
      return;
    }
    renderEmiResult(out, input, result);
  };
  const onCalendarChange = () => {
    const oldCal = S.calcHub.emi && S.calcHub.emi.calendar === "ad" ? "ad" : "bs";
    const newCal = g("emiCal").value;
    const parsed = parseCalendarDate(g("emiStart").value.trim(), oldCal);
    let next = parsed ? utcToCalendarDate(calendarDateToUtc(parsed, oldCal), newCal) : null;
    if (!next) {
      next = newCal === "bs"
        ? parseCalendarDate(bsKey(todayBs().y, todayBs().m, todayBs().d), "bs")
        : parseCalendarDate(todayAdKey(), "ad");
    }
    g("emiStart").value = calendarDateKey(next, newCal);
    run();
  };
  ["emiP", "emiR", "emiN", "emiFee"].forEach(id => g(id).addEventListener("input", debounce(run, 250)));
  g("emiStart").addEventListener("input", debounce(run, 250));
  ["emiFreq", "emiConv", "emiTiming"].forEach(id => g(id).addEventListener("change", run));
  g("emiCal").addEventListener("change", onCalendarChange);
  g("emiGo").onclick = run;
  g("emiReset").onclick = () => { S.calcHub.emi = defaultEmiInput(); S.calcHub.selectedScenarioId = null; render(); };
  run();
}

function renderFdInterestCalculator(container, def) {
  const tb = todayBs();
  const c = S.calc;
  if (!c.from) c.from = { y: tb.y - 1, m: tb.m, d: tb.d };
  if (!c.to) c.to = { ...tb };
  container.innerHTML = `
  <div class="card calc-card">
    <div class="card-head"><h3>÷ ${t("fdInterestTab")}</h3><span class="chip soft">BS → BS</span></div>
    <div class="field">
      <label>${t("principalAmount")}</label>
      <input id="cP" class="input amt big" inputmode="decimal" value="${c.principal}">
      <div class="quick-amounts" data-target="cP">${[50000, 100000, 500000, 1000000, 2500000, 5000000].map(v => `<button class="q-amt" data-v="${v}">${fmtMoneyShort(v)}</button>`).join("")}</div>
    </div>
    <div class="field-row">
      <div class="field"><label>${t("interestRate")}</label>
        <div class="input-group"><input id="cR" class="input" inputmode="decimal" value="${c.rate}"><span class="suffix">%</span></div>
        <div class="quick-amounts small">${[6, 8, 9.5, 10.5, 11, 12].map(v => `<button class="q-amt" data-r="${v}">${v}%</button>`).join("")}</div>
      </div>
      <div class="field"><label>${t("payout")} / ${t("compounding")}</label>
        <select id="cMode" class="input">
          <option value="simple" ${c.compounding === "simple" ? "selected" : ""}>${t("simple")} ${LANG === "ne" ? "ब्याज" : "interest"}</option>
          <option value="yearly" ${c.compounding === "yearly" ? "selected" : ""}>${t("yearly")} ${t("compound")}</option>
          <option value="halfYearly" ${c.compounding === "halfYearly" ? "selected" : ""}>${t("halfYearly")} ${t("compound")}</option>
          <option value="quarterly" ${c.compounding === "quarterly" ? "selected" : ""}>${t("quarterly")} ${t("compound")}</option>
          <option value="monthly" ${c.compounding === "monthly" ? "selected" : ""}>${t("monthly")} ${t("compound")}</option>
        </select>
      </div>
      <div class="field"><label>${LANG === "ne" ? "निक्षेपकर्ता" : "Depositor"}</label>
        <select id="cType" class="input">
          <option value="individual" ${(c.holderType || "individual") === "individual" ? "selected" : ""}>👤 ${LANG === "ne" ? "व्यक्ति" : "Individual"} · ${fmtNum(taxRates().individual, 1)}%</option>
          <option value="organization" ${c.holderType === "organization" ? "selected" : ""}>🏢 ${LANG === "ne" ? "संस्था" : "Organisation"} · ${fmtNum(taxRates().organization, 1)}%</option>
        </select>
      </div>
    </div>
    <div class="field-row">
      ${bsFieldHtml("cFrom", bsKey(c.from.y, c.from.m, c.from.d), t("from"))}
      ${bsFieldHtml("cTo", bsKey(c.to.y, c.to.m, c.to.d), t("to"))}
    </div>
    <div class="calc-actions">
      <button class="btn primary" id="cGo">= ${t("computeInterest")}</button>
      <button class="btn ghost" id="cReset">↺ ${t("reset")}</button>
      <button class="btn ghost" id="cToFd">+ ${t("addFD")}</button>
    </div>
  </div>
  <div id="calcOut" aria-live="polite"></div>`;

  const g = id => $("#" + id, container);
  const fromF = wireBsField(container, "cFrom", () => run());
  const toF = wireBsField(container, "cTo", () => run());
  $$(".quick-amounts [data-v]", container).forEach(b => b.onclick = () => { g("cP").value = +g("cP").value + +b.dataset.v; run(); });
  $$(".quick-amounts [data-r]", container).forEach(b => b.onclick = () => { g("cR").value = b.dataset.r; run(); });
  ["cP", "cR", "cMode"].forEach(id => g(id).addEventListener("input", debounce(run, 250)));
  g("cMode").addEventListener("change", run);
  g("cType").addEventListener("change", () => { run(); });
  g("cReset").onclick = () => { S.calc = defaultFdInterestState(); S.calcHub.selectedScenarioId = null; render(); };
  g("cGo").onclick = run;
  g("cToFd").onclick = () => {
    const P = parseAmount(g("cP").value), r = parseFloat(g("cR").value) || 0;
    const f = fromF.get(), tt = toF.get();
    const mo = f && tt ? Math.max(1, Math.round(monthsDiffBs(f, tt))) : 12;
    openQuickEntry({ principal: P, rate: r, dur: mo, unit: "months", start: f ? bsKey(f.y, f.m, f.d) : null });
  };
  run();

  function run() {
    const P = parseAmount(g("cP").value), r = parseFloat(g("cR").value) || 0;
    const f = fromF.get(), tt = toF.get();
    const mode = g("cMode").value;
    S.calc = { principal: P, rate: r, from: f, to: tt, compounding: mode, holderType: g("cType") ? g("cType").value : (S.calc && S.calc.holderType) || "individual" };
    const out = g("calcOut");
    if (!f || !tt) { out.innerHTML = `<div class="card"><p class="muted pad">BS मिति 2000–2199 भित्र हुनुपर्छ</p></div>`; return; }
    const days = diffDaysBs(f, tt);
    if (days <= 0) { out.innerHTML = `<div class="card warn-card"><p>⚠ ${t("to")} ${t("from")} पछि हुनुपर्छ</p></div>`; return; }
    const mDiff = monthsDiffBs(f, tt);
    const fullMonths = Math.floor(mDiff);
    const BASIS = 365;                        // same basis as the rest of the app

    // month-by-month walk using addMonthsBs(f, step, f.d) and accrueBetween so
    // the rows never collapse into one jump and match depositMath compounding.
    const sched = computeFdInterestSchedule(P, r, f, tt, mode);
    const rows = sched.rows;
    const total = sched.total;
    const n = mode === "simple" ? 1 : mode === "monthly" ? 12 : mode === "quarterly" ? 4 : mode === "halfYearly" ? 2 : 1;
    // TDS follows Settings — individual 6% / organisation 15% (editable), and a
    // single FD can override it, exactly like the entry form
    const tdsRate = taxRateFor(S.calc && S.calc.holderType);
    const tds = total * tdsRate / 100;
    const perDay = P * (r / 100) / BASIS;
    const perMonth = perDay * (365 / 12);
    const effYield = mode === "simple" ? r / 100 : Math.pow(1 + (r / 100) / n, n) - 1;

    out.innerHTML = `
    <div class="calc-results">
      <div class="calc-hero">
        <div class="ch-grad"></div>
        <div class="ch-body">
          <span>${t("total")} ${t("interest")}</span>
          <div class="ch-amount">${fmtMoney(total, 2)}</div>
          <div class="ch-sub">${words(total)}</div>
          <div class="ch-grid">
            <div><span>${t("perDay")}</span><b>${fmtMoney(perDay, 2)}</b></div>
            <div><span>${t("perMonth")}</span><b>${fmtMoney(perMonth, 2)}</b></div>
            <div><span>${t("maturityAmount")}</span><b>${fmtMoney(P + total, 2)}</b></div>
          </div>
        </div>
      </div>
      <div class="grid stats four">
        ${statCard({ label: t("duration"), value: `${fmtNum(fullMonths)}<small>m</small>`, sub: `${fmtNum(days)} ${t("daysHeld")}`, icon: "⏱" })}
        ${statCard({ label: t("effectiveYield"), value: fmtNum(effYield * 100, 2) + "%", sub: `${t("rate")} ${fmtNum(r, 2)}%`, icon: "%", tone: "tone-green" })}
        ${statCard({ label: t("tdsDeducted") + ` (${fmtNum(tdsRate, 1)}%)`, value: fmtMoney(tds, 0), sub: `Net ${fmtMoney(total - tds, 0)}`, icon: "−", tone: "tone-rose" })}
        ${statCard({ label: "BS " + t("from") + " → " + t("to"), value: `<span class="sm-val">${formatBs(f.y, f.m, f.d, "ne")}</span>`, sub: formatBs(tt.y, tt.m, tt.d, "ne"), icon: "▦", tone: "tone-amber" })}
      </div>
      <div class="card">
        <div class="card-head"><h3>${t("breakdown")}</h3>
          <div class="row-gap">
            <button class="btn ghost sm" id="cCsv">⤓ ${t("csv")}</button>
            <button class="btn ghost sm" id="cPrint">⎙ ${t("print")}</button>
          </div>
        </div>
        <div class="table-wrap"><table class="table">
          <thead><tr><th>#</th><th>${t("from")}</th><th>${t("to")}</th><th>${t("daysHeld")}</th><th class="r">${t("interest")}</th><th class="r">${t("total")}</th></tr></thead>
          <tbody>${rows.map((x, i) => `<tr>
            <td>${fmtNum(i + 1)}</td>
            <td>${formatBs(x.from.y, x.from.m, x.from.d, "ne")}</td>
            <td>${formatBs(x.to.y, x.to.m, x.to.d, "ne")}</td>
            <td>${fmtNum(x.days)}</td>
            <td class="r">${fmtMoney(x.int, 2)}</td>
            <td class="r b">${fmtMoney(x.cum, 2)}</td>
          </tr>`).join("")}</tbody>
          <tfoot><tr><td colspan="4"><b>${t("total")}</b></td><td class="r b">${fmtMoney(total, 2)}</td><td class="r b">${fmtMoney(P + total, 2)}</td></tr></tfoot>
        </table></div>
        <p class="note-line">${LANG === "ne" ? `दिन-गणना: वास्तविक दिन ÷ ३६५ (नेपाली बैंकको आधार)। टीडीएस ${fmtNum(tdsRate, 1)}% — सेटिङबाट परिवर्तन गर्न सकिन्छ।` : `Day count: actual days ÷ 365 (the basis Nepali banks use). TDS ${fmtNum(tdsRate, 1)}% — configurable in Settings.`}</p>
      </div>
    </div>`;

    const csvRows = [[t("principal"), t("rate"), "From", "To", "Days", "Interest", "Cumulative"]]
      .concat(rows.map(x => [P, r, bsKey(x.from.y, x.from.m, x.from.d), bsKey(x.to.y, x.to.m, x.to.d), x.days, x.int.toFixed(2), x.cum.toFixed(2)]));
    g("cCsv").onclick = () => downloadCsvText(toCSV(csvRows), `fd-interest-${stamp()}.csv`);
    g("cPrint").onclick = () => printHtml(t("fdInterestTab"), `
      <h2>${t("computeInterest")}</h2>
      <p>${t("principalAmount")}: <b>${fmtMoney(P, 2)}</b> · ${t("rate")}: <b>${fmtNum(r, 2)}%</b> · ${mode}</p>
      <p>${t("from")}: <b>${formatBs(f.y, f.m, f.d, "long")}</b> · ${t("to")}: <b>${formatBs(tt.y, tt.m, tt.d, "long")}</b> · ${fmtNum(days)} days</p>
      <table class="pt"><thead><tr><th>#</th><th>${t("from")}</th><th>${t("to")}</th><th>Days</th><th class="r">Interest</th><th class="r">Cumulative</th></tr></thead>
      <tbody>${rows.map((x, i) => `<tr><td>${i + 1}</td><td>${formatBs(x.from.y, x.from.m, x.from.d, "short")}</td><td>${formatBs(x.to.y, x.to.m, x.to.d, "short")}</td><td>${x.days}</td><td class="r">${fmtNum(x.int, 2)}</td><td class="r">${fmtNum(x.cum, 2)}</td></tr>`).join("")}</tbody></table>
      <h3>Total interest: ${fmtMoney(total, 2)} · Maturity: ${fmtMoney(P + total, 2)}</h3>
      <p>${words(total)}</p>`);
  }
}


/* ---------------- BS calendar ---------------- */
function renderCalendar(view) {
  const tb = todayBs();
  if (!S.calMonth) S.calMonth = { y: tb.y, m: tb.m };
  draw();
  function draw() {
    const { y, m } = S.calMonth;
    const first = bsWeekday(y, m, 1);
    const nDays = bsMonthDays(y, m);
    const matMap = {};
    S.deps.forEach(d => {
      const mm = parseBsKey(d.maturityDate);
      if (mm && mm.y === y && mm.m === m) (matMap[mm.d] = matMap[mm.d] || []).push(d);
    });
    const cells = [];
    for (let i = 0; i < first; i++) cells.push(`<div class="bcal-cell pad"></div>`);
    for (let d = 1; d <= nDays; d++) {
      const isToday = tb.y === y && tb.m === m && tb.d === d;
      const wd = bsWeekday(y, m, d);
      const evs = matMap[d] || [];
      cells.push(`<button class="bcal-cell ${isToday ? "today" : ""} ${wd === 6 ? "sat" : ""} ${evs.length ? "has-ev" : ""}" data-day="${d}">
        <span class="bd">${toNeDigits(d)}</span>
        ${evs.length ? `<span class="ev-dot">${toNeDigits(evs.length)}</span>` : ""}
      </button>`);
    }
    const adStart = bsToAd(y, m, 1), adEnd = bsToAd(y, m, nDays);
    view.innerHTML = `
    <div class="card cal-card">
      <div class="cal-nav">
        <button class="icon-btn" data-cnav="-1">‹</button>
        <div class="cal-title"><b>${BS_MONTHS_NE[m - 1]} ${toNeDigits(y)}</b><small>${BS_MONTHS_EN[m - 1]} ${y} · ${nDays} days</small></div>
        <button class="icon-btn" data-cnav="1">›</button>
      </div>
      <div class="bcal-week">${WEEK_SHORT_NE.map((w, i) => `<span class="${i === 6 ? "sat" : ""}">${w}</span>`).join("")}</div>
      <div class="bcal-grid">${cells.join("")}</div>
      <div class="cal-foot-bar">
        <span>${adStart ? adStart.getUTCDate() + " " + ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][adStart.getUTCMonth()] : ""} – ${adEnd ? adEnd.getUTCDate() + " " + ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][adEnd.getUTCMonth()] + " " + adEnd.getUTCFullYear() : ""} AD</span>
        <button class="btn ghost sm" data-today-cal>${t("today")}</button>
      </div>
    </div>
    <div class="card">
      <div class="card-head"><h3>▦ ${t("calendar")} — BS ↔ AD</h3></div>
      <div class="conv-grid">
        <div class="field">
          <label>BS → AD</label>
          <input id="cBsIn" class="input" placeholder="2082-08-23" value="${bsKey(y, m, Math.min(tb.d, nDays))}">
          <div class="conv-out" id="cBsOut"></div>
        </div>
        <div class="field">
          <label>AD → BS</label>
          <input id="cAdIn" class="input" type="date" value="${todayAdStr()}">
          <div class="conv-out" id="cAdOut"></div>
        </div>
      </div>
    </div>
    <div class="card">
      <div class="card-head"><h3>${t("upcoming")}</h3><span class="chip soft">${BS_MONTHS_NE[m - 1]} ${toNeDigits(y)}</span></div>
      ${Object.keys(matMap).length ? Object.keys(matMap).sort((a, b) => a - b).map(d => `
        <div class="cal-ev" data-open="${esc(matMap[d][0].id)}">
          <div class="ce-date">${toNeDigits(d)}</div>
          <div class="ce-main">${matMap[d].map(x => `<div><b>${esc(x.holder)}</b> <span class="muted">· ${esc(x.bank || "")} · ${fmtMoney(x.principal, 0)}</span></div>`).join("")}</div>
        </div>`).join("") : `<p class="muted pad">${t("noResults")}</p>`}
    </div>`;

    $$("[data-cnav]", view).forEach(b => b.onclick = () => {
      let mm = S.calMonth.m + +b.dataset.cnav, yy = S.calMonth.y;
      if (mm > 12) { mm = 1; yy++; } if (mm < 1) { mm = 12; yy--; }
      if (yy >= 2000 && yy <= 2199) { S.calMonth = { y: yy, m: mm }; draw(); }
    });
    $("[data-today-cal]", view).onclick = () => { S.calMonth = { y: tb.y, m: tb.m }; draw(); };
    $$("[data-day]", view).forEach(b => b.onclick = () => showDay(y, m, +b.dataset.day, matMap[+b.dataset.day] || []));
    $$("[data-open]", view).forEach(r => r.onclick = () => openDepositRow(r.dataset.open));

    const bsIn = $("#cBsIn", view), adIn = $("#cAdIn", view);
    const convBs = () => {
      const o = parseLooseBs(bsIn.value);
      $("#cBsOut", view).innerHTML = o
        ? `<b>${formatBs(o.y, o.m, o.d, "long")}</b><span>${formatBs(o.y, o.m, o.d, "ne-long")}</span>`
        : `<span class="rose">2000–2199 BS भित्रको मिति हाल्नुहोस्</span>`;
    };
    const convAd = () => {
      const v = adIn.value; if (!v) return;
      const [yy, mm, dd] = v.split("-").map(Number);
      const o = adToBs(new Date(Date.UTC(yy, mm - 1, dd)));
      $("#cAdOut", view).innerHTML = o
        ? `<b>${formatBs(o.y, o.m, o.d, "ne-long")}</b><span>${bsKey(o.y, o.m, o.d)}</span>`
        : `<span class="rose">Out of supported range</span>`;
    };
    bsIn.addEventListener("input", debounce(convBs, 300));
    adIn.addEventListener("input", convAd);
    convBs(); convAd();
  }
}
function showDay(y, m, d, evs) {
  const wd = bsWeekday(y, m, d);
  const ad = bsToAd(y, m, d);
  Modal.open(`
    <div class="day-sheet">
      <div class="day-hero"><div class="dh-num">${toNeDigits(d)}</div><div><b>${BS_MONTHS_NE[m - 1]} ${toNeDigits(y)}</b><p>${WEEK_NE[wd]} · ${formatAd(ad, "long")} AD</p></div></div>
      ${evs.length ? evs.map(x => `<div class="day-ev" data-open="${esc(x.id)}"><b>${esc(x.holder)}</b><span>${esc(x.bank || "")} · ${fmtMoney(x.principal, 0)} → ${fmtMoney(x._math ? x._math.maturityAmount : 0, 0)}</span></div>`).join("")
      : `<p class="muted pad center">${LANG === "ne" ? "यस दिन कुनै परिपक्वता छैन" : "No maturities on this day"}</p>`}
      <div class="sticky-actions"><button class="btn ghost" data-add>+ ${t("addFD")}</button><button class="btn primary" data-close>${t("close")}</button></div>
    </div>`, {
    title: `${toNeDigits(d)} ${BS_MONTHS_NE[m - 1]} ${toNeDigits(y)}`, size: "sm", sheet: true,
    onMount(w) {
      $$("[data-open]", w).forEach(el => el.onclick = () => { Modal.close(); setTimeout(() => openDepositRow(el.dataset.open), 160); });
      $("[data-close]", w).onclick = () => Modal.close();
      $("[data-add]", w).onclick = () => { Modal.close(); setTimeout(() => openQuickEntry({ start: bsKey(y, m, d) }), 160); };
    }
  });
}
function openDepositRow(id) { openDepositView(id); }

/* ---------------- reports ---------------- */
function renderReports(view) {
  const list = enriched();
  const active = list.filter(d => d._status !== "closed");
  const T = totals(list);
  // interest by institution
  const byBank = {};
  active.forEach(d => { const k = d.bank || "—"; byBank[k] = (byBank[k] || 0) + (d._math ? d._math.accrued : 0); });
  const bankRows = Object.entries(byBank).sort((a, b) => b[1] - a[1]);
  const maxBank = Math.max(1, ...bankRows.map(r => r[1]));
  // maturity ladder by BS month (next 18 months)
  const months = [];
  let cur = todayBs();
  for (let i = 0; i < 18; i++) {
    const key = cur.y + "-" + cur.m;
    const items = active.filter(d => d._mat && d._mat.y === cur.y && d._mat.m === cur.m);
    months.push({ ...cur, key, sum: items.reduce((a, d) => a + d.principal, 0), count: items.length });
    const nm = addMonthsBs({ y: cur.y, m: cur.m, d: 1 }, 1); cur = nm;
  }
  const maxLadder = Math.max(1, ...months.map(x => x.sum));
  // top holders
  const byHolder = {};
  active.forEach(d => {
    byHolder[d.holder] = byHolder[d.holder] || { holder: d.holder, principal: 0, acc: 0, n: 0 };
    byHolder[d.holder].principal += d.principal;
    byHolder[d.holder].acc += d._math ? d._math.accrued : 0;
    byHolder[d.holder].n++;
  });
  const holders = Object.values(byHolder).sort((a, b) => b.principal - a.principal).slice(0, 8);
  // FY summary
  const fy = {};
  active.forEach(d => {
    const label = d._mat ? (d._mat.m >= 4 ? d._mat.y : d._mat.y - 1) : null;
    if (!label) return;
    fy[label] = fy[label] || { p: 0, i: 0, n: 0 };
    fy[label].p += d.principal; fy[label].i += d._math ? d._math.maturityAmount - d.principal : 0; fy[label].n++;
  });

  view.innerHTML = `
  <div class="toolbar">
    <div class="toolbar-actions">
      <button class="btn primary sm" id="rPdf">⎙ ${t("pdf")} / ${t("print")}</button>
      <button class="btn ghost sm" id="rXls">▩ ${t("excel")}</button>
      <button class="btn ghost sm" id="rCsv">▤ ${t("csv")}</button>
      <button class="btn ghost sm" id="rJson">⤓ ${t("backup")}</button>
    </div>
  </div>
  <div class="grid stats four">
    ${statCard({ label: t("totalPrincipal"), value: fmtMoneyShort(T.principal), sub: `${fmtNum(active.length)} ${t("fdCount")}`, icon: "▤" })}
    ${statCard({ label: t("accrued"), value: fmtMoneyShort(T.accrued), sub: t("avgRate") + " " + fmtNum(T.avgRate, 2) + "%", icon: "↗", tone: "tone-green" })}
    ${statCard({ label: t("maturityValue"), value: fmtMoneyShort(T.maturity), sub: t("estTax") + " " + fmtMoneyShort(T.tds), icon: "◎", tone: "tone-amber" })}
    ${statCard({ label: t("overdue"), value: fmtNum(T.matured), sub: t("maturingSoon") + " " + fmtNum(T.maturingSoon), icon: "⏳", tone: "tone-rose" })}
  </div>

  <section class="card">
    <div class="card-head"><h3>${t("maturityLadder")}</h3><span class="chip soft">${LANG === "ne" ? "आगामी १८ महिना" : "next 18 months"}</span></div>
    <div class="ladder">
      ${months.map(x => `<div class="lad-col" title="${BS_MONTHS_EN[x.m - 1]} ${x.y}: ${fmtMoney(x.sum, 0)}">
        <span class="lad-val">${x.sum ? fmtMoneyShort(x.sum) : ""}</span>
        <div class="lad-bar" style="height:${Math.max(4, (x.sum / maxLadder) * 100)}%"></div>
        <span class="lad-lbl">${bsMonthName(x.m, true)}<i>${toNeDigits(String(x.y).slice(2))}</i></span>
      </div>`).join("")}
    </div>
  </section>

  <div class="cols">
    <section class="card">
      <div class="card-head"><h3>${t("holderChart")}</h3></div>
      ${bankRows.length ? bankRows.slice(0, 8).map(([b, v]) => `<div class="bar-row"><div class="bar-top"><span>${esc(b)}</span><b>${fmtMoneyShort(v)}</b></div>${progressBar(v / maxBank, "soft")}</div>`).join("") : `<p class="muted pad">—</p>`}
    </section>
    <section class="card">
      <div class="card-head"><h3>${t("topHolders")}</h3></div>
      ${holders.length ? `<div class="table-wrap"><table class="table tight"><thead><tr><th>#</th><th>${t("holder")}</th><th class="r">${t("principal")}</th><th class="r">${t("accrued")}</th></tr></thead>
        <tbody>${holders.map((h, i) => `<tr><td>${fmtNum(i + 1)}</td><td>${esc(h.holder)}<small class="muted"> · ${fmtNum(h.n)} FD</small></td><td class="r">${fmtMoneyShort(h.principal)}</td><td class="r green">${fmtMoneyShort(h.acc)}</td></tr>`).join("")}</tbody></table></div>` : `<p class="muted pad">—</p>`}
    </section>
  </div>

  <section class="card">
    <div class="card-head"><h3>${LANG === "ne" ? "आर्थिक वर्ष अनुसार" : "Fiscal year summary"}</h3><span class="chip soft">${LANG === "ne" ? "साउन–असार" : "Shrawan–Asar"}</span></div>
    <div class="table-wrap"><table class="table">
      <thead><tr><th>${LANG === "ne" ? "आ.व." : "Fiscal year"}</th><th class="r">${t("fdCount")}</th><th class="r">${t("principal")}</th><th class="r">${t("interest")}</th><th class="r">${t("maturityAmount")}</th></tr></thead>
      <tbody>${Object.keys(fy).sort().map(y => `<tr><td><b>${y}/${String((+y + 1) % 100).padStart(2, "0")}</b></td><td class="r">${fmtNum(fy[y].n)}</td><td class="r">${fmtMoney(fy[y].p, 0)}</td><td class="r green">${fmtMoney(fy[y].i, 0)}</td><td class="r b">${fmtMoney(fy[y].p + fy[y].i, 0)}</td></tr>`).join("")}</tbody>
    </table></div>
  </section>

  <section class="card">
    <div class="card-head"><h3>${t("deposits")}</h3><span class="muted sm">${fmtNum(list.length)} ${t("entries")}</span></div>
    <div class="table-wrap"><table class="table">
      <thead><tr><th>${t("holder")}</th><th>${t("institution")}</th><th class="r">${t("principal")}</th><th class="r">${t("rate")}</th><th>${t("maturity")}</th><th class="r">${t("interest")}</th><th class="r">${t("maturityAmount")}</th></tr></thead>
      <tbody>${list.map(d => `<tr data-open="${esc(d.id)}"><td><b>${esc(d.holder)}</b><small class="muted"> ${d.fdNo ? "#" + esc(d.fdNo) : ""}</small></td><td>${esc(d.bank || "—")}</td><td class="r">${fmtMoney(d.principal, 0)}</td><td class="r">${fmtNum(d.rate, 2)}%</td><td>${d._mat ? formatBs(d._mat.y, d._mat.m, d._mat.d, "short") : "—"}</td><td class="r green">${fmtMoney(d._math ? d._math.accrued : 0, 0)}</td><td class="r b">${fmtMoney(d._math ? d._math.maturityAmount : 0, 0)}</td></tr>`).join("")}</tbody>
    </table></div>
  </section>`;

  $$("[data-open]", view).forEach(r => r.onclick = () => openDepositRow(r.dataset.open));
  $("#rPdf").onclick = () => exportPdfList();
  $("#rXls").onclick = () => exportExcel();
  $("#rCsv").onclick = () => exportCsv();
  $("#rJson").onclick = () => backupJson();
}

/* ===========================================================
   Interest Run — interest for every FD at once, for one BS
   month / quarter / half-year / Nepali fiscal year.
   =========================================================== */

const FY_START_MONTH = 4; // Shrawan — Nepali fiscal year starts 1 Shrawan

const IR = {
  type: "month",          // month | quarter | half | fy | custom
  y: null, m: null,       // anchor BS date for month/quarter/half/fy
  from: null, to: null,   // custom range (BS objects)
  basis: 365,             // day-count denominator
  compound: false,        // compound for cumulative FDs
  scope: "active",        // active | all | matured
  holder: "", bank: "",
  showGrouped: false
};

function initIr() {
  const t = todayBs();
  if (IR.y == null) { IR.y = t.y; IR.m = t.m; }
  if (!IR.from) IR.from = addMonthsBs(t, -1);
  if (!IR.to) IR.to = { ...t };
}
function fyStartYear(o) { return o.m >= FY_START_MONTH ? o.y : o.y - 1; }
function fyLabel(y) {
  const n = Number(y);
  if (!Number.isInteger(n)) return "";
  return n + "/" + String(((n + 1) % 100 + 100) % 100).padStart(2, "0");
}
/** Month-by-month BS interest schedule matching depositMath / accrueBetween. */
function computeFdInterestSchedule(principal, rate, from, to, compounding) {
  const rows = [];
  if (!from || !to || diffDaysBs(from, to) <= 0) return { rows, total: 0 };
  const mode = compounding || "simple";
  const tmp = {
    principal, rate,
    startDate: bsKey(from.y, from.m, from.d),
    maturityDate: bsKey(to.y, to.m, to.d),
    payout: "onMaturity", compounding: mode, tdsRate: 0
  };
  let cursor = { ...from }, acc = 0, step = 1;
  while (diffDaysBs(cursor, to) > 0 && step <= 2400) {
    let next = addMonthsBs(from, step, from.d);
    if (!next || diffDaysBs(next, to) < 0) next = { ...to };
    if (diffDaysBs(cursor, next) <= 0) { step++; continue; }
    const segDays = diffDaysBs(cursor, next);
    const base = mode === "simple" ? principal : principal + acc;
    const segInt = accrueBetween(tmp, cursor, next).gross;
    acc += segInt;
    rows.push({ from: { ...cursor }, to: { ...next }, days: segDays, base, int: segInt, cum: acc });
    cursor = next;
    step++;
  }
  return { rows, total: acc };
}

/* ---------------------------------------------------------------
   Nepali fiscal calendar (BS)
     FY 2083/84 = Shrawan 2083 → Ashadh 2083/84
       Q1  Shrawan 1 – Ashoj end      (2083/04 → 2083/06)
       Q2  Kartik 1  – Poush end      (2083/07 → 2083/09)
       Q3  Magh 1    – Chaitra end    (2083/10 → 2083/12)
       Q4  Baishakh 1 2084 – Ashadh end 2084 (2084/01 → 2084/03)
   Months are aligned to the fiscal year by index (0..11 from Shrawan),
   never by mixing a month number with a year, so Q4 can span the
   year boundary without ever producing "month 13".
   --------------------------------------------------------------- */

/** index of a BS month inside its fiscal year: Shrawan = 0 … Ashadh = 11 */
function fyMonthIndex(m) { return (m - FY_START_MONTH + 12) % 12; }

/** { y, m, d } of the first day of fiscal month-index i of the FY starting in `sy` */
function fyMonthStart(sy, i) {
  const m = ((FY_START_MONTH - 1 + i) % 12) + 1;
  return { y: sy + Math.floor((FY_START_MONTH - 1 + i) / 12), m, d: 1 };
}

/** last day of a BS month, using the calendar data rather than a guess */
function bsMonthEnd(y, m) { return { y, m, d: bsMonthDays(y, m) }; }

/** quarter number (1–4) and its start/end for the fiscal year that contains `o` */
function fyQuarter(o) {
  const sy = fyStartYear(o);
  const q = Math.floor(fyMonthIndex(o.m) / 3);          // 0..3
  const first = fyMonthStart(sy, q * 3);
  const last = fyMonthStart(sy, q * 3 + 3);             // first day of the next quarter
  const endM = addMonthsBs(last, -1);                   // …so the previous month is the last one
  const from = { y: first.y, m: first.m, d: 1 };
  const to = bsMonthEnd(endM.y, endM.m);
  return { q: q + 1, ys: sy, ye: sy + 1, from, to };
}

/** half-year number (1–2) for the fiscal year containing `o` */
function fyHalf(o) {
  const sy = fyStartYear(o);
  const h = fyMonthIndex(o.m) < 6 ? 0 : 1;
  const first = fyMonthStart(sy, h * 6);
  const last = fyMonthStart(sy, h * 6 + 6);
  const endM = addMonthsBs(last, -1);
  const from = { y: first.y, m: first.m, d: 1 };
  const to = bsMonthEnd(endM.y, endM.m);
  return { h: h + 1, ys: sy, ye: sy + 1, from, to };
}

/** the whole fiscal year containing `o` */
function fyRange(o) {
  const sy = fyStartYear(o);
  const from = { y: sy, m: FY_START_MONTH, d: 1 };
  const to = bsMonthEnd(sy + 1, FY_START_MONTH - 1);
  return { ys: sy, ye: sy + 1, from, to };
}

/** "माघ २०८३ – चैत २०८३" style span label, ends carry their own year */
function spanLabel(from, to, lang) {
  const ne = lang === "ne";
  const mn = i => (ne ? BS_MONTHS_NE[i - 1] : BS_MONTHS_EN[i - 1]);
  const yr = y => (ne ? toNeDigits(y) : String(y));
  if (from.y === to.y) return `${mn(from.m)} – ${mn(to.m)} ${yr(from.y)}`;
  return `${mn(from.m)} ${yr(from.y)} – ${mn(to.m)} ${yr(to.y)}`;
}

/** Resolve the period boundaries (BS) for the current settings */
function irRange() {
  const a = { y: IR.y, m: IR.m, d: 1 };
  switch (IR.type) {
    case "month": {
      const from = { y: IR.y, m: IR.m, d: 1 };
      const to = bsMonthEnd(IR.y, IR.m);
      return {
        from, to,
        label: BS_MONTHS_NE[IR.m - 1] + " " + toNeDigits(IR.y),
        labelEn: BS_MONTHS_EN[IR.m - 1] + " " + IR.y,
        info: LANG === "ne" ? "आ.व. " + toNeDigits(fyLabel(fyStartYear(a))) : "FY " + fyLabel(fyStartYear(a))
      };
    }
    case "quarter": {
      const q = fyQuarter(a);
      const head = "Q" + q.q + " · " + fyLabel(q.ys);
      return {
        from: q.from, to: q.to,
        label: "Q" + toNeDigits(q.q) + " · " + spanLabel(q.from, q.to, "ne"),
        labelEn: head + " · " + spanLabel(q.from, q.to, "en"),
        short: "Q" + q.q,
        info: (LANG === "ne" ? "आ.व. " : "FY ") + fyLabel(q.ys)
      };
    }
    case "half": {
      const h = fyHalf(a);
      return {
        from: h.from, to: h.to,
        label: "H" + toNeDigits(h.h) + " · " + spanLabel(h.from, h.to, "ne"),
        labelEn: "H" + h.h + " · " + fyLabel(h.ys) + " · " + spanLabel(h.from, h.to, "en"),
        short: "H" + h.h,
        info: (LANG === "ne" ? "आ.व. " : "FY ") + fyLabel(h.ys)
      };
    }
    case "fy": {
      const f = fyRange(a);
      return {
        from: f.from, to: f.to,
        label: "आ.व. " + toNeDigits(fyLabel(f.ys)),
        labelEn: "FY " + fyLabel(f.ys),
        short: "FY",
        info: spanLabel(f.from, f.to, LANG)
      };
    }
    default: {
      const f = IR.from || addMonthsBs(todayBs(), -1);
      const t2 = IR.to || todayBs();
      return {
        from: f, to: t2,
        label: formatBs(f.y, f.m, f.d, "ne") + " – " + formatBs(t2.y, t2.m, t2.d, "ne"),
        labelEn: formatBs(f.y, f.m, f.d, "short") + " – " + formatBs(t2.y, t2.m, t2.d, "short"),
        short: LANG === "ne" ? "अवधि" : "Range",
        info: ""
      };
    }
  }
}

/**
 * Interest for one deposit inside [from,to].
 * Only the days that actually fall inside the period AND inside the
 * deposit's own life earn interest.
 */
function runInterestFor(dep, from, to, opts) {
  const s = parseBsKey(dep.startDate), m = parseBsKey(dep.maturityDate);
  if (!s || !m) return null;
  const pStart = bsToAd(from.y, from.m, from.d), pEnd = bsToAd(to.y, to.m, to.d);
  const dStart = bsToAd(s.y, s.m, s.d), dEnd = bsToAd(m.y, m.m, m.d);
  if (!pStart || !pEnd || !dStart || !dEnd) return null;
  // the deposit earns on [dStart, dEnd) — the maturity day itself earns nothing,
  // matching depositMath's day count — and the report period is inclusive, so
  // its exclusive end is pEnd + 1 day
  const ovStart = Math.max(pStart.getTime(), dStart.getTime());
  const ovEnd = Math.min(pEnd.getTime() + 86400000, dEnd.getTime());
  const daysInPeriod = Math.round((pEnd - pStart) / 86400000) + 1;
  if (ovEnd <= ovStart) {
    return { days: 0, gross: 0, tds: 0, net: 0, skipped: true, daysInPeriod, dep };
  }
  const days = Math.round((ovEnd - ovStart) / 86400000);
  const P = dep.principal, r = dep.rate / 100;
  const cumulative = dep.payout === "onMaturity" || dep.payout === "atEnd" || dep.payout === "cumulative";
  let gross;
  if (opts.compound && cumulative && dep.compounding !== "simple") {
    // exact compound delta over [ovStart, ovEnd) so splits add up cleanly
    const before = Math.max(0, Math.round((ovStart - dStart.getTime()) / 86400000));
    const after = Math.max(before, Math.round((ovEnd - dStart.getTime()) / 86400000));
    const n = dep.compounding === "monthly" ? 12 : dep.compounding === "quarterly" ? 4 : dep.compounding === "halfYearly" ? 2 : 1;
    gross = P * (Math.pow(1 + r / n, (n * after) / opts.basis) - Math.pow(1 + r / n, (n * before) / opts.basis));
  } else {
    gross = P * r * (days / opts.basis);
  }
  const tdsRate = effectiveTdsRate(dep);
  const tds = (gross * tdsRate) / 100;
  const totalDays = Math.round((dEnd - dStart) / 86400000);
  return { days, daysInPeriod, gross, tds, net: gross - tds, skipped: false, dep, partial: days < totalDays };
}

/** Build the full run: rows + totals */
function computeInterestRun(opts) {
  initIr();
  const range = irRange();
  const settings = { basis: IR.basis, compound: IR.compound };
  let list = enriched().filter(d => {
    if (IR.holder && d.holder !== IR.holder) return false;
    if (IR.bank && d.bank !== IR.bank) return false;
    return true;
  });
  // "active" means "earned interest during this period": an FD that has since
  // matured still counts if its maturity falls inside/after the period start —
  // filtering on today's status alone silently drops it from past reports
  const fromKey = bsKey(range.from.y, range.from.m, range.from.d);
  if (IR.scope === "active") list = list.filter(d => d._status === "active" || (d._status === "matured" && d.maturityDate > fromKey));
  else if (IR.scope === "matured") list = list.filter(d => d._status === "matured");

  const rows = list.map(d => runInterestFor(d, range.from, range.to, settings))
    .filter(Boolean)
    .sort((a, b) => (a.dep.holder || "").localeCompare(b.dep.holder || "") || (b.gross - a.gross));

  const T = rows.reduce((a, r) => {
    if (r.days === 0) { a.zero++; return a; }
    a.fds++; a.days += r.days; a.gross += r.gross; a.tds += r.tds; a.net += r.net;
    a.principal += r.dep.principal;
    return a;
  }, { fds: 0, days: 0, gross: 0, tds: 0, net: 0, principal: 0, zero: 0 });

  // per-holder subtotals
  const byHolder = {};
  rows.forEach(r => {
    if (!r.days) return;
    const k = r.dep.holder || "—";
    byHolder[k] = byHolder[k] || { holder: k, gross: 0, tds: 0, net: 0, n: 0, principal: 0 };
    byHolder[k].gross += r.gross; byHolder[k].tds += r.tds; byHolder[k].net += r.net;
    byHolder[k].n++; byHolder[k].principal += r.dep.principal;
  });
  return { range, rows, totals: T, holders: Object.values(byHolder).sort((a, b) => b.gross - a.gross) };
}

/* ---------------- UI ---------------- */
function renderInterestRun(view) {
  initIr();
  const run = computeInterestRun();
  const tb = todayBs();
  const years = [];
  for (let y = tb.y - 8; y <= tb.y + 3; y++) years.push(y);
  const holders = [...new Set(enriched().map(d => d.holder))].filter(Boolean).sort();
  const banks = [...new Set(enriched().map(d => d.bank))].filter(Boolean).sort();
  const L = (ne, en) => (LANG === "ne" ? ne : en);
  const curQ = fyQuarter({ y: IR.y, m: IR.m, d: 1 }).q;
  const curH = fyHalf({ y: IR.y, m: IR.m, d: 1 }).h;
  const syNow = fyStartYear({ y: IR.y, m: IR.m, d: 1 });
  const qr = fyQuarter({ y: IR.y, m: IR.m, d: 1 });
  const hf = fyHalf({ y: IR.y, m: IR.m, d: 1 });
  const qInfo = {
    ne: `Q${toNeDigits(qr.q)}: ${spanLabel(qr.from, qr.to, "ne")}`,
    en: `Q${qr.q}: ${spanLabel(qr.from, qr.to, "en")}`
  };
  const hInfo = {
    ne: `H${toNeDigits(hf.h)}: ${spanLabel(hf.from, hf.to, "ne")}`,
    en: `H${hf.h}: ${spanLabel(hf.from, hf.to, "en")}`
  };
  const fyInfo = {
    ne: `साउन ${toNeDigits(syNow)} १ – असार ${toNeDigits(syNow + 1)} अन्त्य`,
    en: `Shrawan 1, ${syNow} – end of Ashadh ${syNow + 1}`
  };

  view.innerHTML = `
  <div class="card ir-card">
    <div class="card-head"><h3>∑ ${t("interestRun")}</h3>
      <span class="chip soft">${L("सबै निक्षेप एकैचोटि", "all FDs at once")}</span></div>

    <div class="ir-types">
      ${[["month", L("महिना", "Month")], ["quarter", L("त्रैमासिक", "Quarter")], ["half", L("अर्धवार्षिक", "Half-year")], ["fy", L("आर्थिक वर्ष", "Fiscal year")], ["custom", L("आफ्नै अवधि", "Custom")]]
      .map(([k, l]) => `<button class="pill ${IR.type === k ? "on" : ""}" data-irtype="${k}">${l}</button>`).join("")}
    </div>

    <div class="ir-controls">
      ${IR.type === "custom" ? `
        ${bsFieldHtml("irFrom", bsKey(IR.from.y, IR.from.m, IR.from.d), t("from"))}
        ${bsFieldHtml("irTo", bsKey(IR.to.y, IR.to.m, IR.to.d), t("to"))}`
      : IR.type === "month" ? `
        <div class="field">
          <label>${L("महिना", "Month")}</label>
          <select id="irM" class="input">${BS_MONTHS_NE.map((n, i) => `<option value="${i + 1}" ${IR.m === i + 1 ? "selected" : ""}>${n} · ${BS_MONTHS_EN[i]}</option>`).join("")}</select>
        </div>
        <div class="field">
          <label>${L("वर्ष (वि.सं.)", "Year (BS)")}</label>
          <select id="irY" class="input">${years.map(y => `<option value="${y}" ${IR.y === y ? "selected" : ""}>${L(toNeDigits(y), y)}</option>`).join("")}</select>
        </div>`
      : `
        <div class="field">
          <label>${L("आर्थिक वर्ष", "Fiscal year")}</label>
          <select id="irY" class="input">${years.map(y => `<option value="${y}" ${fyStartYear({ y: IR.y, m: IR.m, d: 1 }) === y ? "selected" : ""}>${L(toNeDigits(fyLabel(y)), fyLabel(y))}</option>`).join("")}</select>
        </div>
        ${IR.type === "quarter" ? `<div class="field ir-pick"><label>${L("त्रैमासिक", "Quarter")}</label>
          <div class="seg">${[1, 2, 3, 4].map(q => `<button class="seg-btn ${curQ === q ? "on" : ""}" data-irq="${q}">Q${L(toNeDigits(q), q)}</button>`).join("")}</div>
          <small class="ir-hint">${L(qInfo.ne, qInfo.en)}</small></div>` : ""}
        ${IR.type === "half" ? `<div class="field ir-pick"><label>${L("अर्धवार्षिक", "Half-year")}</label>
          <div class="seg">${[1, 2].map(h => `<button class="seg-btn ${curH === h ? "on" : ""}" data-irh="${h}">H${L(toNeDigits(h), h)}</button>`).join("")}</div>
          <small class="ir-hint">${L(hInfo.ne, hInfo.en)}</small></div>` : ""}
        ${IR.type === "fy" ? `<div class="field ir-pick"><label>${L("अवधि", "Span")}</label>
          <div class="ir-fyspan">${L(fyInfo.ne, fyInfo.en)}</div></div>` : ""}`}
      <div class="field">
        <label>${L("दिन आधार", "Day basis")}</label>
        <select id="irBasis" class="input">
          <option value="365" ${IR.basis == 365 ? "selected" : ""}>${L("वास्तविक/३६५ (बैंक)", "actual/365 (bank)")}</option>
          <option value="365.25" ${IR.basis == 365.25 ? "selected" : ""}>actual/365.25 ${L("(पुरानो)", "(legacy)")}</option>
          <option value="360" ${IR.basis == 360 ? "selected" : ""}>actual/360</option>
        </select>
      </div>
      <div class="field">
        <label>${L("निक्षेप", "Deposits")}</label>
        <select id="irScope" class="input">
          <option value="active" ${IR.scope === "active" ? "selected" : ""}>${L("सक्रिय मात्र", "Active only")}</option>
          <option value="all" ${IR.scope === "all" ? "selected" : ""}>${L("सबै", "All")}</option>
          <option value="matured" ${IR.scope === "matured" ? "selected" : ""}>${L("परिपक्व", "Matured")}</option>
        </select>
      </div>
      <div class="field">
        <label>${t("holder")}</label>
        <select id="irHolder" class="input"><option value="">${L("सबै", "All")}</option>${holders.map(h => `<option ${IR.holder === h ? "selected" : ""}>${esc(h)}</option>`).join("")}</select>
      </div>
      <div class="field">
        <label>${t("institution")}</label>
        <select id="irBank" class="input"><option value="">${L("सबै", "All")}</option>${banks.map(b => `<option ${IR.bank === b ? "selected" : ""}>${esc(b)}</option>`).join("")}</select>
      </div>
      <label class="switch-field">
        <input type="checkbox" id="irCompound" ${IR.compound ? "checked" : ""}>
        <span>${L("संचित निक्षेपमा चक्रवृद्धि", "Compound cumulative FDs")}</span>
      </label>
    </div>

    <div class="ir-period">
      <span class="ir-period-ico">▦</span>
      <div>
        <b>${L(run.range.label, run.range.labelEn)}</b>
        <small>${run.range.info ? esc(run.range.info) + " · " : ""}${L("सुरु", "starts")} ${formatBs(run.range.from.y, run.range.from.m, run.range.from.d, "short")} · ${L("अन्त्य", "ends")} ${formatBs(run.range.to.y, run.range.to.m, run.range.to.d, "short")} ·
        ${fmtNum(diffDaysBs(run.range.from, run.range.to) + 1)} ${L("दिन", "days")}</small>
      </div>
      <div class="ir-period-actions">
        <button class="btn ghost sm" id="irPrev" title="${L("अघिल्लो", "Previous")}">‹</button>
        <button class="btn ghost sm" id="irNext" title="${L("अर्को", "Next")}">›</button>
      </div>
    </div>
  </div>

  <div class="calc-hero ir-hero">
    <div class="ch-grad"></div>
    <div class="ch-body">
      <span>${L("यस अवधिको कुल ब्याज", "Total interest for the period")}</span>
      <div class="ch-amount">${fmtMoney(run.totals.gross, 2)}</div>
      <div class="ch-sub">${words(run.totals.gross)}</div>
      <div class="ch-grid">
        <div><span>${t("tdsDeducted")}</span><b>${fmtMoneyShort(run.totals.tds)}</b></div>
        <div><span>${L("खुद भुक्तानी", "Net payable")}</span><b>${fmtMoneyShort(run.totals.net)}</b></div>
        <div><span>${L("निक्षेप संख्या", "FDs")}</span><b>${fmtNum(run.totals.fds)}</b></div>
      </div>
    </div>
  </div>

  <div class="grid stats four">
    ${statCard({ label: t("totalPrincipal"), value: fmtMoneyShort(run.totals.principal), sub: `${fmtNum(run.totals.fds)} ${t("fdCount")}`, icon: "▤" })}
    ${statCard({ label: L("दिन-भार", "Days counted"), value: fmtNum(run.totals.days), sub: L("सबै निक्षेपको जोड", "sum across FDs"), icon: "⏱", tone: "tone-green" })}
    ${statCard({ label: L("औसत दैनिक ब्याज", "Avg. daily interest"), value: fmtMoneyShort(run.totals.gross / Math.max(1, diffDaysBs(run.range.from, run.range.to) + 1)), sub: L("प्रतिदिन", "per day"), icon: "÷", tone: "tone-amber" })}
    ${statCard({ label: L("ब्याज नपर्ने", "Not earning"), value: fmtNum(run.totals.zero), sub: L("अवधि बाहिर", "outside period"), icon: "—", tone: "tone-rose" })}
  </div>

  <div class="card">
    <div class="card-head"><h3>${L("निक्षेपगत विवरण", "Deposit-wise breakdown")}</h3>
      <div class="row-gap">
        <button class="btn ghost sm" id="irGroup">${IR.showGrouped ? L("सूची", "List") : L("समूह", "By holder")}</button>
        <button class="btn ghost sm" id="irCsv">⤓ ${t("csv")}</button>
        <button class="btn ghost sm" id="irXls">▩ ${t("excel")}</button>
        <button class="btn ghost sm" id="irPdf">⎙ ${t("pdf")}</button>
      </div>
    </div>
    ${IR.showGrouped ? groupedTable(run) : depositTable(run)}
    <p class="note-line pad-x">${L("ब्याज = साँवा × दर × अवधिभित्र परेका दिन ÷ " + IR.basis + "। परिपक्व भइसकेका वा अझै सुरु नभएका निक्षेपमा शून्य देखिन्छ।",
      "Interest = principal × rate × days inside the period ÷ " + IR.basis + ". FDs matured before or starting after the period show zero.")}</p>
  </div>

  <div class="card">
    <div class="card-head"><h3>🕘 ${L("सुरक्षित गरिएका ब्याज रन", "Saved interest runs")}</h3>
      <button class="btn primary sm" id="irSave">✓ ${L("यो रन सुरक्षित", "Save this run")}</button>
    </div>
    <div id="irArchive" class="ir-archive"></div>
  </div>`;

  /* ---- wiring ---- */
  const g = id => $("#" + id, view);
  $$("[data-irtype]", view).forEach(b => b.onclick = () => { IR.type = b.dataset.irtype; render(); });
  if ($("#irM")) {
    g("irM").onchange = e => { IR.m = +e.target.value; render(); };
    g("irM").disabled = IR.type !== "month";
  }
  if ($("#irY")) g("irY").onchange = e => {
    const v = +e.target.value;
    if (IR.type === "month") { IR.y = v; }
    else {
      // jump to the same quarter / half of another fiscal year
      const q = fyQuarter({ y: IR.y, m: IR.m, d: 1 }).q;
      const h = fyHalf({ y: IR.y, m: IR.m, d: 1 }).h;
      const target = IR.type === "quarter" ? fyMonthStart(v, (q - 1) * 3)
        : IR.type === "half" ? fyMonthStart(v, (h - 1) * 6)
        : { y: v, m: 4 };
      IR.y = target.y; IR.m = target.m;
    }
    render();
  };
  $$("[data-irq]", view).forEach(b => b.onclick = () => {
    const sy = fyStartYear({ y: IR.y, m: IR.m, d: 1 });
    const t = fyMonthStart(sy, (+b.dataset.irq - 1) * 3);
    IR.y = t.y; IR.m = t.m; render();
  });
  $$("[data-irh]", view).forEach(b => b.onclick = () => {
    const sy = fyStartYear({ y: IR.y, m: IR.m, d: 1 });
    const t = fyMonthStart(sy, (+b.dataset.irh - 1) * 6);
    IR.y = t.y; IR.m = t.m; render();
  });
  if ($("#irFrom")) { wireBsField(view, "irFrom", o => { IR.from = o; render(); }); }
  if ($("#irTo")) { wireBsField(view, "irTo", o => { IR.to = o; render(); }); }
  g("irBasis").onchange = e => { IR.basis = +e.target.value; render(); };
  g("irScope").onchange = e => { IR.scope = e.target.value; render(); };
  g("irHolder").onchange = e => { IR.holder = e.target.value; render(); };
  g("irBank").onchange = e => { IR.bank = e.target.value; render(); };
  g("irCompound").onchange = e => { IR.compound = e.target.checked; render(); };
  g("irGroup").onclick = () => { IR.showGrouped = !IR.showGrouped; render(); };
  g("irPrev").onclick = () => stepPeriod(-1);
  g("irNext").onclick = () => stepPeriod(1);
  g("irCsv").onclick = () => irExportCsv(run);
  g("irXls").onclick = () => irExportExcel(run);
  g("irPdf").onclick = () => irExportPdf(run);
  g("irSave").onclick = () => saveRun(run);
  irRenderArchive();
  $$("[data-open]", view).forEach(r => r.onclick = () => openDepositView(r.dataset.open));
}

function stepPeriod(dir) {
  initIr();
  if (IR.type === "custom") {
    const f = IR.from, t2 = IR.to;
    IR.from = addMonthsBs(f, dir); IR.to = addMonthsBs(t2, dir);
  } else {
    const step = IR.type === "month" ? 1 : IR.type === "quarter" ? 3 : IR.type === "half" ? 6 : 12;
    const nm = addMonthsBs({ y: IR.y, m: IR.m, d: 1 }, dir * step);
    IR.y = nm.y; IR.m = nm.m;
    if (IR.type === "fy") { IR.m = FY_START_MONTH; }
  }
  render();
}

function depositTable(run) {
  if (!run.rows.length) return `<p class="muted pad">${t("noResults")}</p>`;
  const L = (ne, en) => (LANG === "ne" ? ne : en);
  return `<div class="ir-mlist">${run.rows.map((r, i) => `
    <div class="ir-mrow ${r.days === 0 ? "row-dim" : ""}" data-open="${esc(r.dep.id)}">
      <div class="ir-mno">${fmtNum(i + 1)}</div>
      <div class="ir-mmain">
        <b>${esc(r.dep.holder)}</b>
        <small>${esc(r.dep.bank || "—")}</small>
        <span class="ir-mmeta">${fmtMoney(r.dep.principal, 0)} · ${fmtNum(r.dep.rate, 2)}% · ${fmtNum(r.days)} ${L("दिन", "days")}${r.partial && r.days ? " · " + L("आंशिक", "partial") : ""}</span>
        ${r.dis ? "" : ""}${r.days === 0 ? `<span class="ir-mzero">${L("अवधि बाहिर", "outside period")}</span>` : ""}
      </div>
      <div class="ir-mval">
        <b>${fmtMoney(r.gross, 0)}</b>
        <small>TDS ${fmtMoneyShort(r.tds)} · ${L("खुद", "net")} ${fmtMoneyShort(r.net)}</small>
      </div>
    </div>`).join("")}
    <div class="ir-mtotal">
      <span>${t("total")} — ${fmtNum(run.totals.fds)} ${t("fdCount")}</span>
      <b>${fmtMoney(run.totals.gross, 2)}</b>
    </div>
  </div>
  <div class="table-wrap ir-table-wrap"><table class="table">
    <thead><tr>
      <th>#</th><th>${t("holder")}</th><th>${t("institution")}</th>
      <th class="r">${t("principal")}</th><th class="r">${t("rate")}</th>
      <th class="r">${t("daysHeld")}</th><th class="r">${t("interest")}</th>
      <th class="r">TDS</th><th class="r">${LANG === "ne" ? "खुद" : "Net"}</th>
    </tr></thead>
    <tbody>${run.rows.map((r, i) => `<tr data-open="${esc(r.dep.id)}" class="${r.days === 0 ? "row-dim" : ""}">
      <td>${fmtNum(i + 1)}</td>
      <td><b>${esc(r.dep.holder)}</b>${r.dep.source && r.dep.source.profile ? `<small class="muted"> · ${esc(r.dep.source.profile)}</small>` : ""}</td>
      <td>${esc(r.dep.bank || "—")}${r.partial && r.days ? `<small class="muted"> · ${LANG === "ne" ? "आंशिक" : "partial"}</small>` : ""}</td>
      <td class="r">${fmtMoney(r.dep.principal, 0)}</td>
      <td class="r">${fmtNum(r.dep.rate, 2)}%</td>
      <td class="r">${fmtNum(r.days)}</td>
      <td class="r b green">${fmtMoney(r.gross, 2)}</td>
      <td class="r rose">${fmtMoney(r.tds, 2)}</td>
      <td class="r b">${fmtMoney(r.net, 2)}</td>
    </tr>`).join("")}</tbody>
    <tfoot><tr>
      <td colspan="3"><b>${t("total")} — ${fmtNum(run.totals.fds)} ${t("fdCount")}</b></td>
      <td class="r">${fmtMoney(run.totals.principal, 0)}</td><td></td>
      <td class="r">${fmtNum(run.totals.days)}</td>
      <td class="r">${fmtMoney(run.totals.gross, 2)}</td>
      <td class="r">${fmtMoney(run.totals.tds, 2)}</td>
      <td class="r">${fmtMoney(run.totals.net, 2)}</td>
    </tr></tfoot></table></div>`;
}
function groupedTable(run) {
  if (!run.holders.length) return `<p class="muted pad">${t("noResults")}</p>`;
  return `<div class="table-wrap"><table class="table">
    <thead><tr><th>${t("holder")}</th><th class="r">${t("fdCount")}</th><th class="r">${t("principal")}</th>
      <th class="r">${t("interest")}</th><th class="r">TDS</th><th class="r">${LANG === "ne" ? "खुद" : "Net"}</th></tr></thead>
    <tbody>${run.holders.map(h => `<tr>
      <td><b>${esc(h.holder)}</b></td><td class="r">${fmtNum(h.n)}</td>
      <td class="r">${fmtMoney(h.principal, 0)}</td>
      <td class="r b green">${fmtMoney(h.gross, 2)}</td>
      <td class="r rose">${fmtMoney(h.tds, 2)}</td>
      <td class="r b">${fmtMoney(h.net, 2)}</td></tr>`).join("")}</tbody>
    <tfoot><tr><td><b>${t("total")}</b></td><td class="r">${fmtNum(run.totals.fds)}</td>
      <td class="r">${fmtMoney(run.totals.principal, 0)}</td>
      <td class="r">${fmtMoney(run.totals.gross, 2)}</td>
      <td class="r">${fmtMoney(run.totals.tds, 2)}</td>
      <td class="r">${fmtMoney(run.totals.net, 2)}</td></tr></tfoot></table></div>`;
}

/* ---------------- exports ---------------- */
function irRowsForExport(run) {
  const header = ["Holder", "Bank", "FD No", "Principal", "Rate %", "Days in period", "Interest", "TDS", "Net", "Payout", "Start (BS)", "Maturity (BS)"];
  const rows = run.rows.map(r => [
    r.dep.holder, r.dep.bank, r.dep.fdNo, r.dep.principal, r.dep.rate, r.days,
    +r.gross.toFixed(2), +r.tds.toFixed(2), +r.net.toFixed(2),
    r.dep.payout, r.dep.startDate, r.dep.maturityDate
  ]);
  return { header, rows };
}
function irExportCsv(run) {
  const { header, rows } = irRowsForExport(run);
  const period = ["Period", irRange().labelEn, bsKey(run.range.from.y, run.range.from.m, run.range.from.d), bsKey(run.range.to.y, run.range.to.m, run.range.to.d), "Day basis", IR.basis];
  const total = ["TOTAL", "", "", run.totals.principal, "", run.totals.days, +run.totals.gross.toFixed(2), +run.totals.tds.toFixed(2), +run.totals.net.toFixed(2), "", "", ""];
  downloadCsvText(toCSV([period, header, ...rows, total]), `fd-interest-run-${stamp()}.csv`);
  logAudit("export_csv", "interest run " + irRange().labelEn);
  toast(t("csv") + " ⤓", { type: "success" });
}
function irExportExcel(run) {
  const { header, rows } = irRowsForExport(run);
  const summary = [
    ["Period", irRange().labelEn],
    ["From (BS)", bsKey(run.range.from.y, run.range.from.m, run.range.from.d)],
    ["To (BS)", bsKey(run.range.to.y, run.range.to.m, run.range.to.d)],
    ["Days in period", diffDaysBs(run.range.from, run.range.to) + 1],
    ["Day basis", IR.basis],
    ["Compound cumulative", IR.compound ? "Yes" : "No"],
    ["FDs earning", run.totals.fds],
    ["Total principal", run.totals.principal],
    ["Gross interest", +run.totals.gross.toFixed(2)],
    ["TDS", +run.totals.tds.toFixed(2)],
    ["Net payable", +run.totals.net.toFixed(2)],
    ["Generated (BS)", bsKey(todayBs().y, todayBs().m, todayBs().d)],
    ["Developer", "Santosh Phuyal"]
  ];
  const holderSheet = run.holders.map(h => [h.holder, h.n, h.principal, +h.gross.toFixed(2), +h.tds.toFixed(2), +h.net.toFixed(2)]);
  const blob = buildXlsx([
    { name: "Summary", header: ["Item", "Value"], rows: summary, widths: [26, 26] },
    { name: "Interest run", header, rows, widths: [22, 24, 12, 14, 9, 12, 13, 11, 13, 12, 13, 14] },
    { name: "By holder", header: ["Holder", "FDs", "Principal", "Interest", "TDS", "Net"], rows: holderSheet, widths: [24, 8, 14, 14, 12, 14] }
  ]);
  downloadBlob(blob, `fd-interest-run-${stamp()}.xlsx`);
  logAudit("export_xlsx", "interest run " + irRange().labelEn);
  toast(t("excel") + " ⤓", { type: "success" });
}
function irExportPdf(run) {
  const range = run.range;
  const body = `
    <h1>Interest Run — ${esc(range.labelEn)}</h1>
    <p class="sub">${formatBs(range.from.y, range.from.m, range.from.d, "long")} → ${formatBs(range.to.y, range.to.m, range.to.d, "long")}
      · ${diffDaysBs(range.from, range.to) + 1} days · basis actual/${IR.basis}${IR.compound ? " · compound cumulative" : ""}</p>
    <div class="psum">
      <div><span>FDs</span><b>${run.totals.fds}</b></div>
      <div><span>Principal</span><b>${fmtNum(run.totals.principal, 2)}</b></div>
      <div><span>Gross interest</span><b>${fmtNum(run.totals.gross, 2)}</b></div>
      <div><span>TDS</span><b>${fmtNum(run.totals.tds, 2)}</b></div>
      <div><span>Net payable</span><b>${fmtNum(run.totals.net, 2)}</b></div>
    </div>
    <table class="pt">
      <thead><tr><th style="width:4%">#</th><th style="width:22%">Holder</th><th style="width:20%">Bank</th>
      <th class="r" style="width:12%">Principal</th><th class="r" style="width:8%">Rate</th>
      <th class="r" style="width:8%">Days</th><th class="r" style="width:13%">Interest</th>
      <th class="r" style="width:10%">TDS</th><th class="r" style="width:13%">Net</th></tr></thead>
      <tbody>${run.rows.map((r, i) => `<tr>
        <td>${i + 1}</td><td>${esc(r.dep.holder)}${r.dep.fdNo ? "<br><small>" + esc(r.dep.fdNo) + "</small>" : ""}</td>
        <td>${esc(r.dep.bank || "—")}</td>
        <td class="r">${fmtNum(r.dep.principal, 2)}</td><td class="r">${fmtNum(r.dep.rate, 2)}%</td>
        <td class="r">${r.days}</td><td class="r">${fmtNum(r.gross, 2)}</td>
        <td class="r">${fmtNum(r.tds, 2)}</td><td class="r">${fmtNum(r.net, 2)}</td></tr>`).join("")}</tbody>
      <tfoot><tr><td colspan="3"><b>Total</b></td><td class="r"><b>${fmtNum(run.totals.principal, 2)}</b></td><td></td>
        <td class="r"><b>${run.totals.days}</b></td><td class="r"><b>${fmtNum(run.totals.gross, 2)}</b></td>
        <td class="r"><b>${fmtNum(run.totals.tds, 2)}</b></td><td class="r"><b>${fmtNum(run.totals.net, 2)}</b></td></tr></tfoot>
    </table>
    ${run.holders.length > 1 ? `<h2>By holder</h2><table class="pt"><thead><tr><th>Holder</th><th class="r">FDs</th><th class="r">Principal</th><th class="r">Interest</th><th class="r">TDS</th><th class="r">Net</th></tr></thead>
      <tbody>${run.holders.map(h => `<tr><td>${esc(h.holder)}</td><td class="r">${h.n}</td><td class="r">${fmtNum(h.principal, 2)}</td><td class="r">${fmtNum(h.gross, 2)}</td><td class="r">${fmtNum(h.tds, 2)}</td><td class="r">${fmtNum(h.net, 2)}</td></tr>`).join("")}</tbody></table>` : ""}
    <p class="foot-note">${words(run.totals.gross)}</p>
    <div class="sign-row"><div>Prepared by</div><div>Received by</div></div>`;
  printHtml("Interest Run", body, { wide: true });
  logAudit("print_run", irRange().labelEn);
}

/* ---------------- archive of saved runs ---------------- */
async function saveRun(run) {
  const snap = {
    id: "run_" + Date.now(),
    savedAt: new Date().toISOString(),
    period: { type: IR.type, label: run.range.label, labelEn: run.range.labelEn, from: bsKey(run.range.from.y, run.range.from.m, run.range.from.d), to: bsKey(run.range.to.y, run.range.to.m, run.range.to.d) },
    basis: IR.basis, compound: IR.compound, scope: IR.scope,
    totals: { fds: run.totals.fds, gross: run.totals.gross, tds: run.totals.tds, net: run.totals.net, days: run.totals.days, principal: run.totals.principal },
    rows: run.rows.map(r => ({
      id: r.dep.id, holder: r.dep.holder, bank: r.dep.bank, fdNo: r.dep.fdNo,
      principal: r.dep.principal, rate: r.dep.rate, days: r.days,
      gross: r.gross, tds: r.tds, net: r.net
    }))
  };
  const list = (await Store.kvGet("interestRuns", []).catch(() => [])).slice();
  list.unshift(snap);
  const nextRuns = list.slice(0, 40);
  await Store.kvSet("interestRuns", nextRuns);
  S.interestRuns = nextRuns;
  logAudit("interest_run", `${snap.period.labelEn} · ${fmtMoney(snap.totals.gross, 2)}`);
  toast("✓ " + (LANG === "ne" ? "ब्याज रन सुरक्षित भयो" : "Interest run saved"), { type: "success" });
  irRenderArchive();
}
function normalizeSavedRun(r) {
  if (!r || typeof r !== "object" || !r.id) return null;
  const period = r.period && typeof r.period === "object" ? r.period : {};
  const totals = r.totals && typeof r.totals === "object" ? r.totals : {};
  const rows = Array.isArray(r.rows) ? r.rows.filter(x => x && typeof x === "object") : [];
  return { ...r, period, totals, rows };
}
async function irRenderArchive() {
  const host = $("#irArchive");
  if (!host) return;
  const raw = await Store.kvGet("interestRuns", []).catch(() => []);
  const list = Array.isArray(raw) ? raw.map(normalizeSavedRun).filter(Boolean) : [];
  S.interestRuns = list;
  if (!list.length) { host.innerHTML = `<p class="muted pad">${LANG === "ne" ? "अझै कुनै रन सुरक्षित छैन।" : "No saved runs yet."}</p>`; return; }
  host.innerHTML = list.map(r => `<div class="run-row" data-run="${esc(r.id)}">
    <div class="run-ico">∑</div>
    <div class="run-main">
      <b>${esc(LANG === "ne" ? (r.period.label || r.period.labelEn || "") : (r.period.labelEn || r.period.label || ""))}</b>
      <small>${esc(bsKeyToShort(r.period.from))} → ${esc(bsKeyToShort(r.period.to))} · ${fmtNum(r.totals.fds || 0)} FD · actual/${esc(String(r.basis || 365))}${r.compound ? " · compound" : ""}</small>
    </div>
    <div class="run-val"><b>${fmtMoney(r.totals.gross || 0, 0)}</b><small>${LANG === "ne" ? "खुद" : "net"} ${fmtMoneyShort(r.totals.net || 0)}</small></div>
    <button class="icon-btn run-del" data-rundel="${esc(r.id)}" title="${t("delete")}">✕</button>
  </div>`).join("");
  host.querySelectorAll("[data-run]").forEach(el => el.onclick = e => {
    if (e.target.closest("[data-rundel]")) return;
    openRun(runById(el.dataset.run, list));
  });
  host.querySelectorAll("[data-rundel]").forEach(b => b.onclick = async e => {
    e.stopPropagation();
    const ok = await confirmDialog({ title: t("delete"), danger: true, confirmText: t("delete"), message: LANG === "ne" ? "यो सुरक्षित रन मेट्ने हो?" : "Delete this saved run?" });
    if (!ok) return;
    const next = list.filter(x => x.id !== b.dataset.rundel);
    await Store.kvSet("interestRuns", next);
    S.interestRuns = next;
    irRenderArchive();
  });
}
function runById(id, list) { return (list || []).find(r => r.id === id); }
function bsKeyToShort(k) { const o = parseBsKey(k); return o ? formatBs(o.y, o.m, o.d, "short") : String(k == null ? "" : k); }

function openRun(raw) {
  const r = normalizeSavedRun(raw);
  if (!r) return;
  const basis = esc(String(r.basis || 365));
  const fromS = esc(bsKeyToShort(r.period.from)), toS = esc(bsKeyToShort(r.period.to));
  Modal.open(`
    <div class="run-detail">
      <div class="ir-period"><span class="ir-period-ico">∑</span><div><b>${esc(LANG === "ne" ? (r.period.label || r.period.labelEn || "") : (r.period.labelEn || r.period.label || ""))}</b>
        <small>${fromS} → ${toS} · actual/${basis}</small></div></div>
      <div class="detail-hero">
        <div><span>${t("interest")}</span><b class="green">${fmtMoney(r.totals.gross || 0, 0)}</b></div>
        <div><span>TDS</span><b class="rose">${fmtMoney(r.totals.tds || 0, 0)}</b></div>
        <div><span>${LANG === "ne" ? "खुद" : "Net"}</span><b>${fmtMoney(r.totals.net || 0, 0)}</b></div>
      </div>
      <div class="table-wrap"><table class="table tight"><thead><tr><th>${t("holder")}</th><th>${t("institution")}</th><th class="r">${t("principal")}</th><th class="r">${LANG === "ne" ? "दिन" : "Days"}</th><th class="r">${t("interest")}</th></tr></thead>
        <tbody>${r.rows.map(x => `<tr><td>${esc(x.holder || "")}</td><td>${esc(x.bank || "—")}</td><td class="r">${fmtMoney(x.principal || 0, 0)}</td><td class="r">${fmtNum(x.days || 0)}</td><td class="r b">${fmtMoney(x.gross || 0, 0)}</td></tr>`).join("")}</tbody></table></div>
      <div class="sticky-actions">
        <button class="btn ghost" id="runCsv">⤓ CSV</button>
        <button class="btn primary" id="runPrint">⎙ ${t("print")}</button>
      </div>
    </div>`, { title: "∑ " + (LANG === "ne" ? "सुरक्षित ब्याज रन" : "Saved interest run"), size: "sm", sheet: true,
    onMount(w) {
      $("#runCsv", w).onclick = () => {
        const header = ["Holder", "Bank", "FD No", "Principal", "Rate", "Days", "Interest", "TDS", "Net"];
        const rows = r.rows.map(x => [x.holder, x.bank, x.fdNo, x.principal, x.rate, x.days, (+x.gross || 0).toFixed(2), (+x.tds || 0).toFixed(2), (+x.net || 0).toFixed(2)]);
        downloadCsvText(toCSV([header, ...rows]), `fd-run-${r.period.from || "saved"}.csv`);
      };
      $("#runPrint", w).onclick = () => {
        printHtml("Interest Run", `<h1>Interest Run — ${esc(r.period.labelEn || r.period.label || "")}</h1>
          <p class="sub">${fromS} → ${toS} · actual/${basis}</p>
          <div class="psum"><div><span>FDs</span><b>${fmtNum(r.totals.fds || 0)}</b></div><div><span>Interest</span><b>${fmtNum(r.totals.gross || 0, 2)}</b></div>
          <div><span>TDS</span><b>${fmtNum(r.totals.tds || 0, 2)}</b></div><div><span>Net</span><b>${fmtNum(r.totals.net || 0, 2)}</b></div></div>
          <table class="pt"><thead><tr><th>Holder</th><th>Bank</th><th class="r">Principal</th><th class="r">Days</th><th class="r">Interest</th><th class="r">TDS</th><th class="r">Net</th></tr></thead>
          <tbody>${r.rows.map(x => `<tr><td>${esc(x.holder || "")}</td><td>${esc(x.bank || "")}</td><td class="r">${fmtNum(x.principal || 0, 2)}</td><td class="r">${fmtNum(x.days || 0)}</td><td class="r">${fmtNum(x.gross || 0, 2)}</td><td class="r">${fmtNum(x.tds || 0, 2)}</td><td class="r">${fmtNum(x.net || 0, 2)}</td></tr>`).join("")}</tbody></table>`, { wide: true });
      };
    } });
}

/* ===========================================================
   Smart insights — an on-device analysis engine.
   Everything runs locally: trend fitting, rate benchmarking,
   concentration/liquidity modelling, renewal-behaviour scoring
   and plain-language recommendations. No network calls.
   =========================================================== */

let AI_BENCHMARK = {
  // typical Nepali FD ranges by tenor bucket (indicative, editable in Settings)
  short: { label: "≤ 6 months", min: 6.5, max: 9.5 },
  mid: { label: "6–15 months", min: 7.5, max: 11 },
  long: { label: "15+ months", min: 8, max: 11.5 }
};
const AI_BENCHMARK_DEFAULT = JSON.parse(JSON.stringify(AI_BENCHMARK));
function aiApplyBenchmark(saved) {
  if (!saved) return;
  ["short", "mid", "long"].forEach(k => {
    if (!saved[k]) return;
    const lo = parseFloat(saved[k].min), hi = parseFloat(saved[k].max);
    if (isFinite(lo)) AI_BENCHMARK[k].min = lo;
    if (isFinite(hi)) AI_BENCHMARK[k].max = hi;
  });
}

const SEV = { critical: 3, warn: 2, info: 1, good: 0 };

function aiTone(sev) { return sev === 3 ? "critical" : sev === 2 ? "warn" : sev === 1 ? "info" : "good"; }
function hazard(r) { return r <= 0 ? 99 : -(Math.log(1 - r) / Math.log(2)); }

/* ---------------- core analysis ---------------- */
function runAnalysis(ref) {
  const today = ref || todayBs();
  const list = enriched();
  const live = list.filter(d => d._status !== "closed");
  const active = live.filter(d => d._status === "active");
  const matured = live.filter(d => d._status === "matured");
  const pending = matured.filter(d => !d.resolution);
  const resolved = list.filter(d => d.resolution);
  const insights = [];

  // title/body are plain text. renderInsights()/printHtml() escape them; never
  // build HTML here, since bank and holder names come from imported backups.
  const push = (sev, title, body, action) => insights.push({
    sev, id: "ins_" + insights.length, title: String(title), body: String(body), action: action || null
  });

  /* ---------- 1. maturity & renewal pressure ---------- */
  const withAlerts = active.map(d => ({ d, a: alertLevel(d, today) })).filter(x => x.a.level !== "normal");
  const blink = withAlerts.filter(x => x.a.level === "blink");
  const red = withAlerts.filter(x => x.a.level === "red");
  const blue = withAlerts.filter(x => x.a.level === "blue");
  const overdueAmt = pending.reduce((a, d) => a + d.principal, 0);

  if (pending.length) {
    const oldest = pending.slice().sort((a, b) => a.maturityDate.localeCompare(b.maturityDate))[0];
    const od = Math.abs(daysToMaturity(oldest, today));
    push(3, LANG2("निर्णय बाँकी: परिपक्व भइसकेका निक्षेप", "Pending decision: matured FDs"),
      LANG2(
        `${toNeDigits(pending.length)} निक्षेप (रु ${fmtNum(overdueAmt, 0)}) परिपक्व भइसके तर नवीकरण/भुक्तानी छानिएको छैन। सबैभन्दा पुरानो ${toNeDigits(od)} दिन अघि परिपक्व भयो। यी निक्षेपमा ब्याज रोकिएको हुनसक्छ।`,
        `${pending.length} FDs (Rs ${fmtNum(overdueAmt, 0)}) have matured with no renewed/settled decision. The oldest matured ${od} days ago; interest may have stopped accruing.`),
      { label: LANG2("अब निर्णय गर्नुहोस्", "Resolve now"), go: "maturity" });
  }
  if (blink.length) {
    push(3, LANG2("१० दिनभित्र परिपक्व", "Matures within 10 days"),
      LANG2(`${toNeDigits(blink.length)} निक्षेप (रु ${fmtNum(blink.reduce((a, x) => a + x.d.principal, 0), 0)}) दश दिनभित्र परिपक्व हुँदैछन् — नवीकरणको तयारी गर्नुहोस्।`,
        `${blink.length} FDs (Rs ${fmtNum(blink.reduce((a, x) => a + x.d.principal, 0), 0)}) mature within 10 days — prepare the renewal instructions.`),
      { label: LANG2("हेर्नुहोस्", "View"), go: "deposits" });
  } else if (red.length) {
    push(2, LANG2("१५ दिनभित्र परिपक्व", "Matures within 15 days"),
      LANG2(`${toNeDigits(red.length)} निक्षेप चाँडै परिपक्व हुँदैछन्।`, `${red.length} FDs mature within 15 days.`));
  } else if (blue.length) {
    push(1, LANG2("३० दिनभित्र परिपक्व", "Matures within 30 days"),
      LANG2(`${toNeDigits(blue.length)} निक्षेप अबको एक महिनामा परिपक्व हुनेछन्।`, `${blue.length} FDs mature in the next month.`));
  }

  /* ---------- 2. cash-flow forecast (next 6 BS months) ---------- */
  const forecast = [];
  let cy = today.y, cm = today.m;
  for (let i = 0; i < 6; i++) {
    const items = active.filter(d => d._mat && d._mat.y === cy && d._mat.m === cm);
    forecast.push({ y: cy, m: cm, amount: items.reduce((a, d) => a + d.principal, 0), count: items.length });
    const nx = addMonthsBs({ y: cy, m: cm, d: 1 }, 1); cy = nx.y; cm = nx.m;
  }
  const next6 = forecast.reduce((a, f) => a + f.amount, 0);
  const peak = forecast.slice().sort((a, b) => b.amount - a.amount)[0];
  const mean = forecast.reduce((a, f) => a + f.amount, 0) / forecast.length;
  const sd = Math.sqrt(forecast.reduce((a, f) => a + Math.pow(f.amount - mean, 2), 0) / forecast.length);
  const cv = mean > 0 ? sd / mean : 0;
  if (next6 > 0) {
    const pctOfBook = totals(live).principal > 0 ? (next6 / totals(live).principal) * 100 : 0;
    push(peak.amount > mean * 1.8 && forecast.length > 2 ? 2 : 1,
      LANG2("नगद प्रवाह पूर्वानुमान", "Cash-flow forecast"),
      LANG2(
        `आगामी ६ महिनामा रु ${fmtNum(next6, 0)} (कुल साँवाको ${fmtNum(pctOfBook, 1)}%) परिपक्व हुँदैछ। सबैभन्दा बढी ${BS_MONTHS_NE[peak.m - 1]} ${toNeDigits(peak.y)} मा रु ${fmtNum(peak.amount, 0)} — त्यो महिना पुनःलगानीको योजना बनाउनुहोस्।`,
        `Rs ${fmtNum(next6, 0)} (${fmtNum(pctOfBook, 1)}% of the book) matures in the next 6 months. The peak is ${BS_MONTHS_EN[peak.m - 1]} ${peak.y} at Rs ${fmtNum(peak.amount, 0)} — plan reinvestment for that month.`),
      { label: LANG2("प्रतिवेदन", "Reports"), go: "reports" });
    if (cv > 0.9) {
      push(1, LANG2("असमान परिपक्वता ढाँचा", "Lumpy maturity profile"),
        LANG2(`मासिक परिपक्वताको फैलावट असन्तुलित छ (भिन्नता गुणक ${fmtNum(cv, 2)})। केही निक्षेप फरक महिनामा सार्दा नगद प्रवाह सहज हुन्छ।`,
          `Monthly maturities are uneven (coefficient of variation ${fmtNum(cv, 2)}). Staggering a few deposits would smooth liquidity.`));
    }
  }

  /* ---------- 3. rate benchmarking ---------- */
  const rated = live.filter(d => d.rate > 0);
  if (rated.length) {
    const avg = rated.reduce((a, d) => a + d.rate, 0) / rated.length;
    const wAvg = rated.reduce((a, d) => a + d.rate * d.principal, 0) / Math.max(1, rated.reduce((a, d) => a + d.principal, 0));
    const bench = bucket => {
      const months = Math.max(1, Math.round(monthsDiffBs(parseBsKey(bucket.startDate), parseBsKey(bucket.maturityDate))));
      return months <= 6 ? AI_BENCHMARK.short : months <= 15 ? AI_BENCHMARK.mid : AI_BENCHMARK.long;
    };
    const under = rated.filter(d => d.rate < bench(d).min - 0.25);
    const losing = under.reduce((a, d) => {
      const m = depositMath(d, today);
      const gap = bench(d).min - d.rate;
      return a + (d.principal * gap) / 100 * (Math.max(0, m ? m.remaining : 0) / 365);
    }, 0);
    if (under.length) {
      push(2, LANG2("बजारभन्दा कम ब्याजदर", "Below-market rates"),
        LANG2(
          `${toNeDigits(under.length)} निक्षेपमा ब्याजदर समान अवधिको सामान्य दायराभन्दा कम छ। अवधि सकिन बाँकी अवधिमा अनुमानित रु ${fmtNum(losing, 0)} ब्याज गुम्न सक्छ।`,
          `${under.length} FDs sit below the indicative range for their tenor; an estimated Rs ${fmtNum(losing, 0)} of interest is at stake over the remaining term.`),
        { label: LANG2("दर हेर्नुहोस्", "Review rates"), go: "deposits" });
    }
    const high = rated.filter(d => d.rate > bench(d).max + 0.75);
    if (high.length) {
      push(1, LANG2("असामान्य उच्च दर", "Unusually high rates"),
        LANG2(`${toNeDigits(high.length)} निक्षेपको दर बजार दायराभन्दा धेरै माथि छ — स्रोत र जोखिम जाँच्नुहोस्।`,
          `${high.length} FDs pay well above the indicative range — verify the source and the risk.`));
    }
    push(0, LANG2("भारित औसत प्रतिफल", "Weighted average yield"),
      LANG2(`तपाईंको पोर्टफोलियोको साँवा-भारित औसत दर ${fmtNum(wAvg, 2)}% छ (साधारण औसत ${fmtNum(avg, 2)}%)।`,
        `Principal-weighted average rate is ${fmtNum(wAvg, 2)}% (simple average ${fmtNum(avg, 2)}%).`));
  }

  /* ---------- 4. concentration risk ---------- */
  const T = totals(live);
  const byBank = {}, byHolder = {};
  live.forEach(d => {
    byBank[d.bank || "—"] = (byBank[d.bank || "—"] || 0) + d.principal;
    byHolder[d.holder || "—"] = (byHolder[d.holder || "—"] || 0) + d.principal;
  });
  const topBank = Object.entries(byBank).sort((a, b) => b[1] - a[1])[0];
  const topHolder = Object.entries(byHolder).sort((a, b) => b[1] - a[1])[0];
  if (topBank && T.principal > 0) {
    const share = (topBank[1] / T.principal) * 100;
    if (share >= 60) {
      push(2, LANG2("संस्थागत केन्द्रीकरण", "Institution concentration"),
        LANG2(`कुल साँवाको ${fmtNum(share, 1)}% ${topBank[0]} मा छ। निक्षेप बीमा सीमा र संस्थागत जोखिम हेर्दै विविधीकरण गर्नुहोस्।`,
          `${fmtNum(share, 1)}% of principal sits with ${topBank[0]}. Consider diversifying against deposit-insurance limits and institution risk.`));
    } else if (share < 40 && Object.keys(byBank).length >= 3) {
      push(0, LANG2("राम्रो विविधीकरण", "Healthy diversification"),
        LANG2(`सबैभन्दा ठूलो संस्थामा कुल साँवाको ${fmtNum(share, 1)}% मात्र छ — ${toNeDigits(Object.keys(byBank).length)} संस्थामा फैलिएको।`,
          `The largest institution holds only ${fmtNum(share, 1)}% of principal across ${Object.keys(byBank).length} institutions.`));
    }
  }
  if (topHolder && T.principal > 0 && Object.keys(byHolder).length > 1) {
    const share = (topHolder[1] / T.principal) * 100;
    if (share >= 80) {
      push(1, LANG2("एकल खातावालामा निर्भरता", "Single-holder dependency"),
        LANG2(`कुल साँवाको ${fmtNum(share, 1)}% ${topHolder[0]} को नाममा छ।`, `${fmtNum(share, 1)}% of principal belongs to ${topHolder[0]}.`));
    }
  }

  /* ---------- 5. TDS / tax planning ---------- */
  const fyStartY = fyStartYear(today);
  const fyS = { y: fyStartY, m: 4, d: 1 };
  const fyNext = { y: fyStartY + 1, m: 4, d: 1 };
  const fyAccrual = live.reduce((a, d) => {
    const r = accrueBetween(d, fyS, fyNext);
    a.gross += r.gross;
    a.tds += r.tds;
    return a;
  }, { gross: 0, tds: 0 });
  const fyInterestPaid = fyAccrual.gross;
  const tdsEst = fyAccrual.tds;
  if (fyInterestPaid > 0) {
    const effPct = fyInterestPaid > 0 ? (tdsEst / fyInterestPaid) * 100 : taxRateFor("individual");
    push(1, LANG2("आ.व. " + toNeDigits(fyLabel(fyStartY)) + " कर अनुमान", "FY " + fyLabel(fyStartY) + " tax outlook"),
      LANG2(
        `यो आर्थिक वर्षमा अनुमानित ब्याज आय रु ${fmtNum(fyInterestPaid, 0)}; अनुमानित टीडीएस (${fmtPct(effPct, 2)}%) करिब रु ${fmtNum(tdsEst, 0)}। पाँच लाखभन्दा बढी ब्याज आय भए वार्षिक विवरणमा समावेश गर्नुहोस्।`,
        `Estimated interest income this fiscal year is Rs ${fmtNum(fyInterestPaid, 0)}; estimated TDS (${fmtPct(effPct, 2)}%) is about Rs ${fmtNum(tdsEst, 0)}. Declare it if total interest income exceeds Rs 5,00,000.`));
  }

  /* ---------- 6. renewal behaviour ---------- */
  const renewals = resolved.filter(d => d.resolution === "renewed");
  const settlements = resolved.filter(d => d.resolution === "settled");
  if (resolved.length >= 2) {
    const rate = (renewals.length / resolved.length) * 100;
    push(0, LANG2("नवीकरण व्यवहार", "Renewal behaviour"),
      LANG2(
        `हालसम्म ${toNeDigits(resolved.length)} परिपक्व निक्षेपमध्ये ${toNeDigits(renewals.length)} नवीकरण (${fmtNum(rate, 0)}%) र ${toNeDigits(settlements.length)} भुक्तानी भएका छन्।`,
        `Of ${resolved.length} matured FDs, ${renewals.length} were renewed (${fmtNum(rate, 0)}%) and ${settlements.length} settled.`));
    // average decision lag
    const lags = resolved.filter(d => d.resolvedBs && d.resolvedBs.length === 10).map(d => Math.max(0, diffDaysBs(parseBsKey(d.maturityDate), parseBsKey(d.resolvedBs))));
    if (lags.length) {
      const avgLag = lags.reduce((a, b) => a + b, 0) / lags.length;
      if (avgLag > 7) {
        push(1, LANG2("ढिलो निर्णय", "Slow maturity decisions"),
          LANG2(`परिपक्वतापछि निर्णय गर्न औसत ${toNeDigits(fmtNum(avgLag, 0))} दिन लागेको छ — यति अवधिमा ब्याज प्रायः रोकिन्छ।`,
            `Decisions are taken about ${fmtNum(avgLag, 0)} days after maturity on average — interest usually stops during that gap.`));
      }
    }
  } else {
    push(1, LANG2("नवीकरण इतिहास छैन", "No renewal history yet"),
      LANG2("पहिलो परिपक्वता भएपछि यहाँ नवीकरण/भुक्तानीको ढाँचा र सिफारिस देखिनेछ।",
        "Once your first maturity is resolved, renewal patterns and advice will appear here."));
  }

  /* ---------- 7. data hygiene ---------- */
  const missingBank = live.filter(d => !d.bank).length;
  const missingNo = live.filter(d => !d.fdNo).length;
  const noCert = live.filter(d => !(d.certificates || []).length).length;
  if (missingBank || missingNo) {
    push(1, LANG2("अपूर्ण विवरण", "Incomplete records"),
      LANG2(`${toNeDigits(missingBank)} निक्षेपमा बैंक र ${toNeDigits(missingNo)} मा एफडी नम्बर छैन — लेखापरीक्षणका लागि भर्नु राम्रो।`,
        `${missingBank} FDs have no bank and ${missingNo} no FD number — worth filling in for audit.`));
  }
  if (noCert && live.length > 2) {
    push(1, LANG2("प्रमाणपत्र संलग्न छैन", "Certificates not attached"),
      LANG2(`${toNeDigits(noCert)} निक्षेपमा प्रमाणपत्र स्क्यान छैन। भविष्यको लेखापरीक्षणका लागि फोटो खिचेर जोड्न सकिन्छ।`,
        `${noCert} FDs have no certificate scan. A phone photo attached to each record helps future audits.`));
  }
  const losShare = live.filter(d => d._mat && Math.round(monthsDiffBs(d._start, d._mat)) <= 6).length;
  if (live.length >= 4 && losShare / live.length > 0.5) {
    push(1, LANG2("धेरै छोटो अवधि", "Short-tenor heavy"),
      LANG2(`आधाभन्दा बढी निक्षेप ६ महिनाभित्र परिपक्व हुन्छन् — पुनःलगानीको जोखिम (reinvestment risk) बढी हुन्छ; लामो अवधि मिसाउनुहोस्।`,
        `More than half your FDs mature within 6 months, which raises reinvestment risk — consider mixing in longer tenors.`));
  }

  /* ---------- 8. pending / snoozed ---------- */
  const snoozed = live.filter(d => d.reminderSnoozedBs && parseBsKey(d.reminderSnoozedBs) && diffDaysBs(today, parseBsKey(d.reminderSnoozedBs)) > 0);
  if (snoozed.length) {
    push(1, LANG2("सम्झना स्थगित", "Reminders snoozed"),
      LANG2(`${toNeDigits(snoozed.length)} निक्षेपको सम्झना स्थगित छ — बिर्सनु अघि फेरि हेर्नुहोस्।`,
        `${snoozed.length} FDs have snoozed reminders — revisit before they are forgotten.`));
  }

  /* ---------- health score ---------- */
  const score = healthScore({ list, live, active, pending, byBank, T, today });
  insights.sort((a, b) => b.sev - a.sev || a.title.localeCompare(b.title));

  return {
    when: today, insights, score,
    forecast, pending, active, live, matured,
    alerts: { blink, red, blue, overdue: pending },
    counts: { total: live.length, active: active.length, matured: matured.length, pending: pending.length, resolved: resolved.length }
  };
}

/** 0–100 health score with sub-scores and the reasons behind them */
function healthScore({ list, live, active, pending, byBank, T, today }) {
  const parts = [];
  if (!live.length) return { total: 0, parts: [], empty: true };

  // 1. maturity follow-through
  const maturedTotal = live.filter(d => d._status === "matured" || d.resolution).length;
  const pendingN = pending.length;
  const followScore = maturedTotal ? clamp(100 - (pendingN / Math.max(1, maturedTotal)) * 100, 0, 100) : 100;
  parts.push({ key: LANG2("परिपक्वता व्यवस्थापन", "Maturity follow-through"), value: followScore, weight: 0.3 });

  // 2. concentration
  const topShare = Object.values(byBank).length ? Math.max(...Object.values(byBank)) / Math.max(1, T.principal) : 1;
  parts.push({ key: LANG2("विविधीकरण", "Diversification"), value: clamp(100 - (topShare - 0.3) * 160, 0, 100), weight: 0.25 });

  // 3. rate quality
  const rated = live.filter(d => d.rate > 0);
  let rateScore = 100;
  if (rated.length) {
    const avg = rated.reduce((a, d) => a + d.rate, 0) / rated.length;
    rateScore = clamp(((avg - 5) / 6) * 100, 0, 100);
  }
  parts.push({ key: LANG2("प्रतिफल", "Yield quality"), value: rateScore, weight: 0.2 });

  // 4. liquidity spread (lower extreme concentration = better)
  const horizon = [0, 1, 2, 3, 4, 5].map(i => {
    const m = addMonthsBs(today, i);
    return active.filter(d => d._mat && d._mat.y === m.y && d._mat.m === m.m).reduce((a, d) => a + d.principal, 0);
  });
  const hMax = Math.max(...horizon, 1), hSum = horizon.reduce((a, b) => a + b, 0) || 1;
  parts.push({ key: LANG2("तरलता सन्तुलन", "Liquidity balance"), value: clamp(100 - (hMax / hSum) * 120, 0, 100), weight: 0.15 });

  // 5. record completeness
  const complete = live.filter(d => d.bank && d.fdNo && d._mat && d._start).length / live.length * 100;
  parts.push({ key: LANG2("अभिलेख पूर्णता", "Record completeness"), value: complete, weight: 0.1 });

  const total = parts.reduce((a, p) => a + p.value * p.weight, 0);
  return { total: Math.round(total), parts, empty: false };
}

function LANG2(ne, en) { return LANG === "ne" ? ne : en; }

/* ===========================================================
   UI — insight cards
   =========================================================== */
function renderInsights(host, opts) {
  const limit = opts && opts.limit ? opts.limit : 99;
  const compact = !!(opts && opts.compact);
  const a = runAnalysis();
  if (!a.live.length) {
    host.innerHTML = `<div class="empty small"><p class="muted">${LANG2("विश्लेषणका लागि पहिले निक्षेप थप्नुहोस्।", "Add deposits to unlock analysis.")}</p></div>`;
    return;
  }
  const shown = a.insights.slice(0, limit);
  host.innerHTML = `
    <div class="ai-head">
      <div class="ai-score ${a.score.total >= 75 ? "good" : a.score.total >= 50 ? "mid" : "low"}">
        <svg viewBox="0 0 44 44" width="48" height="48">
          <circle cx="22" cy="22" r="18" fill="none" stroke="var(--line)" stroke-width="4"/>
          <circle cx="22" cy="22" r="18" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"
            stroke-dasharray="${(2 * Math.PI * 18).toFixed(1)}" stroke-dashoffset="${(2 * Math.PI * 18 * (1 - a.score.total / 100)).toFixed(1)}"
            transform="rotate(-90 22 22)"/>
        </svg>
        <div><b>${fmtNum(a.score.total)}</b><small>${LANG2("स्वास्थ्य", "health")}</small></div>
      </div>
      <div class="ai-summary">
        <b>${LANG2("स्मार्ट विश्लेषण", "Smart analysis")}</b>
        <small>${LANG2(`${toNeDigits(a.counts.total)} निक्षेप · ${toNeDigits(a.counts.pending)} निर्णय बाँकी · ${toNeDigits(a.insights.length)} अन्तर्दृष्टि`, `${a.counts.total} FDs · ${a.counts.pending} pending · ${a.insights.length} insights`)}</small>
      </div>
      ${!compact ? `<button class="btn ghost sm" data-ai-refresh>↻</button>` : ""}
    </div>
    ${!compact ? `<div class="ai-parts">${a.score.parts.map(p => `
      <div class="ai-part">
        <div class="ai-part-top"><span>${esc(p.key)}</span><b>${fmtNum(Math.round(p.value))}</b></div>
        <div class="pbar ${p.value >= 70 ? "ok" : p.value >= 40 ? "mid" : "low"}"><span style="width:${p.value}%"></span></div>
      </div>`).join("")}</div>` : ""}
    <div class="ai-list">
      ${shown.map(ins => `<div class="ai-card sev-${aiTone(ins.sev)}">
        <div class="ai-ico">${ins.sev === 3 ? "⚑" : ins.sev === 2 ? "!" : ins.sev === 1 ? "i" : "✓"}</div>
        <div class="ai-body">
          <b>${esc(ins.title)}</b>
          <p>${esc(ins.body)}</p>
          ${ins.action ? `<button class="link" data-ai-go="${esc(ins.action.go)}">${esc(ins.action.label)} →</button>` : ""}
        </div>
      </div>`).join("")}
    </div>`;
  host.querySelectorAll("[data-ai-go]").forEach(b => b.onclick = () => go(b.dataset.aiGo));
  const rf = host.querySelector("[data-ai-refresh]");
  if (rf) rf.onclick = () => { renderInsights(host, opts); toast(LANG2("विश्लेषण अद्यावधिक भयो", "Analysis refreshed"), { type: "success" }); };
}

/** full-screen insight sheet (used from Settings / alerts) */
function openInsightSheet() {
  const a = runAnalysis();
  Modal.open(`
    <div class="ai-sheet">
      <div class="ai-hero">
        <div class="ai-hero-grad"></div>
        <div class="ai-hero-body">
          <div class="ai-hero-score"><b>${toNeDigits(a.score.total)}</b><span>/ १००</span></div>
          <div>
            <b>${LANG2("पोर्टफोलियो स्वास्थ्य", "Portfolio health")}</b>
            <small>${LANG2(`${toNeDigits(a.counts.total)} निक्षेप · ${toNeDigits(a.counts.pending)} निर्णय बाँकी`, `${a.counts.total} FDs · ${a.counts.pending} pending decisions`)}</small>
          </div>
        </div>
      </div>
      <div id="aiSheetBody"></div>
      <div class="sticky-actions">
        <button class="btn ghost" id="aiSheetClose">${t("close")}</button>
        <button class="btn primary" id="aiSheetPdf">⎙ ${t("pdf")}</button>
      </div>
    </div>`, {
    title: "✨ " + t("insights"), size: "md", sheet: true,
    onMount(w) {
      renderInsights($("#aiSheetBody", w), { limit: 20 });
      $("#aiSheetClose", w).onclick = () => Modal.close();
      $("#aiSheetPdf", w).onclick = () => {
        printHtml(LANG2("स्मार्ट अन्तर्दृष्टि", "Smart insights"), `
          <h1>Smart Insights — portfolio health ${a.score.total}/100</h1>
          <p class="sub">${formatBs(todayBs().y, todayBs().m, todayBs().d, "long")} · ${a.counts.total} FDs · ${a.counts.pending} pending · generated locally, no data leaves the device</p>
          <h2>Health breakdown</h2>
          <table class="pt"><thead><tr><th>Area</th><th class="r">Score</th></tr></thead>
          <tbody>${a.score.parts.map(p => `<tr><td>${esc(p.key)}</td><td class="r">${Math.round(p.value)}</td></tr>`).join("")}</tbody></table>
          <h2>Insights</h2>
          <table class="pt"><thead><tr><th style="width:6%">#</th><th style="width:28%">Finding</th><th>Detail</th></tr></thead>
          <tbody>${a.insights.map((ins, i) => `<tr><td>${i + 1}</td><td><b>${esc(ins.title)}</b></td><td>${esc(ins.body)}</td></tr>`).join("")}</tbody></table>
          <p class="foot-note">Cash-flow forecast: ${a.forecast.map(f => `${BS_MONTHS_SHORT_EN[f.m - 1]} ${f.y}: ${fmtNum(f.amount, 0)}`).join(" · ")}</p>`);
      };
    }
  });
}

/* ===========================================================
   Maturity register + renewal alerts + renewed/settled flow
   =========================================================== */

const MAT = { filter: "pending", q: "", y: "" };

/** every matured FD with its resolution state */
function maturityRegister() {
  return enriched()
    .filter(d => d._status === "matured" || d.resolution)
    .map(d => ({ ...d, _pending: !d.resolution, _lag: d.resolvedBs ? Math.max(0, diffDaysBs(parseBsKey(d.maturityDate) || todayBs(), parseBsKey(d.resolvedBs) || todayBs())) : null }))
    .sort((a, b) => {
      if (a._pending !== b._pending) return a._pending ? -1 : 1;
      return (b.maturityDate || "").localeCompare(a.maturityDate || "");
    });
}

/** active FDs inside the alert window */
function alertList() {
  return enriched()
    .filter(d => d._status === "active" && needsAttention(d))
    .map(d => ({ ...d, _alert: alertLevel(d) }))
    .filter(x => x._alert.level !== "normal")
    .sort((a, b) => a._alert.days - b._alert.days);
}

/* ---------------- alert strip (used on dashboard + deposits) ---------------- */
function alertStripHtml() {
  const list = alertList();
  if (!list.length) return "";
  const pend = maturityRegister().filter(d => d._pending);
  const groups = [
    { level: "overdue", items: pend, label: LANG2("निर्णय बाँकी", "decision pending") },
    { level: "blink", items: list.filter(x => x._alert.level === "blink"), label: LANG2("१० दिनभित्र", "within 10 days") },
    { level: "red", items: list.filter(x => x._alert.level === "red"), label: LANG2("१५ दिनभित्र", "within 15 days") },
    { level: "blue", items: list.filter(x => x._alert.level === "blue"), label: LANG2("३० दिनभित्र", "within 30 days") }
  ].filter(g => g.items.length);
  return `<div class="alert-strip">
    ${groups.map(g => `<button class="alert-chip lv-${g.level}" data-alert-go="${g.level}">
      <span class="ac-dot"></span>
      <b>${toNeDigits(g.items.length)}</b>
      <span>${g.label}</span>
      <small>${fmtMoneyShort(g.items.reduce((a, d) => a + d.principal, 0))}</small>
    </button>`).join("")}
    <button class="alert-chip more" data-alert-go="all">${LANG2("सबै हेर्नुहोस्", "See all")} →</button>
  </div>`;
}
function wireAlertStrip(root) {
  $$("[data-alert-go]", root).forEach(b => b.onclick = () => {
    const lv = b.dataset.alertGo;
    if (lv === "overdue") { go("maturity"); MAT.filter = "pending"; }
    else if (lv === "all") { go("maturity"); }
    else { go("deposits"); S.fStatus = "active"; S.alertFilter = lv; }
    render();
  });
}

/* ---------------- per-row alert badge ---------------- */
function alertBadge(dep) {
  if (dep._status !== "active") {
    if (dep._status === "matured") return dep.resolution ? statusChip("closed") : `<span class="chip alert-overdue"><i></i>${LANG2("निर्णय बाँकी", "pending")}</span>`;
    return "";
  }
  if (!needsAttention(dep)) return statusChip("active");
  const a = alertLevel(dep);
  if (a.level === "normal") return statusChip("active");
  const lbl = {
    blink: LANG2(`${toNeDigits(a.days)} दिन`, `${a.days}d`),
    red: LANG2(`${toNeDigits(a.days)} दिन`, `${a.days}d`),
    blue: LANG2(`${toNeDigits(a.days)} दिन`, `${a.days}d`),
    overdue: LANG2("परिपक्व", "matured")
  }[a.level];
  return `<span class="chip alert-${a.level}"><i></i>${lbl}</span>`;
}

/* ---------------- maturity view ---------------- */
function renderMaturity(view) {
  const reg = maturityRegister();
  const pending = reg.filter(d => d._pending);
  let rows = reg;
  if (MAT.filter === "pending") rows = pending;
  if (MAT.filter === "renewed") rows = reg.filter(d => d.resolution === "renewed");
  if (MAT.filter === "settled") rows = reg.filter(d => d.resolution === "settled");
  if (MAT.q) {
    const q = MAT.q.toLowerCase();
    rows = rows.filter(d => (d.holder + " " + d.bank + " " + (d.fdNo || "")).toLowerCase().includes(q));
  }
  if (MAT.y) rows = rows.filter(d => d._mat && d._mat.y === +MAT.y);
  const renewed = reg.filter(d => d.resolution === "renewed");
  const settled = reg.filter(d => d.resolution === "settled");
  const sum = arr => arr.reduce((a, d) => a + d.principal, 0);
  const maturedInterest = arr => arr.reduce((a, d) => a + (d._math ? d._math.totalInterest : 0), 0);
  const years = [...new Set(reg.map(d => d._mat && d._mat.y).filter(Boolean))].sort((a, b) => b - a);
  const L = LANG2;

  view.innerHTML = `
  <div class="grid stats four">
    ${statCard({ label: L("निर्णय बाँकी", "Pending decision"), value: fmtNum(pending.length), sub: fmtMoneyShort(sum(pending)), icon: "⚑", tone: pending.length ? "tone-rose" : "" })}
    ${statCard({ label: L("नवीकरण भएको", "Renewed"), value: fmtNum(renewed.length), sub: fmtMoneyShort(sum(renewed)), icon: "↻", tone: "tone-green" })}
    ${statCard({ label: L("भुक्तानी भएको", "Settled"), value: fmtNum(settled.length), sub: fmtMoneyShort(sum(settled)), icon: "✓", tone: "tone-amber" })}
    ${statCard({ label: L("परिपक्व ब्याज", "Interest realised"), value: fmtMoneyShort(maturedInterest(reg)), sub: `${fmtNum(reg.length)} ${L("परिपक्व निक्षेप", "matured FDs")}`, icon: "∑" })}
  </div>

  ${pending.length ? `<div class="pending-banner">
    <div class="pb-ico">⚑</div>
    <div><b>${L(`${toNeDigits(pending.length)} निक्षेपको निर्णय बाँकी छ`, `${pending.length} FDs need a renewed / settled decision`)}</b>
      <p>${L("परिपक्व भइसकेका निक्षेपमा निर्णय नगर्दा ब्याज रोकिन सक्छ।", "Until you decide, interest may stop accruing on these deposits.")}</p></div>
    <button class="btn primary sm" id="resolveAll">${L("सबै हेर्नुहोस्", "Start")}</button>
  </div>` : ""}

  <div class="card">
    <div class="card-head"><h3>📋 ${L("परिपक्वता दर्ता (लेखापरीक्षण)", "Maturity register (audit)")}</h3>
      <div class="row-gap">
        <button class="btn ghost sm" id="matCsv">⤓ CSV</button>
        <button class="btn ghost sm" id="matXls">▩ ${t("excel")}</button>
        <button class="btn ghost sm" id="matPdf">⎙ ${t("pdf")}</button>
      </div>
    </div>
    <div class="mat-tools">
      <div class="search-wrap">
        <span class="search-ico">⌕</span>
        <input id="matQ" class="search" placeholder="${t("search")}" value="${esc(MAT.q)}">
      </div>
      <select id="matY" class="select sm"><option value="">${L("वर्ष", "Year")}: ${L("सबै", "All")}</option>
        ${years.map(y => `<option value="${y}" ${MAT.y == y ? "selected" : ""}>${toNeDigits(y)}</option>`).join("")}</select>
    </div>
    <div class="chips-row mat-chips">
      ${[["pending", L("बाँकी", "Pending")], ["renewed", L("नवीकरण", "Renewed")], ["settled", L("भुक्तानी", "Settled")], ["all", L("सबै", "All")]]
      .map(([k, l]) => `<button class="pill ${MAT.filter === k ? "on" : ""}" data-matf="${k}">${l}${k === "pending" ? ` (${toNeDigits(pending.length)})` : ""}</button>`).join("")}
    </div>
    ${rows.length ? `<div class="mat-list">${rows.map(matRow).join("")}</div>`
      : emptyState(L("यहाँ केही छैन", "Nothing here yet"), L("परिपक्व भएका निक्षेप यहाँ स्वतः देखिनेछन्।", "Deposits appear here automatically once they mature."), "")}
  </div>

  <div class="card">
    <div class="card-head"><h3>🕘 ${L("निर्णय इतिहास", "Decision timeline")}</h3>
      <span class="chip soft">${fmtNum(reg.filter(d => d.resolution).length)} ${L("अभिलेख", "records")}</span></div>
    <div class="timeline">
      ${reg.filter(d => d.resolution).sort((a, b) => (b.resolvedAt || "").localeCompare(a.resolvedAt || "")).slice(0, 20).map(d => `
        <div class="tl-row" data-open="${esc(d.id)}">
          <span class="tl-dot ${d.resolution === "renewed" ? "green" : "amber"}"></span>
          <div class="tl-main">
            <b>${esc(d.holder)} · ${esc(d.bank || "—")}</b>
            <small>${fmtMoney(d.principal, 0)} · ${L("परिपक्व", "matured")} ${fmtBsShort(d._mat)} · ${d.resolution === "renewed" ? L("नवीकरण", "renewed") : L("भुक्तानी", "settled")}${d._lag != null ? ` (${toNeDigits(d._lag)} ${L("दिनमा", "days")})` : ""}</small>
            ${d.resolutionNote ? `<span class="tl-note">${esc(d.resolutionNote)}</span>` : ""}
          </div>
          <div class="tl-amt">${d.resolution === "settled" && d.settledAmount != null ? fmtMoneyShort(d.settledAmount) : fmtMoneyShort(d.principal)}</div>
        </div>`).join("") || `<p class="muted pad">${L("अझै कुनै निर्णय गरिएको छैन।", "No decisions recorded yet.")}</p>`}
    </div>
  </div>

  <section class="card">
    <div class="card-head"><h3>✨ ${L("स्मार्ट अन्तर्दृष्टि", "Smart insights")}</h3></div>
    <div id="matInsights" class="ai-host pad-x"></div>
  </section>`;

  const g = id => $("#" + id, view);
  $$("[data-matf]", view).forEach(b => b.onclick = () => { MAT.filter = b.dataset.matf; render(); });
  if (g("matQ")) g("matQ").oninput = debounce(e => { MAT.q = e.target.value; render(); const q = $("#matQ"); if (q) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); } }, 250);
  if (g("matY")) g("matY").onchange = e => { MAT.y = e.target.value; render(); };
  if (g("resolveAll")) g("resolveAll").onclick = () => openResolve(pending[0]);
  g("matCsv").onclick = () => exportRegisterCsv(rows);
  g("matXls").onclick = () => exportRegisterExcel(rows);
  g("matPdf").onclick = () => exportRegisterPdf(rows);
  $$("[data-open]", view).forEach(r => r.onclick = () => openDepositView(r.dataset.open));
  $$("[data-resolve]", view).forEach(b => b.onclick = e => { e.stopPropagation(); openResolve(S.deps.find(d => d.id === b.dataset.resolve)); });
  renderInsights($("#matInsights", view), { limit: 4 });
}

function matRow(d) {
  const L = LANG2;
  const st = d._pending
    ? `<span class="chip alert-overdue"><i></i>${L("निर्णय बाँकी", "Pending")}</span>`
    : d.resolution === "renewed"
      ? `<span class="chip active"><i></i>${L("नवीकरण", "Renewed")}</span>`
      : `<span class="chip matured"><i></i>${L("भुक्तानी", "Settled")}</span>`;
  const late = d._pending ? Math.abs(daysToMaturity(d)) : null;
  return `<div class="mat-row ${d._pending ? "is-pending" : ""}" data-open="${esc(d.id)}">
    <div class="mat-date">
      <b>${toNeDigits(d._mat.d)}</b>
      <span>${bsMonthName(d._mat.m, true)}</span>
      <i>${toNeDigits(d._mat.y)}</i>
    </div>
    <div class="mat-main">
      <div class="mat-title">${esc(d.holder)} ${st}</div>
      <div class="mat-sub">${esc(d.bank || "—")}${d.fdNo ? " · #" + esc(d.fdNo) : ""}</div>
      <div class="mat-meta">${fmtMoney(d.principal, 0)} · ${fmtNum(d.rate, 2)}% · ${L("ब्याज", "interest")} ${fmtMoney(d._math ? d._math.totalInterest : 0, 0)}</div>
      ${d.resolution ? `<div class="mat-resolved">${L("निर्णय", "Decision")}: ${fmtBsShort(parseBsKey(d.resolvedBs) || parseBsKey(d.maturityDate))}${d.settledAmount != null ? ` · ${L("प्राप्त रकम", "received")} ${fmtMoney(d.settledAmount, 0)}` : ""}${d.resolutionNote ? ` · ${esc(d.resolutionNote)}` : ""}</div>` : ""}
    </div>
    <div class="mat-right">
      <div class="mat-amt">${fmtMoney(d._math ? d._math.maturityAmount : d.principal, 0)}</div>
      ${d._pending ? `<div class="mat-late">${toNeDigits(late)} ${L("दिन अघि", "days ago")}</div>
        <button class="btn primary sm" data-resolve="${esc(d.id)}">${L("निर्णय", "Resolve")}</button>` : `<div class="mat-late muted">${d.renewalToId ? L("नयाँ निक्षेपमा", "into new FD") : L("बन्द भयो", "closed")}</div>`}
    </div>
  </div>`;
}

/* ---------------- resolve dialog ---------------- */
function openResolve(dep) {
  if (!dep) { toast(LANG2("कुनै निर्णय बाँकी छैन", "Nothing pending")); return; }
  const d = enriched().find(x => x.id === dep.id);
  if (!d) return;
  const m = d._math;
  const tb = todayBs();
  const L = LANG2;
  let mode = "renew";
  const html = `
  <div class="resolve">
    <div class="resolve-head">
      <div class="rh-av">${esc(d.holder.charAt(0).toUpperCase())}</div>
      <div><b>${esc(d.holder)}</b><p>${esc(d.bank || "—")}${d.fdNo ? " · #" + esc(d.fdNo) : ""}</p></div>
      <div class="rh-amt"><span>${L("परिपक्व रकम", "maturity value")}</span><b>${fmtMoney(m.maturityAmount, 2)}</b></div>
    </div>
    <div class="pv-grid resolve-facts">
      <div><span>${t("principal")}</span><b>${fmtMoney(d.principal, 0)}</b></div>
      <div><span>${L("कुल ब्याज", "total interest")}</span><b class="green">${fmtMoney(m.totalInterest, 2)}</b></div>
      <div><span>TDS (${fmtNum(d._tdsRate != null ? d._tdsRate : effectiveTdsRate(d), 1)}%)</span><b class="rose">${fmtMoney(m.tds, 2)}</b></div>
      <div><span>${L("खुद प्राप्त", "net receivable")}</span><b>${fmtMoney(m.netMaturity, 2)}</b></div>
      <div><span>${L("परिपक्व मिति", "matured on")}</span><b>${formatBs(d._mat.y, d._mat.m, d._mat.d, "ne")}</b></div>
      <div><span>${L("ढिलाइ", "delay")}</span><b class="rose">${toNeDigits(Math.max(0, daysToMaturity(d) * -1))} ${L("दिन", "days")}</b></div>
    </div>

    <div class="choice-row">
      <button class="choice on" data-choice="renew"><span>↻</span><b>${L("नवीकरण", "Renewed")}</b><small>${L("नयाँ निक्षेप बनाउने", "roll into a new FD")}</small></button>
      <button class="choice" data-choice="settle"><span>✓</span><b>${L("भुक्तानी", "Settled")}</b><small>${L("रकम फिर्ता लिने", "money withdrawn")}</small></button>
    </div>

    <div class="resolve-pane" data-pane="renew">
      <div class="field-row">
        <div class="field"><label>${L("नयाँ साँवा", "New principal")}</label>
          <input id="rvP" class="input amt" inputmode="decimal" value="${Math.round(m.netMaturity)}">
          <div class="quick-amounts small">
            <button type="button" class="q-amt" data-rv="int">${L("ब्याज मात्र", "interest only")}</button>
            <button type="button" class="q-amt" data-rv="full">${L("सबै", "full")}</button>
          </div>
        </div>
        <div class="field"><label>${t("rate")}</label><input id="rvR" class="input" inputmode="decimal" value="${d.rate}"></div>
      </div>
      <div class="field-row">
        <div class="field"><label>${t("duration")}</label>
          <div class="input-group"><input id="rvDur" class="input" inputmode="numeric" value="${d.durationValue || 12}">
            <select id="rvUnit" class="input sm-select">
              <option value="months" ${d.durationUnit !== "years" ? "selected" : ""}>${L("महिना", "months")}</option>
              <option value="years" ${d.durationUnit === "years" ? "selected" : ""}>${L("वर्ष", "years")}</option>
            </select></div>
        </div>
        ${bsFieldHtml("rvStart", bsKey(tb.y, tb.m, tb.d), L("नयाँ सुरु मिति", "new start (BS)"))}
      </div>
      <div class="field"><label>${L("नयाँ सम्झना", "Note")}</label><input id="rvNote" class="input" placeholder="${L("जस्तै: ११% दरमा नवीकरण", "e.g. renewed at 11%")}"></div>
      <div class="calc-preview" id="rvPv"></div>
    </div>

    <div class="resolve-pane" data-pane="settle" hidden>
      <div class="field-row">
        <div class="field"><label>${L("प्राप्त रकम", "Amount received")}</label>
          <input id="rsAmt" class="input amt" inputmode="decimal" value="${Math.round(m.netMaturity)}"></div>
        <div class="field"><label>${L("भुक्तानी माध्यम", "Settlement mode")}</label>
          <select id="rsMode" class="input">
            <option value="cash">${L("नगद", "Cash")}</option>
            <option value="bank">${L("बैंक खातामा", "Bank transfer")}</option>
            <option value="cheque">${L("चेक", "Cheque")}</option>
            <option value="reinvest">${L("अन्यत्र लगानी", "Reinvested elsewhere")}</option>
          </select></div>
      </div>
      ${bsFieldHtml("rsDate", bsKey(tb.y, tb.m, tb.d), L("भुक्तानी मिति", "Settlement date (BS)"))}
      <div class="field"><label>${L("टिप्पणी", "Note")}</label><input id="rsNote" class="input" placeholder="${L("जस्तै: चेक नं. ००२३४", "e.g. cheque no. 00234")}"></div>
      <p class="hint">${L("भुक्तानी रेकर्ड लेखापरीक्षण दर्तामा सुरक्षित रहनेछ।", "The settlement record is kept in the audit register.")}</p>
    </div>

    <div class="sticky-actions">
      <button class="btn ghost" id="rvSnooze">⏰ ${L("१५ दिन पछि सम्झाउ", "Remind in 15 days")}</button>
      <button class="btn primary" id="rvSave">✓ ${L("सुरक्षित", "Save")}</button>
    </div>
  </div>`;

  const w = Modal.open(html, { title: "⚑ " + L("परिपक्वता निर्णय", "Maturity decision"), size: "md", sub: L("नवीकरण वा भुक्तानी छान्नुहोस् — दुवै अभिलेख हुन्छ", "Choose renewed or settled — both are recorded") });
  const g = id => $("#" + id, w);
  const startF = wireBsField(w, "rvStart");
  const rsF = wireBsField(w, "rsDate");

  $$("[data-choice]", w).forEach(b => b.onclick = () => {
    mode = b.dataset.choice;
    $$("[data-choice]", w).forEach(x => x.classList.toggle("on", x === b));
    $$("[data-pane]", w).forEach(p => p.hidden = p.dataset.pane !== mode);
    if (mode === "renew") preview();
  });
  $$("[data-rv]", w).forEach(b => b.onclick = () => {
    g("rvP").value = b.dataset.rv === "int" ? Math.round(m.netMaturity - d.principal) : Math.round(m.netMaturity);
    preview();
  });
  function preview() {
    const P = parseAmount(g("rvP").value), r = parseFloat(g("rvR").value) || 0;
    const s = startF.get(); const v = +g("rvDur").value || 12;
    if (!s || !P) { $("#rvPv", w).innerHTML = ""; return; }
    const mat = maturityFromDuration(s, v, g("rvUnit").value);
    const tmp = depositMath({ principal: P, rate: r, startDate: bsKey(s.y, s.m, s.d), maturityDate: bsKey(mat.y, mat.m, mat.d), payout: d.payout, compounding: d.compounding }, mat);
    $("#rvPv", w).innerHTML = `<div class="pv-grid">
      <div><span>${L("नयाँ परिपक्वता", "New maturity")}</span><b>${formatBs(mat.y, mat.m, mat.d, "ne")}</b><small>${formatBs(mat.y, mat.m, mat.d, "short")}</small></div>
      <div><span>${L("नयाँ ब्याज", "New interest")}</span><b class="green">${fmtMoney(tmp.totalInterest, 0)}</b></div>
      <div><span>${L("नयाँ परिपक्व रकम", "New maturity value")}</span><b>${fmtMoney(tmp.maturityAmount, 0)}</b></div>
    </div>`;
  }
  ["rvP", "rvR", "rvDur", "rvUnit"].forEach(id => g(id).addEventListener("input", debounce(preview, 200)));
  g("rvUnit").addEventListener("change", preview);
  preview();

  g("rvSnooze").onclick = async () => {
    const until = addDaysBs(tb, 15);
    const cur = S.deps.find(x => x.id === d.id) || d;
    const updated = { ...cur, reminderSnoozedBs: bsKey(until.y, until.m, until.d) };
    await Store.put(updated);
    const i = S.deps.findIndex(x => x.id === d.id); if (i >= 0) S.deps[i] = updated;
    logAudit("snooze", `${updated.holder} until ${updated.reminderSnoozedBs}`);
    Modal.close(); render();
    toast(L("सम्झना सारियो", "Reminder snoozed") + " → " + formatBs(until.y, until.m, until.d, "ne"), { type: "info" });
  };

  g("rvSave").onclick = async () => {
    const now = todayBs();
    if (mode === "renew") {
      const P = parseAmount(g("rvP").value);
      const s = startF.get();
      if (!s || P <= 0) { toast(t("amountRequired"), { type: "error" }); return; }
      const v = +g("rvDur").value || 12, u = g("rvUnit").value;
      const mat = maturityFromDuration(s, v, u);
      if (!mat) { toast(L("परिपक्वता मिति मान्य दायराबाहिर छ", "Maturity date is outside the supported BS range"), { type: "error" }); return; }
      const cur = S.deps.find(x => x.id === d.id);
      if (!cur) { toast(L("मूल निक्षेप भेटिएन", "Original deposit not found"), { type: "error" }); return; }
      const rateIn = parseFloat(toEnDigits(g("rvR").value));
      const nd = safeNormalizeDep({
        holder: d.holder, bank: d.bank, branch: d.branch, fdNo: "",
        principal: P, rate: isFinite(rateIn) ? rateIn : d.rate,
        startDate: bsKey(s.y, s.m, s.d), maturityDate: bsKey(mat.y, mat.m, mat.d),
        durationValue: v, durationUnit: u, payout: d.payout, compounding: d.compounding,
        tdsRate: effectiveTdsRate(d), holderType: d.holderType, notes: g("rvNote").value.trim() || `Renewed from ${bsKey(d._mat.y, d._mat.m, d._mat.d)}`,
        renewalOfId: d.id, status: "active"
      }, "Invalid renewal");
      if (!nd) return;
      const old = { ...cur, status: "closed", resolution: "renewed", resolvedAt: new Date().toISOString(), resolvedBs: bsKey(now.y, now.m, now.d), renewalToId: nd.id, resolutionNote: g("rvNote").value.trim() };
      await Store.commit([
        { type: "deposits.put", value: nd },
        { type: "deposits.put", value: old }
      ]);
      const i = S.deps.findIndex(x => x.id === d.id); if (i >= 0) S.deps[i] = old;
      S.deps.unshift(nd);
      logAudit("renew", `${d.holder} → ${fmtMoney(P, 0)} @ ${nd.rate}%`);
      Modal.close(); render();
      toast(L("नवीकरण अभिलेख भयो", "Renewal recorded") + " · " + fmtMoney(P, 0), { type: "success" });
    } else {
      const amt = parseAmount(g("rsAmt").value);
      const dt = rsF.get() || now;
      const old = {
        ...S.deps.find(x => x.id === d.id), status: "closed", resolution: "settled",
        resolvedAt: new Date().toISOString(), resolvedBs: bsKey(dt.y, dt.m, dt.d),
        settledAmount: amt, settlementMode: g("rsMode").value,
        resolutionNote: g("rsNote").value.trim()
      };
      await Store.put(old);
      const i = S.deps.findIndex(x => x.id === d.id); if (i >= 0) S.deps[i] = old;
      logAudit("settle", `${d.holder} · ${fmtMoney(amt, 0)} (${old.settlementMode})`);
      Modal.close(); render();
      toast(L("भुक्तानी अभिलेख भयो", "Settlement recorded") + " · " + fmtMoney(amt, 0), { type: "success" });
    }
    const pend = maturityRegister().filter(x => x._pending);
    if (pend.length) {
      setTimeout(() => toast(L(`${toNeDigits(pend.length)} निर्णय बाँकी छ`, `${pend.length} still pending`), {
        action: L("अर्को", "Next"), onAction: () => openResolve(S.deps.find(x => x.id === pend[0].id))
      }), 700);
    }
  };
}

/* ---------------- exports ---------------- */
function registerRows(rows) {
  const header = ["Holder", "Bank", "Branch", "FD No", "Principal", "Rate %", "Start (BS)", "Maturity (BS)", "Days", "Interest", "TDS", "Maturity value", "Status", "Decision", "Decision (BS)", "Received", "Mode", "Delay (days)", "Note"];
  const body = rows.map(d => [
    d.holder, d.bank, d.branch, d.fdNo, d.principal, d.rate, d.startDate, d.maturityDate,
    d._math ? d._math.totalDays : "", +(d._math ? d._math.totalInterest : 0).toFixed(2),
    +(d._math ? d._math.tds : 0).toFixed(2), +(d._math ? d._math.maturityAmount : 0).toFixed(2),
    d._pending ? "pending" : d.resolution,
    d.resolvedBs || "", d.settledAmount != null ? d.settledAmount : "", d.settlementMode || "",
    d._lag != null ? d._lag : "", d.resolutionNote || ""
  ]);
  return { header, body };
}
function exportRegisterCsv(rows) {
  const { header, body } = registerRows(rows);
  downloadCsvText(toCSV([header, ...body]), `fd-maturity-register-${stamp()}.csv`);
  logAudit("export_csv", "maturity register");
  toast(t("csv") + " ⤓", { type: "success" });
}
function exportRegisterExcel(rows) {
  const { header, body } = registerRows(rows);
  const pend = rows.filter(d => d._pending), ren = rows.filter(d => d.resolution === "renewed"), set = rows.filter(d => d.resolution === "settled");
  const summary = [
    ["Records", rows.length], ["Pending decision", pend.length], ["Renewed", ren.length], ["Settled", set.length],
    ["Principal (pending)", pend.reduce((a, d) => a + d.principal, 0)],
    ["Received (settled)", +set.reduce((a, d) => a + (d.settledAmount || 0), 0).toFixed(2)],
    ["Generated (BS)", bsKey(todayBs().y, todayBs().m, todayBs().d)], ["Developer", "Santosh Phuyal"]
  ];
  downloadBlob(buildXlsx([
    { name: "Summary", header: ["Item", "Value"], rows: summary, widths: [24, 22] },
    { name: "Maturity register", header, rows: body, widths: [20, 24, 12, 12, 14, 8, 12, 12, 8, 13, 11, 14, 10, 11, 12, 12, 10, 10, 24] }
  ]), `fd-maturity-register-${stamp()}.xlsx`);
  logAudit("export_xlsx", "maturity register");
  toast(t("excel") + " ⤓", { type: "success" });
}
function exportRegisterPdf(rows) {
  const L = LANG2;
  const body = `
    <h1>Maturity Register — ${rows.filter(d => d._pending).length} pending</h1>
    <p class="sub">Audit record of matured fixed deposits and their renewed / settled decisions · ${formatBs(todayBs().y, todayBs().m, todayBs().d, "long")}</p>
    <table class="pt">
      <thead><tr><th style="width:3%">#</th><th style="width:16%">Holder</th><th style="width:16%">Bank</th>
      <th class="r" style="width:11%">Principal</th><th class="r" style="width:7%">Rate</th>
      <th style="width:11%">Matured (BS)</th><th class="r" style="width:11%">Maturity value</th>
      <th style="width:11%">Decision</th><th style="width:11%">Decision (BS)</th><th class="r" style="width:11%">Received</th></tr></thead>
      <tbody>${rows.map((d, i) => `<tr>
        <td>${i + 1}</td><td>${esc(d.holder)}<br><small>${esc(d.fdNo || "")}</small></td>
        <td>${esc(d.bank || "—")}</td>
        <td class="r">${fmtNum(d.principal, 2)}</td><td class="r">${fmtNum(d.rate, 2)}%</td>
        <td>${toNeDigits(d._mat.d)} ${bsMonthName(d._mat.m, true)} ${toNeDigits(d._mat.y)}</td>
        <td class="r">${fmtNum(d._math ? d._math.maturityAmount : 0, 2)}</td>
        <td>${d._pending ? "<b>PENDING</b>" : d.resolution}</td>
        <td>${d.resolvedBs || "—"}</td>
        <td class="r">${d.settledAmount != null ? fmtNum(d.settledAmount, 2) : "—"}</td></tr>`).join("")}</tbody>
    </table>
    <p class="foot-note">Pending principal: ${fmtNum(rows.filter(d => d._pending).reduce((a, d) => a + d.principal, 0), 2)} · Settled received: ${fmtNum(rows.filter(d => d.settledAmount != null).reduce((a, d) => a + d.settledAmount, 0), 2)}</p>
    <div class="sign-row"><div>Prepared by</div><div>Audited by</div></div>`;
  printHtml("Maturity Register", body, { wide: true });
  logAudit("print_register", `${rows.length}`);
}

/* ===========================================================
   Treasury & audit toolkit (v1.4)
   • payout reconciliation · TDS certificates · settlement variance
   • trash / undo · premature withdrawal · loan against FD
   • ladder planner · negotiation pack · rate tracker
   • .ics calendar · bulk renew · encrypted backup · audit diffs
   =========================================================== */

/* ---------------- org profile + shared helpers ---------------- */
function org() { return S.brand || {}; }
function orgName() { return (S.brand && (S.brand.name || "").trim()) || "FD Manager"; }
function orgPrefix() { return (S.brand && S.brand.fdPrefix) ? S.brand.fdPrefix + "-" : ""; }
function L3(ne, en) { return LANG === "ne" ? ne : en; }
function bsShort(o) {
  if (!o) return "—";
  // Nepali mode used to print an English month code ("1 Bha 2083") in every
  // subtitle that goes through here
  return LANG === "ne"
    ? `${toNeDigits(o.d)} ${bsMonthName(o.m, true)} ${toNeDigits(o.y)}`
    : `${o.d} ${BS_MONTHS_SHORT_EN[o.m - 1]} ${o.y}`;
}
function todayKey() { const t = todayBs(); return bsKey(t.y, t.m, t.d); }

function Receipts() { return S.receipts || []; }
function Loans() { return S.loans || []; }
function Quotes() { return S.rateQuotes || []; }
function TdsCerts() { return S.tdsCerts || []; }
function Trash() { return S.trash || []; }

async function saveReceipts() { await Store.kvSet("receipts", S.receipts || []); }
async function saveTrash() { await Store.kvSet("trash", S.trash || []); }
async function saveLoans() { await Store.kvSet("loans", S.loans || []); }
async function saveQuotes() { await Store.kvSet("rateQuotes", S.rateQuotes || []); }
async function saveCerts() { await Store.kvSet("tdsCerts", S.tdsCerts || []); }
async function saveBrand() { S.brand = sanitizeBrand(S.brand); await Store.kvSet("brand", S.brand); }
/** merge two id-keyed lists: incoming wins on matching ids, nothing local is lost */
function mergeById(current, incoming) {
  const map = new Map((current || []).map(x => [x.id, x]));
  (incoming || []).forEach(x => { if (x && typeof x === "object") map.set(x.id || uid(), x); });
  return [...map.values()];
}

/* ---------------- expected interest payouts ---------------- */
/**
 * Every contractual interest installment for a periodic-payout FD, up to maturity.
 * Cumulative FDs (payout at maturity) have exactly one "installment" at maturity.
 */
function expectedInstallments(dep) {
  const s = parseBsKey(dep.startDate), m = parseBsKey(dep.maturityDate);
  if (!s || !m) return [];
  const tdsPct = effectiveTdsRate(dep);
  const out = [];
  const freq = PAYOUT_MONTHS[dep.payout];
  if (!freq) {
    // Cumulative / at-maturity FDs have one expected credit. Use depositMath so
    // quarterly (or other) compounding agrees with the detail sheet and exports.
    const math = depositMath(dep, m);
    const gross = math ? math.totalInterest : dep.principal * dep.rate / 100 * (diffDaysBs(s, m) / 365);
    const tds = math ? math.tds : gross * tdsPct / 100;
    out.push({ due: m, key: bsKey(m.y, m.m, m.d), gross, tds, net: gross - tds, idx: 0 });
    return out;
  }
  if (dep.payout === "quarterly" || dep.payout === "halfYearly") {
    // Nepali banks pay calendar-quarter interest: pushed out to the end of the
    // quarter that the period falls in (Ashwin 30, Poush 30, Chaitra 30, Ashadh 31/32).
    let anchor = { ...s };
    const startDay = s.d;                      // keep the 30th/31st across the whole walk
    for (let k = 1; k <= 200; k++) {
      const periodEnd = addMonthsBs(anchor, freq, startDay);
      if (!periodEnd) break;
      let due = periodEnd;
      if (dep.payout === "quarterly") {
        const q = fyQuarter(periodEnd);
        if (diffDaysBs(periodEnd, q.to) > 0) due = q.to;   // roll forward to the quarter end
      }
      if (diffDaysBs(m, due) > 0) due = m;      // never past maturity
      const days = Math.max(0, diffDaysBs(anchor, due));
      const gross = dep.principal * dep.rate / 100 * (days / 365);
      const tds = gross * tdsPct / 100;
      out.push({
        due, key: bsKey(due.y, due.m, due.d), gross, tds, net: gross - tds, idx: k,
        from: { ...anchor }, days, calendar: dep.payout === "quarterly",
        quarter: dep.payout === "quarterly" ? fyQuarter(due) : null
      });
      if (diffDaysBs(due, m) === 0) break;
      anchor = due;
    }
    return out;
  }
  // Monthly / yearly (and other fixed-month cadences): use actual/365 across each
  // segment so monthly and yearly installments reconcile with depositMath and
  // accrueBetween. Any remaining tail before maturity is added as a stub.
  let anchor = { ...s };
  for (let k = 1; k <= 400; k++) {
    const d = addMonthsBs(s, freq * k, s.d);
    if (!d) break;
    const gap = diffDaysBs(d, m);          // + = next installment still before maturity
    if (gap === 0) {                       // lands exactly on maturity → a normal installment
      const days = Math.max(0, diffDaysBs(anchor, d));
      const gross = dep.principal * dep.rate / 100 * (days / 365);
      const tds = gross * tdsPct / 100;
      out.push({ due: d, key: bsKey(d.y, d.m, d.d), gross, tds, net: gross - tds, idx: k, from: { ...anchor }, days });
      break;
    }
    if (gap < 0 || gap < 12) {             // on/after maturity, or only a few days short of it
      const days = Math.max(0, diffDaysBs(anchor, m));
      if (days > 0) out.push(stub(dep, anchor, m, tdsPct, k));
      break;
    }
    const days = Math.max(0, diffDaysBs(anchor, d));
    const gross = dep.principal * dep.rate / 100 * (days / 365);
    const tds = gross * tdsPct / 100;
    out.push({ due: d, key: bsKey(d.y, d.m, d.d), gross, tds, net: gross - tds, idx: k, from: { ...anchor }, days });
    anchor = d;
  }
  return out;
}
/** the last period before maturity: real days from the previous installment to maturity */
function stub(dep, from, m, tdsPct, k) {
  const days = Math.max(0, diffDaysBs(from, m));
  const gross = dep.principal * dep.rate / 100 * (days / 365);
  const tds = gross * tdsPct / 100;
  return { due: m, key: bsKey(m.y, m.m, m.d), gross, tds, net: gross - tds, idx: k, stub: true, days, from: { ...from } };
}

/**
 * Accrual of one FD between two BS dates, net of TDS. Used to show the interest
 * that builds up month by month (Nepali banks post it monthly, pay it out at
 * the quarter end).
 */
function accrueBetween(dep, from, to) {
  const s = parseBsKey(dep.startDate), m = parseBsKey(dep.maturityDate);
  const a = bsToAd(from.y, from.m, from.d), b = bsToAd(to.y, to.m, to.d);
  const sA = s ? bsToAd(s.y, s.m, s.d) : null, mA = m ? bsToAd(m.y, m.m, m.d) : null;
  if (!a || !b || !sA || !mA) return { days: 0, gross: 0, tds: 0, net: 0 };
  const from0 = Math.max(a.getTime(), sA.getTime());
  const to0 = Math.min(b.getTime(), mA.getTime());
  if (to0 < from0) return { days: 0, gross: 0, tds: 0, net: 0 };
  // same day-count convention as the installment engine (due − start), so the
  // month-wise totals add up exactly to the quarter-wise ones
  const days = Math.round((to0 - from0) / 86400000);
  const cumulative = dep.payout === "onMaturity" || dep.payout === "atEnd" || dep.payout === "cumulative";
  const compounding = dep.compounding || "simple";
  let gross;
  if (cumulative && compounding !== "simple") {
    const n = compounding === "monthly" ? 12 : compounding === "quarterly" ? 4 : compounding === "halfYearly" ? 2 : 1;
    const r = dep.rate / 100;
    const startDays = Math.max(0, Math.round((from0 - sA.getTime()) / 86400000));
    const endDays = Math.max(startDays, Math.round((to0 - sA.getTime()) / 86400000));
    gross = dep.principal * (Math.pow(1 + r / n, n * endDays / 365) - Math.pow(1 + r / n, n * startDays / 365));
  } else {
    gross = dep.principal * (dep.rate / 100) * (days / 365);
  }
  const tds = gross * effectiveTdsRate(dep) / 100;
  return { days, gross, tds, net: gross - tds };
}

/**
 * Match receipts to installments: a credit is matched to the installment whose
 * date is closest (within RECON_TOL days). Unmatched credits are returned as "loose".
 */
function reconcileDep(dep, receipts, ref) {
  const today = ref || todayBs();
  const inst = expectedInstallments(dep);
  const mine = receipts.filter(r => r.fdId === dep.id && parseBsKey(r.bsDate))
    .map(r => ({ ...r, _bs: parseBsKey(r.bsDate), _used: false }));
  // pass 1: closest installment inside the tolerance window
  const pairs = [];
  mine.forEach(r => {
    inst.forEach((i, idx) => {
      const gap = diffDaysBs(i.due, r._bs);
      if (Math.abs(gap) <= RECON_TOL) pairs.push({ idx, r, gap: Math.abs(gap) });
    });
  });
  pairs.sort((a, b) => a.gap - b.gap);
  const takenI = new Set(), takenR = new Set();
  const assigned = {};
  pairs.forEach(p => {
    if (takenI.has(p.idx) || takenR.has(p.r.id)) return;
    takenI.add(p.idx); takenR.add(p.r.id);
    assigned[p.idx] = p.r;
  });
  const rows = inst.map((i, idx) => {
    const rec = assigned[idx] || null;
    const duePast = diffDaysBs(i.due, today) >= 0;
    let status = "future";
    if (rec) status = rec.amount + 0.5 < i.net * 0.995 ? "short" : "paid";
    else if (duePast) status = "missing";
    return { ...i, duePast, receipt: rec, status, gap: rec ? Math.abs(diffDaysBs(i.due, rec._bs)) : null };
  });
  // pass 2: past/today credits that did not fit any installment (advance or lump-sum)
  const loose = mine.filter(r => !takenR.has(r.id) && diffDaysJs(r._bs, today) >= 0)
    .map(r => ({ ...r, _loose: true }));
  return { rows, loose };
}
/** BS date diff helper that tolerates out-of-range dates */
function diffDaysJs(a, b) { try { return diffDaysBs(a, b); } catch (e) { return 0; } }

/** whole-portfolio reconciliation */
function reconciliation(ref) {
  const receipts = Receipts();
  const deps = enriched().filter(d => d._status !== "closed" || d.resolution);
  const items = [];
  let expected = 0, received = 0, missingAmt = 0, shortAmt = 0, missingN = 0, shortN = 0, paidN = 0, futureN = 0;
  deps.forEach(d => {
    const r = reconcileDep(d, receipts, ref);
    r.rows.forEach(row => {
      expected += row.net;
      if (row.status === "paid") { received += row.receipt.amount; paidN++; }
      if (row.status === "short") { received += row.receipt.amount; shortN++; shortAmt += Math.max(0, row.net - row.receipt.amount); }
      if (row.status === "missing") { missingN++; missingAmt += row.net; }
      if (row.status === "future") futureN++;
      if (row.status !== "future") items.push({ dep: d, ...row });
    });
    r.loose.forEach(rc => {
      received += (+rc.amount || 0);
      items.push({ dep: d, due: parseBsKey(rc.bsDate), key: rc.bsDate, net: rc.amount, status: "unlinked", receipt: rc, duePast: true });
    });
  });
  items.sort((a, b) => (a.status === "missing" ? -1 : 0) - (b.status === "missing" ? -1 : 0) || (a.key > b.key ? -1 : 1));
  return { items, expected, received, missingAmt, shortAmt, missingN, shortN, paidN, futureN, fds: deps.length };
}

async function editReceipt(id) {
  const rec = Receipts().find(r => r.id === id);
  if (!rec) return;
  openReceiptForm(rec.fdId, rec, id);
}
async function deleteReceipt(id) {
  const ok = await confirmDialog({ title: t("delete"), danger: true, confirmText: t("delete"), message: L3("यो प्राप्ति अभिलेख मेटाउने?", "Delete this receipt record?") });
  if (!ok) return;
  S.receipts = Receipts().filter(r => r.id !== id);
  await saveReceipts(); await logAudit("receipt_delete", id);
  toast(t("deleted"), { type: "success" }); render();
}

/* ---------------- TDS certificates ---------------- */
function openCertForm(existing) {
  const b = existing || {};
  const banks = [...new Set(enriched().map(d => d.bank).filter(Boolean))].sort();
  const fy = fyStartYear(todayBs());
  const w = Modal.open(`
    <div class="resolve">
      <div class="field"><label>${L3("बैंक", "Institution")}</label>
        <select id="ctBank" class="input">${banks.map(x => `<option ${b.bank === x ? "selected" : ""}>${esc(x)}</option>`).join("")}</select></div>
      <div class="field-row">
        <div class="field"><label>${L3("आर्थिक वर्ष", "Fiscal year")}</label>
          <select id="ctFy" class="input">${[fy, fy - 1, fy - 2, fy - 3].map(y => `<option value="${y}" ${b.fy == y ? "selected" : ""}>${fyLabel(y)}</option>`).join("")}</select></div>
        <div class="field"><label>${L3("प्रमाणपत्रमा टीडीएस", "TDS on certificate")}</label>
          <input id="ctAmt" class="input amt" inputmode="decimal" value="${b.amount != null ? b.amount : ""}"></div>
      </div>
      <div class="field-row">
        <div class="field"><label>${L3("प्रमाणपत्र नं.", "Certificate no.")}</label>
          <input id="ctNo" class="input" value="${esc(b.certNo || "")}" placeholder="TDS/2083/0142"></div>
        <div class="field"><label>${L3("प्राप्त मिति (वि.सं.)", "Received (BS)")}</label>
          ${bsFieldHtml("ctDate", b.bsDate || todayKey(), "")}</div>
      </div>
      <p class="hint">${L3("एपले गणना गरेको टीडीएससँग तुलना गरी फरक देखाइनेछ।", "It will be compared with the TDS the app computes for that bank and year.")}</p>
    </div>`, {
    title: "📄 " + L3("टीडीएस प्रमाणपत्र", "TDS certificate"),
    size: "sm", sheet: true,
    footer: `<button class="btn ghost" data-cancel>${t("cancel")}</button><button class="btn primary" id="ctSave">✓ ${t("save")}</button>`,
    onMount(w2) {
      const ctF = wireBsField(w2, "ctDate");
      $("[data-cancel]", w2).onclick = () => Modal.close();
      $("#ctSave", w2).onclick = async () => {
        const amount = parseAmount($("#ctAmt", w2).value);
        const rec = {
          id: existing ? b.id : uid(), bank: $("#ctBank", w2).value, fy: +$("#ctFy", w2).value,
          amount, certNo: $("#ctNo", w2).value.trim(), bsDate: bsFieldKey(ctF),
          createdAt: new Date().toISOString()
        };
        S.tdsCerts = existing ? TdsCerts().map(x => x.id === rec.id ? rec : x) : [...TdsCerts(), rec];
        await saveCerts(); await logAudit("tds_cert", `${rec.bank} ${fyLabel(rec.fy)} ${fmtMoney(amount, 0)}`);
        Modal.close(); toast("✓", { type: "success" }); render();
      };
    }
  });
  return w;
}
/** TDS the app computes for a bank in a fiscal year */
/** TDS accrued so far across the live book (after-tax view support) */
function accruedTdsTotal() {
  let gross = 0, tds = 0;
  enriched().forEach(d => {
    if (d._status === "closed" || !d._math) return;
    gross += d._math.accrued;
    tds += d._math.accruedTds || 0;
  });
  return { gross, tds, net: gross - tds };
}
function computedTds(bank, fy) {
  let sum = 0, n = 0;
  enriched().forEach(d => {
    if (bank && d.bank !== bank) return;
    expectedInstallments(d).forEach(i => {
      const y = fyStartYear(i.due);
      if (y !== fy) return;
      sum += i.tds; n++;
    });
  });
  return { tds: sum, n };
}

/* ---------------- reconciliation view ---------------- */
const RC = { filter: "all", bank: "" };
const RECON_TOL = 30;   // days of tolerance between the due date and the credit

function renderReconcile(view) {
  const R = reconciliation();
  const banks = [...new Set(R.items.map(i => i.dep.bank).filter(Boolean))].sort();
  let items = R.items;
  if (RC.filter !== "all") items = items.filter(i => RC.filter === "unlinked" ? i.status === "unlinked" : i.status === RC.filter);
  if (RC.bank) items = items.filter(i => i.dep.bank === RC.bank);

  view.innerHTML = `
  <div class="grid stats">
    ${statCard({ label: L3("अपेक्षित ब्याज", "Expected interest"), value: fmtMoneyShort(R.expected), sub: `${fmtNum(R.paidN + R.shortN + R.missingN + R.futureN)} ${L3("किस्ता", "installments")}`, icon: "₨" })}
    ${statCard({ label: L3("प्राप्त भएको", "Received"), value: fmtMoneyShort(R.received), sub: `${fmtNum(R.paidN + R.shortN)} ${L3("किस्ता मिल्यो", "installments matched")}`, icon: "✓", tone: "tone-green" })}
    ${statCard({ label: L3("नआएको", "Missing"), value: fmtMoneyShort(R.missingAmt), sub: `${fmtNum(R.missingN)} ${L3("किस्ता", "installments")}`, icon: "!", tone: "tone-rose" })}
    ${statCard({ label: L3("कम आएको", "Short"), value: fmtMoneyShort(R.shortAmt), sub: `${fmtNum(R.shortN)} ${L3("किस्ता", "installments")}`, icon: "△", tone: "tone-amber" })}
  </div>

  <div class="card">
    <div class="card-head">
      <h3>₨ ${L3("ब्याज भुक्तानी मिलान", "Interest payout reconciliation")}</h3>
      <div class="row-gap">
        <button class="btn ghost sm" data-r="csv">⤓ ${t("csv")}</button>
        <button class="btn primary sm" data-r="add">+ ${L3("प्राप्ति", "Receipt")}</button>
      </div>
    </div>
    <div class="chips-row pad-x">
      ${[["all", t("all")], ["missing", L3("नआएको", "Missing")], ["short", L3("कम", "Short")], ["paid", L3("मिलेको", "Matched")], ["unlinked", L3("नजोडिएको", "Unlinked")]]
        .map(([k, l]) => `<button class="pill ${RC.filter === k ? "on" : ""}" data-rf="${k}">${l}</button>`).join("")}
      ${banks.length ? `<select class="select sm" id="rcBank"><option value="">${t("institution")}: ${t("all")}</option>${banks.map(b => `<option ${RC.bank === b ? "selected" : ""}>${esc(b)}</option>`).join("")}</select>` : ""}
    </div>
    <div class="rc-list">
      ${items.length ? items.slice(0, 200).map(i => rcRow(i)).join("") : `<p class="muted pad center">${L3("सबै किस्ता मिलेका छन् ✓", "Everything reconciles ✓")}</p>`}
    </div>
  </div>

  <p class="note-line pad-x">${L3(`मिलान नियम: किस्ता मितिको ±${toNeDigits(RECON_TOL)} दिनभित्रको रकम, अपेक्षित शुद्ध ब्याजको ९९.५% वा बढी भए मिलेको मानिन्छ।`, `Matching rule: a credit within ±${RECON_TOL} days of the installment date is matched; anything below 99.5 % of the expected net is flagged short.`)}</p>`;

  $$("[data-rf]", view).forEach(b => b.onclick = () => { RC.filter = b.dataset.rf; render(); });
  if ($("#rcBank", view)) $("#rcBank", view).onchange = e => { RC.bank = e.target.value; render(); };
  $$("[data-r]", view).forEach(b => b.onclick = () => {
    if (b.dataset.r === "add") openReceiptForm(null);
    if (b.dataset.r === "csv") rcExportCsv(R);
  });
  $$("[data-rc]", view).forEach(el => el.onclick = () => rcActions(el.dataset.rc));
}

function rcRow(i) {
  const st = {
    missing: ["rose", L3("नआएको", "missing")],
    short: ["amber", L3("कम आएको", "short")],
    paid: ["green", L3("मिल्यो", "matched")],
    future: ["", L3("आउँदो", "upcoming")],
    unlinked: ["blue", L3("नजोडिएको", "unlinked")]
  }[i.status];
  const rec = i.receipt;
  return `<div class="rc-row rc-${i.status}">
    <div class="rc-main">
      <div class="rc-title">${esc(i.dep.holder)} <span class="muted">· ${esc(i.dep.bank || "—")}</span>
        <span class="chip ${st[0] ? "chip-" + st[0] : "soft"}">${st[1]}</span></div>
      <div class="rc-sub">${L3("किस्ता", "Installment")} ${fmtNum((i.idx || 0) + 1)} · ${L3("मिति", "due")} ${bsShort(i.due)}${rec ? ` · ${L3("प्राप्त", "got")} ${bsShort(parseBsKey(rec.bsDate))}` : ""}${rec && rec.ref ? " · " + esc(rec.ref) : ""}</div>
    </div>
    <div class="rc-right">
      <b>${fmtMoney(rec ? rec.amount : i.net, 0)}</b>
      <small class="${i.status === "short" || i.status === "missing" ? "rose" : "muted"}">${i.status === "short" ? L3("कम", "short") + " " + fmtMoney(i.net - rec.amount, 0) : i.status === "missing" ? L3("अपेक्षित", "expected") + " " + fmtMoney(i.net, 0) : i.status === "future" ? bsShort(i.due) : ""}</small>
    </div>
    <div class="rc-acts">
      ${i.status === "missing" || i.status === "short" ? `<button class="btn primary xs" data-rc="${esc(i.dep.id)}|${esc(rec ? "" : i.key)}">${L3("अभिलेख", "Record")}</button>` : ""}
      ${rec && rec.id ? `<button class="icon-btn xs" data-rc="edit:${esc(rec.id)}" aria-label="edit">✎</button>` : ""}
      ${rec && rec.id ? `<button class="icon-btn xs" data-rc="del:${esc(rec.id)}" aria-label="delete">🗑</button>` : ""}
    </div>
  </div>`;
}
function rcActions(v) {
  if (v.startsWith("del:")) return deleteReceipt(v.slice(4));
  if (v.startsWith("edit:")) return editReceipt(v.slice(5));
  const [fdId, key] = v.split("|");
  const d = enriched().find(x => x.id === fdId);
  const r = d ? reconcileDep(d, Receipts()) : null;
  const row = r && key ? r.rows.find(x => x.key === key) : null;
  openReceiptForm(fdId, row ? { bsDate: row.key, amount: Math.round(row.net * 100) / 100 } : null);
}
function rcExportCsv(R) {
  const rows = [["Holder", "Bank", "FD No", "Installment", "Due (BS)", "Expected net", "Expected TDS", "Received", "Received (BS)", "Mode", "Ref", "Status"]];
  R.items.forEach(i => rows.push([
    i.dep.holder, i.dep.bank, i.dep.fdNo, (i.idx || 0) + 1, i.key,
    +(i.net || 0).toFixed(2), +((i.tds || 0)).toFixed(2),
    i.receipt ? i.receipt.amount : "", i.receipt ? i.receipt.bsDate : "",
    i.receipt ? i.receipt.mode : "", i.receipt ? (i.receipt.ref || "") : "", i.status
  ]));
  downloadCsvText(toCSV(rows), `fd-reconciliation-${stamp()}.csv`);
  logAudit("export_csv", "reconciliation"); toast(t("csv") + " ⤓", { type: "success" });
}

/* ---------------- TDS certificate view ---------------- */
function renderTds(view) {
  const fy = fyStartYear(todayBs());
  const years = [fy, fy - 1, fy - 2, fy - 3];
  const rows = [];
  const banks = [...new Set(enriched().map(d => d.bank).filter(Boolean))].sort();
  banks.forEach(b => {
    years.slice(0, 2).forEach(y => {
      const comp = computedTds(b, y);
      const cert = TdsCerts().find(c => c.bank === b && c.fy === y);
      if (!comp.tds && !cert) return;
      rows.push({ bank: b, fy: y, computed: comp.tds, cert, diff: cert ? cert.amount - comp.tds : null });
    });
  });
  const totalC = rows.reduce((a, r) => a + r.computed, 0), totalR = rows.reduce((a, r) => a + (r.cert ? r.cert.amount : 0), 0);
  view.innerHTML = `
  <div class="grid stats">
    ${statCard({ label: L3("गणना गरिएको टीडीएस", "Computed TDS"), value: fmtMoneyShort(totalC), sub: L3("किस्ता अनुसार", "per installment schedule"), icon: "%" })}
    ${statCard({ label: L3("प्रमाणपत्रमा", "On certificates"), value: fmtMoneyShort(totalR), sub: `${fmtNum(TdsCerts().length)} ${L3("प्रमाणपत्र", "certificates")}`, icon: "📄" })}
    ${statCard({ label: L3("फरक", "Variance"), value: fmtMoneyShort(totalR - totalC), sub: Math.abs(totalR - totalC) < 1 ? L3("मिल्यो ✓", "matches ✓") : L3("जाँच गर्नुहोस्", "needs review"), icon: "≠", tone: Math.abs(totalR - totalC) < 1 ? "tone-green" : "tone-amber" })}
    ${statCard({ label: L3("ब्याज आय (वार्षिक)", "Interest income"), value: fmtMoneyShort(enriched().reduce((a, d) => a + (d._math ? d._math.accrued : 0), 0)), sub: L3("अहिलेसम्म", "to date"), icon: "↗" })}
  </div>
  <div class="card">
    <div class="card-head"><h3>📄 ${L3("टीडीएस प्रमाणपत्र मिलान", "TDS certificate reconciliation")}</h3>
      <button class="btn primary sm" data-c="add">+ ${L3("प्रमाणपत्र", "Certificate")}</button></div>
    ${rows.length ? `<div class="rc-list">${rows.map(r => `
      <div class="rc-row">
        <div class="rc-main">
          <div class="rc-title">${esc(r.bank)} <span class="chip soft">${esc(fyLabel(r.fy))}</span></div>
          <div class="rc-sub">${r.cert ? (r.cert.certNo ? "#" + esc(r.cert.certNo) + " · " : "") + L3("प्राप्त", "received") + " " + bsShort(parseBsKey(r.cert.bsDate)) : L3("प्रमाणपत्र अभिलेख छैन", "no certificate recorded")}</div>
        </div>
        <div class="rc-right"><b>${fmtMoney(r.cert ? r.cert.amount : 0, 0)}</b>
          <small>${L3("गणना", "computed")} ${fmtMoney(r.computed, 0)}</small></div>
        <div class="rc-acts">
          ${r.diff != null && Math.abs(r.diff) > 1 ? `<span class="chip ${Math.abs(r.diff) < r.computed * 0.02 ? "chip-amber" : "chip-rose"}">${r.diff > 0 ? "+" : ""}${fmtMoneyShort(r.diff)}</span>` : r.diff != null ? `<span class="chip chip-green">✓</span>` : ""}
          <button class="icon-btn xs" data-c="edit:${esc(r.cert ? r.cert.id : "")}" data-bank="${esc(r.bank)}" data-fy="${esc(String(r.fy))}">${r.cert ? "✎" : "+"}</button>
        </div>
      </div>`).join("")}</div>` : `<p class="muted pad center">${L3("बैंक छान्नुहोस् र प्रमाणपत्र थप्नुहोस्।", "Add a certificate to start reconciling.")}</p>`}
  </div>
  <p class="note-line pad-x">${L3(`व्यक्तिको ब्याज आयमा ${fmtPct(taxRateFor("individual"), 2)}% र संस्थाको ${fmtPct(taxRateFor("organization"), 2)}% टीडीएस कट्टा हुन्छ। प्रमाणपत्र वर्षान्तमा बैंकबाट लिनुहोस् र यहाँ अभिलेख गर्नुहोस्।`, `TDS is ${fmtPct(taxRateFor("individual"), 2)}% on individual interest income and ${fmtPct(taxRateFor("organization"), 2)}% for institutions. Collect the certificate from the bank at year end and record it here.`)}</p>`;
  $$("[data-c]", view).forEach(b => b.onclick = () => {
    const a = b.dataset.c;
    if (a === "add") return openCertForm(null);
    if (a.startsWith("edit:")) {
      const id = a.slice(5);
      const ex = TdsCerts().find(x => x.id === id) || { bank: b.dataset.bank, fy: +b.dataset.fy };
      openCertForm(ex);
    }
  });
}

/* ---------------- settlement variance ---------------- */
/** computed vs received for every settled FD */
function settlementVariance() {
  return maturityRegister()
    .filter(d => d.resolution === "settled")
    .map(d => {
      const comp = d._math ? d._math.netMaturity : 0;
      const got = d.settledAmount != null ? d.settledAmount : 0;
      return { ...d, _computed: comp, _got: got, _diff: got - comp, _pct: comp ? (got - comp) / comp * 100 : 0 };
    })
    .sort((a, b) => Math.abs(b._diff) - Math.abs(a._diff));
}
function renderVariance(view) {
  const rows = settlementVariance();
  const under = rows.filter(r => r._diff < -1), over = rows.filter(r => r._diff > 1);
  const lost = under.reduce((a, r) => a + r._diff, 0);
  view.innerHTML = `
  <div class="grid stats">
    ${statCard({ label: L3("भुक्तानी भएका", "Settled FDs"), value: fmtNum(rows.length), sub: L3("अभिलेख भएको", "on record"), icon: "✓" })}
    ${statCard({ label: L3("कम प्राप्त", "Under-received"), value: fmtMoneyShort(Math.abs(lost)), sub: `${fmtNum(under.length)} ${L3("निक्षेप", "FDs")}`, icon: "▼", tone: "tone-rose" })}
    ${statCard({ label: L3("बढी प्राप्त", "Over-received"), value: fmtMoneyShort(over.reduce((a, r) => a + r._diff, 0)), sub: `${fmtNum(over.length)} ${L3("निक्षेप", "FDs")}`, icon: "▲", tone: "tone-green" })}
    ${statCard({ label: L3("कुल फरक", "Net variance"), value: fmtMoneyShort(rows.reduce((a, r) => a + r._diff, 0)), sub: L3("प्राप्त − गणना", "received − computed"), icon: "≠", tone: Math.abs(rows.reduce((a, r) => a + r._diff, 0)) < 1 ? "tone-green" : "tone-amber" })}
  </div>
  <div class="card">
    <div class="card-head"><h3>≠ ${L3("भुक्तानी फरक जाँच", "Settlement variance")}</h3>
      <button class="btn ghost sm" data-v="csv">⤓ ${t("csv")}</button></div>
    <div class="rc-list">
      ${rows.length ? rows.map(r => `
        <div class="rc-row ${r._diff < -1 ? "rc-short" : ""}">
          <div class="rc-main">
            <div class="rc-title">${esc(r.holder)} <span class="muted">· ${esc(r.bank || "—")}</span>
              ${Math.abs(r._diff) <= 1 ? `<span class="chip chip-green">✓</span>` : `<span class="chip ${r._diff < 0 ? "chip-rose" : "chip-amber"}">${r._diff < 0 ? L3("कम", "short") : L3("बढी", "excess")}</span>`}</div>
            <div class="rc-sub">${L3("परिपक्व", "Matured")} ${bsShort(r._mat)} · ${L3("निर्णय", "decided")} ${bsShort(parseBsKey(r.resolvedBs))}${r.settlementMode ? " · " + esc(r.settlementMode) : ""}${r.resolutionNote ? " · " + esc(r.resolutionNote) : ""}</div>
          </div>
          <div class="rc-right"><b>${fmtMoney(r._got, 0)}</b><small>${L3("गणना", "computed")} ${fmtMoney(r._computed, 0)}</small></div>
          <div class="rc-acts"><span class="chip ${Math.abs(r._diff) <= 1 ? "chip-green" : r._diff < 0 ? "chip-rose" : "chip-amber"}">${r._diff > 0 ? "+" : ""}${fmtMoneyShort(r._diff)}<i style="opacity:.6;font-style:normal"> ${fmtNum(r._pct, 2)}%</i></span></div>
        </div>`).join("") : `<p class="muted pad center">${L3("अहिलेसम्म कुनै भुक्तानी अभिलेख छैन।", "No settlements recorded yet.")}</p>`}
    </div>
  </div>
  <p class="note-line pad-x">${L3("फरकको कारण: अग्रिम भुक्तानी जरिवाना, थप टीडीएस, बैंक शुल्क वा गोलमार। नोटमा कारण लेखिएको छ भने लेखापरीक्षणका लागि पर्याप्त हुन्छ।", "Differences usually come from a premature-withdrawal penalty, extra TDS, bank charges or rounding — the note on each decision documents it for audit.")}</p>`;
  $$("[data-v]", view).forEach(b => b.onclick = () => {
    const rows2 = [["Holder", "Bank", "FD No", "Principal", "Computed net", "Received", "Variance", "Variance %", "Mode", "Decided (BS)", "Note"]];
    rows.forEach(r => rows2.push([r.holder, r.bank, r.fdNo, r.principal, +r._computed.toFixed(2), +r._got.toFixed(2), +r._diff.toFixed(2), +r._pct.toFixed(3), r.settlementMode || "", r.resolvedBs || "", r.resolutionNote || ""]));
    downloadCsvText(toCSV(rows2), `fd-settlement-variance-${stamp()}.csv`);
    logAudit("export_csv", "settlement variance"); toast(t("csv") + " ⤓", { type: "success" });
  });
}

/* ---------------- trash / undo (soft delete) ---------------- */
const TRASH_DAYS = 30;

/** move one or many deposits to the recycle bin instead of destroying them */
async function trashDeps(ids, reason) {
  try {
  const list = (S.trash || []).slice();
  ids.forEach(id => {
    const d = S.deps.find(x => x.id === id);
    if (d) list.push({ ...d, _deletedAt: new Date().toISOString(), _reason: reason || "" });
  });
  S.trash = list.slice(-200);
  await Store.commit([
    { type: "kv.set", key: "trash", value: S.trash },
    { type: "deposits.removeMany", ids }
  ]);
  S.deps = S.deps.filter(d => !ids.includes(d.id));
  logAudit("trash", `${ids.length} deposits`);
  } catch (err) { toast("Could not move to bin: " + err.message, { type: "error" }); }
}
async function restoreDeps(ids) {
  try {
  const back = (S.trash || []).filter(x => ids.includes(x.id));
  const restored = back.map(x => { const { _deletedAt, _reason, ...dep } = x; return normalizeDep(dep); });
  S.trash = (S.trash || []).filter(x => !ids.includes(x.id));
  await Store.commit([
    { type: "kv.set", key: "trash", value: S.trash },
    { type: "deposits.putMany", value: restored }
  ]);
  S.deps = [...restored, ...S.deps.filter(d => !restored.some(r => r.id === d.id))];
  await logAudit("undelete", `${back.length} deposits`);
  toast("↺ " + L3("फिर्ता भयो", "restored") + " · " + fmtNum(back.length), { type: "success" });
  render();
  } catch (err) { toast("Could not restore: " + err.message, { type: "error" }); }
}
async function purgeTrash(id) {
  const next = (S.trash || []).filter(x => x.id !== id);
  await Store.kvSet("trash", next);
  S.trash = next;
  render();
}
function trashAge(x) {
  return x._deletedAt ? Math.floor((Date.now() - new Date(x._deletedAt).getTime()) / 86400000) : 0;
}
/** undo toast for a just-performed delete */
function undoToast(n, ids) {
  toast(L3(`${toNeDigits(n)} निक्षेप रद्दीमा गयो`, `${n} FDs moved to the recycle bin`), {
    type: "info", icon: "🗑", duration: 8000,
    action: L3("फिर्ता", "Undo"),
    onAction: () => restoreDeps(ids)
  });
}

function renderTrash(view) {
  const list = (S.trash || []).slice().reverse();
  const restorable = list.filter(x => trashAge(x) <= TRASH_DAYS);
  view.innerHTML = `
  <div class="card">
    <div class="card-head"><h3>🗑 ${L3("रद्दी टोकरी", "Recycle bin")}</h3>
      <div class="row-gap">
        ${list.length ? `<button class="btn ghost sm" data-t="all">↺ ${L3("सबै फिर्ता", "Restore all")}</button>` : ""}
        ${list.length ? `<button class="btn ghost sm danger-text" data-t="purge">✕ ${L3("खाली गर्ने", "Empty")}</button>` : ""}
      </div></div>
    <p class="hint pad-x">${L3(`मेटाइएका निक्षेप ${toNeDigits(TRASH_DAYS)} दिनसम्म यहाँ रहन्छन् र एकै छोटोमा फिर्ता ल्याउन सकिन्छ।`, `Deleted deposits stay here for ${TRASH_DAYS} days and can be restored in one tap.`)}</p>
    <div class="dep-list">
      ${list.length ? list.map(x => {
        const age = trashAge(x);
        const dead = age > TRASH_DAYS;
        return `<div class="dep-row trash-row ${dead ? "dead" : ""}">
          <div class="dep-avatar">${esc((x.holder || "?").charAt(0).toUpperCase())}</div>
          <div class="dep-main">
            <div class="dep-title">${esc(x.holder)} <span class="chip ${dead ? "chip-rose" : "soft"}">${toNeDigits(age)} ${L3("दिन अघि", "days ago")}</span></div>
            <div class="dep-sub">${esc(x.bank || "—")}${x.fdNo ? " · #" + esc(x.fdNo) : ""}</div>
            <div class="dep-meta"><span>${fmtMoney(x.principal, 0)}</span><span class="sep">·</span><span>${fmtNum(x.rate, 2)}%</span><span class="sep">·</span><span>${fmtBsShort(parseBsKey(x.startDate))} → ${fmtBsShort(parseBsKey(x.maturityDate))}</span></div>
          </div>
          <div class="dep-right">
            <button class="btn ghost sm" data-t="restore:${esc(x.id)}">↺ ${L3("फिर्ता", "Restore")}</button>
            <button class="icon-btn xs" data-t="purge:${esc(x.id)}" aria-label="purge">✕</button>
          </div>
        </div>`;
      }).join("") : `<p class="muted pad center">${L3("रद्दी खाली छ।", "The recycle bin is empty.")}</p>`}
    </div>
  </div>
  ${restorable.length ? `<p class="note-line pad-x">${L3("फिर्ता गर्दा मूल मिति, ब्याजदर र निर्णय इतिहास जस्ताको तस्तै रहन्छ।", "Restoring keeps the original dates, rate and decision history intact.")}</p>` : ""}`;
  $$("[data-t]", view).forEach(b => b.onclick = async () => {
    const v = b.dataset.t;
    if (v === "all") return restoreDeps(list.map(x => x.id));
    if (v === "purge") {
      const ok = await confirmDialog({ title: L3("खाली गर्ने", "Empty bin"), danger: true, confirmText: t("delete"), message: L3(`${toNeDigits(list.length)} निक्षेप सधैंका लागि मेटिनेछ।`, `${list.length} deposits will be deleted permanently.`) });
      if (!ok) return;
      await Store.kvSet("trash", []);
      S.trash = [];
      toast("✓"); render(); return;
    }
    const [act, id] = v.split(":");
    if (act === "restore") return restoreDeps([id]);
    if (act === "purge") { await purgeTrash(id); return; }
  });
}

/* ---------------- premature withdrawal simulator ---------------- */
const PRE = { fdId: null, day: null, penalty: 1, cashPct: 0 };

/** what you get if you break an FD today */
function breakEven(dep, opts) {
  const o = opts || {};
  const today = todayBs();
  const s = parseBsKey(dep.startDate), m = parseBsKey(dep.maturityDate);
  const heldDays = Math.max(0, diffDaysBs(s, today));
  const totalDays = Math.max(1, diffDaysBs(s, m));
  const penalty = o.penalty != null ? o.penalty : 1;
  const effRate = Math.max(0, dep.rate - penalty);
  const basis = o.basis || 365;
  const accruedAt = dep.principal * (effRate / 100) * (heldDays / basis);
  // interest already paid out in cash stays with you (not clawed back in this model)
  const paidOut = Receipts().filter(r => r.fdId === dep.id).reduce((a, r) => a + r.amount, 0);
  const tds = accruedAt * effectiveTdsRate(dep) / 100;
  const netNow = dep.principal + accruedAt - tds;
  const atMaturity = dep.principal + dep.principal * (dep.rate / 100) * (totalDays / basis);
  const tdsMat = atMaturity * effectiveTdsRate(dep) / 100 - dep.principal * (dep.rate / 100) * (totalDays / basis) * effectiveTdsRate(dep) / 100;
  const netMat = atMaturity - (atMaturity - dep.principal) * effectiveTdsRate(dep) / 100;
  return {
    dep, heldDays, totalDays, remaining: Math.max(0, totalDays - heldDays),
    cardRate: dep.rate, effRate, penalty, basis,
    accruedAt, tds, netNow, netMat, paidOut,
    loss: netMat - netNow, lossPct: netMat ? (netMat - netNow) / netMat * 100 : 0,
    perDayLost: Math.max(0, totalDays - heldDays) ? (netMat - netNow) / Math.max(1, totalDays - heldDays) : 0
  };
}

function openPremature(fdId) {
  const deps = enriched().filter(d => d._status === "active");
  if (!deps.length) { toast(L3("सक्रिय निक्षेप छैन", "No active FDs"), { type: "error" }); return; }
  const cur = PRE.fdId && deps.find(d => d.id === PRE.fdId) ? PRE.fdId : deps[0].id;
  const w = Modal.open(`
    <div class="resolve">
      <div class="field"><label>${L3("निक्षेप", "Deposit")}</label>
        <select id="preFd" class="input">${deps.map(d => `<option value="${esc(d.id)}" ${d.id === cur ? "selected" : ""}>${esc(d.holder)} · ${esc(d.bank || "—")} · ${fmtMoneyShort(d.principal)} @ ${fmtNum(d.rate, 2)}%</option>`).join("")}</select></div>
      <div class="field-row">
        <div class="field"><label>${L3("जरिवाना (दर घटाइ)", "Penalty (rate cut)")}</label>
          <select id="prePen" class="input">${[0, 0.5, 1, 1.5, 2, 3].map(p => `<option value="${p}" ${p == PRE.penalty ? "selected" : ""}>${fmtNum(p, 1)} %</option>`).join("")}</select></div>
        <div class="field"><label>${L3("दिन गणना", "Day basis")}</label>
          <select id="preBasis" class="input">${[[365, "actual/365"], [360, "actual/360"], [366, "actual/366"]].map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></div>
      </div>
      <div id="preOut"></div>
    </div>`, {
    title: "✂ " + L3("अग्रिम भुक्तानी गणक", "Premature withdrawal"),
    size: "sm", sheet: true,
    footer: `<button class="btn ghost" data-close>${t("close")}</button><button class="btn primary" id="preGo">✓ ${L3("भुक्तानी अभिलेख", "Record settlement")}</button>`,
    onMount(w2) {
      const out = $("#preOut", w2);
      const paint = () => {
        const d = enriched().find(x => x.id === $("#preFd", w2).value);
        const r = breakEven(d, { penalty: +$("#prePen", w2).value, basis: +$("#preBasis", w2).value });
        PRE.fdId = d.id; PRE.penalty = r.penalty;
        out.innerHTML = `
          <div class="pre-hero">
            <div><span>${L3("आज भुक्तानीमा पाइने", "If you break it today")}</span><b>${fmtMoney(r.netNow, 0)}</b></div>
            <div><span>${L3("परिपक्वतासम्म कुर्दा", "If you hold to maturity")}</span><b>${fmtMoney(r.netMat, 0)}</b></div>
          </div>
          <div class="resolve-facts">
            <div><span>${L3("भुक्तानी हुने", "Effective rate")}</span><b>${fmtNum(r.effRate, 2)} %</b></div>
            <div><span>${L3("काटिने जरिवाना", "Penalty applied")}</span><b>${fmtNum(r.penalty, 1)} %</b></div>
            <div><span>${L3("बितेको दिन", "Days held")}</span><b>${fmtNum(r.heldDays)}</b></div>
            <div><span>${L3("बाँकी दिन", "Days left")}</span><b>${fmtNum(r.remaining)}</b></div>
            <div><span>${L3("ब्याज (जरिवाना पछि)", "Interest after penalty")}</span><b>${fmtMoney(r.accruedAt, 0)}</b></div>
            <div><span>${L3("टीडीएस", "TDS")}</span><b class="rose">−${fmtMoney(r.tds, 0)}</b></div>
          </div>
          <div class="pre-loss ${r.loss > 0 ? "bad" : ""}">
            <b>${L3("त्याग गर्नुपर्ने", "You give up")} ${fmtMoney(r.loss, 0)}</b>
            <small>${fmtNum(r.lossPct, 2)}% · ${L3("प्रति बाँकी दिन", "per remaining day")} ${fmtMoney(r.perDayLost, 0)}</small>
          </div>
          <p class="hint">${L3("बैंकले सामान्यतया लागू दरभन्दा १–२% कम दरमा भुक्तानी गर्छ। तपाईंको बैंकको नीति अनुसार जरिवाना मिलाउनुहोस्।", "Banks usually settle at 1–2 % below the applicable card rate — adjust the penalty to match your bank's policy.")}</p>`;
      };
      $("#preFd", w2).onchange = paint; $("#prePen", w2).onchange = paint; $("#preBasis", w2).onchange = paint;
      paint();
      $("[data-close]", w2).onclick = () => Modal.close();
      $("#preGo", w2).onclick = () => {
        const d = enriched().find(x => x.id === PRE.fdId);
        Modal.close();
        setTimeout(() => openResolve(d, { mode: "settle" }), 200);
      };
    }
  });
  return w;
}

/* ---------------- loan / OD against FD ---------------- */
function loanMath(l, dep) {
  const start = parseBsKey(l.startBs), end = l.endBs ? parseBsKey(l.endBs) : null;
  const today = todayBs();
  const days = Math.max(0, diffDaysBs(start, end || today));
  const int = (l.amount || 0) * ((l.rate || 0) / 100) * (days / 365);
  const matured = diffDaysBs(start, today);
  return { days, interest: int, matured, open: !end, total: (l.amount || 0) + int };
}
function renderLoans(view) {
  const deps = enriched();
  const loans = Loans().map(l => {
    const d = deps.find(x => x.id === l.fdId);
    const m = loanMath(l, d);
    const fdYield = d ? d.principal * (d.rate / 100) * (m.days / 365) : 0;
    return { ...l, dep: d, _m: m, _spread: fdYield - m.interest, _ltv: d && d.principal ? (l.amount || 0) / d.principal * 100 : 0 };
  });
  const open = loans.filter(l => l._m.open);
  const drawn = open.reduce((a, l) => a + l.amount, 0);
  const cost = open.reduce((a, l) => a + l._m.interest, 0);
  view.innerHTML = `
  <div class="grid stats">
    ${statCard({ label: L3("खिचिएको ऋण", "Drawn"), value: fmtMoneyShort(drawn), sub: `${fmtNum(open.length)} ${L3("सक्रिय", "active")}`, icon: "₨" })}
    ${statCard({ label: L3("अहिलेसम्म ब्याज लागत", "Interest cost"), value: fmtMoneyShort(cost), sub: L3("ऋणमा", "on drawn loans"), icon: "%", tone: "tone-rose" })}
    ${statCard({ label: L3("नेट स्प्रेड", "Net spread"), value: fmtMoneyShort(open.reduce((a, l) => a + l._spread, 0)), sub: L3("निक्षेप प्रतिफल − ऋण लागत", "FD yield − loan cost"), icon: "↗", tone: open.reduce((a, l) => a + l._spread, 0) >= 0 ? "tone-green" : "tone-rose" })}
    ${statCard({ label: L3("औसत LTV", "Avg LTV"), value: fmtNum(open.length ? open.reduce((a, l) => a + l._ltv, 0) / open.length : 0, 1) + "%", sub: L3("धितो अनुपात", "against principal"), icon: "⚖" })}
  </div>
  <div class="card">
    <div class="card-head"><h3>🏦 ${L3("निक्षेप धितो ऋण / OD", "Loan against FD")}</h3>
      <button class="btn primary sm" data-l="add">+ ${L3("ऋण", "Loan")}</button></div>
    ${loans.length ? `<div class="rc-list">${loans.map(l => `
      <div class="rc-row ${l._m.open ? "" : "rc-paid"}">
        <div class="rc-main">
          <div class="rc-title">${esc(l.dep ? l.dep.holder : "—")} <span class="chip ${l._m.open ? "chip-amber" : "chip-green"}">${l._m.open ? L3("सक्रिय", "open") : L3("चुक्ता", "closed")}</span>
            ${l._ltv > 90 ? `<span class="chip chip-rose">LTV ${fmtNum(l._ltv, 0)}%</span>` : ""}</div>
          <div class="rc-sub">${esc(l.bank || (l.dep ? l.dep.bank : "") || "—")} · ${fmtNum(l.rate, 2)}% · ${L3("देखि", "from")} ${bsShort(parseBsKey(l.startBs))}${l.endBs ? " · " + L3("सम्म", "to") + " " + bsShort(parseBsKey(l.endBs)) : ""}</div>
        </div>
        <div class="rc-right"><b>${fmtMoney(l.amount, 0)}</b><small>${L3("ब्याज", "interest")} ${fmtMoney(l._m.interest, 0)}</small></div>
        <div class="rc-acts">
          ${l._m.open ? `<button class="btn ghost xs" data-l="close:${esc(l.id)}">${L3("चुक्ता", "Close")}</button>` : `<button class="btn ghost xs" data-l="reopen:${esc(l.id)}">${L3("फेरि खोल्ने", "Reopen")}</button>`}
          <button class="icon-btn xs" data-l="edit:${esc(l.id)}" title="${t("edit")}">✎</button>
          <button class="icon-btn xs" data-l="del:${esc(l.id)}" title="${t("delete")}">🗑</button>
        </div>
      </div>`).join("")}</div>` : `<p class="muted pad center">${L3("कुनै ऋण अभिलेख छैन।", "No loans recorded.")}</p>`}
  </div>
  <p class="note-line pad-x">${L3("बैंकहरू मुद्दती निक्षेपको ८०–९०% सम्म ऋण दिन्छन्। निक्षेपको ब्याजदरभन्दा ऋणको ब्याजदर बढी भए स्प्रेड ऋणात्मक हुन्छ — त्यसो भए निक्षेप भुक्तानी गरेर ऋण तिर्नु राम्रो हुन्छ।", "Banks lend 80–90 % of the FD value. If the loan rate exceeds the FD rate the spread turns negative — settling the FD and repaying is then cheaper.")}</p>`;
  $$("[data-l]", view).forEach(b => b.onclick = async () => {
    const v = b.dataset.l;
    if (v === "add") return openLoanForm();
    if (v.startsWith("edit:")) return openLoanForm(v.slice(5));
    if (v.startsWith("reopen:")) {
      const id = v.slice(7);
      const next = Loans().map(l => l.id === id ? { ...l, endBs: null } : l);
      await Store.kvSet("loans", next); S.loans = next;
      await logAudit("loan_reopen", id); toast("✓", { type: "success" }); render(); return;
    }
    if (v.startsWith("close:")) {
      const id = v.slice(6);
      const next = Loans().map(l => l.id === id ? { ...l, endBs: todayKey() } : l);
      await Store.kvSet("loans", next); S.loans = next;
      await logAudit("loan_close", id); toast("✓"); render(); return;
    }
    if (v.startsWith("del:")) {
      const id = v.slice(4);
      const ok = await confirmDialog({ title: t("delete"), danger: true, confirmText: t("delete"), message: L3("यो ऋण अभिलेख मेटाउने?", "Delete this loan record?") });
      if (!ok) return;
      const next = Loans().filter(l => l.id !== id);
      await Store.kvSet("loans", next); S.loans = next;
      await logAudit("loan_delete", id);
      toast(t("deleted"), { type: "success" }); render();
    }
  });
}

/* ---------------- ladder planner ---------------- */
const LADDER = { rows: 4, tenor: 12, spread: 12, banks: "" };

/** month-by-month maturity ladder for the next N months */
function maturityLadder(months) {
  const n = months || 18;
  const tdy = todayBs();
  const out = [];
  for (let i = 0; i < n; i++) {
    const m = addMonthsBs({ y: tdy.y, m: tdy.m, d: 1 }, i);
    const items = enriched().filter(d => d._status === "active" && d._mat && d._mat.y === m.y && d._mat.m === m.m);
    out.push({ y: m.y, m: m.m, items, amount: items.reduce((a, d) => a + d.principal, 0) });
  }
  return out;
}

/** suggest a staggered reinvestment plan for the money landing in a window */
function ladderPlan(opts) {
  const o = { rows: 4, tenor: 12, spread: 12, ...(opts || {}) };
  const tdy = todayBs();
  const from = { y: tdy.y, m: tdy.m, d: 1 };
  const horizon = addMonthsBs(from, o.spread);
  // deposits maturing between today and the end of the spread window
  const landing = enriched().filter(d => {
    if (!d._mat || d._status === "closed") return false;
    const daysAway = diffDaysBs(tdy, d._mat);            // > 0 = days still to run
    const ahead = daysAway >= 0;                          // not yet matured
    const inside = daysAway <= diffDaysBs(tdy, horizon);  // inside the spread window
    return ahead && inside;
  });
  const total = landing.reduce((a, d) => a + d.principal, 0);
  const banks = o.banks ? o.banks.split(",").map(x => x.trim()).filter(Boolean) : [...new Set(S.deps.map(d => d.bank).filter(Boolean))];
  const per = total / Math.max(1, o.rows);
  return {
    total, landing, banks,
    rows: Array.from({ length: o.rows }, (_, i) => {
      const start = addMonthsBs(from, Math.round(i * o.spread / Math.max(1, o.rows)));
      const mat = addMonthsBs(start, o.tenor);
      return {
        idx: i + 1, bank: banks[i % Math.max(1, banks.length)] || "—",
        amount: per, start, maturity: mat,
        rate: benchmarkFor(o.tenor)
      };
    })
  };
}
/** midpoint of the AI benchmark band for a tenor in months */
function benchmarkFor(months) {
  const b = months <= 6 ? AI_BENCHMARK.short : months <= 15 ? AI_BENCHMARK.mid : AI_BENCHMARK.long;
  return Math.round(((b.min + b.max) / 2) * 100) / 100;
}

function renderLadder(view) {
  const ladder = maturityLadder(18);
  const plan = ladderPlan(LADDER);
  const max = Math.max(1, ...ladder.map(x => x.amount));
  const tdy = todayBs();
  view.innerHTML = `
  <div class="card">
    <div class="card-head"><h3>▦ ${L3("परिपक्वता सीढी (१८ महिना)", "Maturity ladder (18 months)")}</h3></div>
    <div class="matladder">
      ${ladder.map(x => {
        const pct = x.amount / max * 100;
        const soon = x.y === tdy.y && x.m === tdy.m;
        return `<div class="mat-row-l ${soon ? "now" : ""}">
          <div class="ml-lbl"><b>${bsMonthName(x.m, true)}</b><span>${toNeDigits(x.y)}</span></div>
          <div class="ml-bar"><div style="width:${Math.max(1.5, pct)}%" class="${x.amount ? "" : "empty"}"></div></div>
          <div class="ml-val">${x.amount ? fmtMoneyShort(x.amount) : "—"}<small>${x.items.length ? fmtNum(x.items.length) + " FD" : ""}</small></div>
        </div>`;
      }).join("")}
    </div>
    <p class="hint pad-x">${L3("एकै महिनामा धेरै निक्षेप परिपक्व हुँदा पुनर्लगानीको जोखिम बढ्छ — तलको योजनाले रकम फैलाउँछ।", "Several FDs maturing in one month concentrates reinvestment risk — the plan below spreads it out.")}</p>
  </div>

  <div class="card">
    <div class="card-head"><h3>⚖ ${L3("पुनर्लगानी योजना", "Rebalance plan")}</h3>
      <button class="btn ghost sm" data-lp="csv">⤓ ${t("csv")}</button></div>
    <div class="mat-tools">
      <div class="field"><label>${L3("किस्ता", "Tranches")}</label><input id="ldRows" class="input sm" inputmode="numeric" value="${LADDER.rows}"></div>
      <div class="field"><label>${L3("अवधि (महिना)", "Tenor (months)")}</label><input id="ldTen" class="input sm" inputmode="numeric" value="${LADDER.tenor}"></div>
      <div class="field"><label>${L3("फैलावट (महिना)", "Spread over")}</label><input id="ldSpr" class="input sm" inputmode="numeric" value="${LADDER.spread}"></div>
    </div>
    <div class="sum-strip tight">
      <div><span>${L3("परिपक्व हुँदै", "Landing soon")}</span><b>${fmtMoney(plan.total, 0)}</b></div>
      <div><span>${L3("निक्षेप", "FDs")}</span><b>${fmtNum(plan.landing.length)}</b></div>
      <div><span>${L3("प्रति किस्ता", "Per tranche")}</span><b>${fmtMoney(plan.total / Math.max(1, LADDER.rows), 0)}</b></div>
      <div><span>${L3("बैंक", "Banks")}</span><b>${fmtNum(plan.banks.length)}</b></div>
    </div>
    <div class="rc-list">
      ${plan.rows.map(r => `
        <div class="rc-row">
          <div class="rc-main">
            <div class="rc-title">${L3("किस्ता", "Tranche")} ${fmtNum(r.idx)} <span class="chip soft">${esc(r.bank)}</span></div>
            <div class="rc-sub">${L3("सुरु", "start")} ${bsShort(r.start)} · ${L3("परिपक्व", "maturing")} ${bsShort(r.maturity)} · ${L3("दर", "rate")} ~${fmtNum(r.rate, 2)}%</div>
          </div>
          <div class="rc-right"><b>${fmtMoney(r.amount, 0)}</b><small>${L3("अनुमानित ब्याज", "est. interest")} ${fmtMoneyShort(r.amount * r.rate / 100 * LADDER.tenor / 12)}</small></div>
        </div>`).join("")}
    </div>
    <div class="btn-grid">
      <button class="btn primary" data-lp="create">${L3("योजना अनुसार निक्षेप बनाउने", "Create these FDs")}</button>
      <button class="btn ghost" data-lp="reset">↺ ${t("reset")}</button>
    </div>
  </div>`;

  ["ldRows", "ldTen", "ldSpr"].forEach((id, i) => {
    const el = $("#" + id, view);
    if (!el) return;
    el.onchange = () => {
      LADDER.rows = Math.max(1, Math.min(12, +$("#ldRows", view).value || 4));
      LADDER.tenor = Math.max(1, Math.min(120, +$("#ldTen", view).value || 12));
      LADDER.spread = Math.max(1, +$("#ldSpr", view).value || 12);
      render();
    };
  });
  $$("[data-lp]", view).forEach(b => b.onclick = async () => {
    const a = b.dataset.lp;
    if (a === "reset") { LADDER.rows = 4; LADDER.tenor = 12; LADDER.spread = 12; return render(); }
    if (a === "csv") {
      const rows = [["Tranche", "Bank", "Amount", "Start (BS)", "Maturity (BS)", "Assumed rate %"]];
      plan.rows.forEach(r => rows.push([r.idx, r.bank, +r.amount.toFixed(2), bsKey(r.start.y, r.start.m, r.start.d), bsKey(r.maturity.y, r.maturity.m, r.maturity.d), r.rate]));
      downloadCsvText(toCSV(rows), `fd-ladder-plan-${stamp()}.csv`);
      return toast(t("csv") + " ⤓", { type: "success" });
    }
    if (a === "create") {
      const ok = await confirmDialog({
        title: L3("निक्षेप बनाउने", "Create FDs"), confirmText: t("save"),
        message: L3(`${toNeDigits(plan.rows.length)} निक्षेप बनाइनेछ (${fmtMoney(plan.total, 0)})।`, `${plan.rows.length} FDs will be created (${fmtMoney(plan.total, 0)}).`)
      });
      if (!ok) return;
      const made = plan.rows.map(r => safeNormalizeDep({
        holder: S.deps[0] ? S.deps[0].holder : "",
        bank: r.bank, principal: Math.round(r.amount), rate: r.rate,
        startDate: bsKey(r.start.y, r.start.m, r.start.d),
        maturityDate: bsKey(r.maturity.y, r.maturity.m, r.maturity.d),
        durationValue: LADDER.tenor, durationUnit: "months",
        payout: "onMaturity", compounding: "quarterly", notes: L3("सीढी योजनाबाट", "from ladder plan")
      }, "Invalid ladder entry")).filter(Boolean);
      if (!made.length) return;
      await Store.putMany(made);
      S.deps = [...made, ...S.deps];
      await logAudit("ladder_create", `${made.length} FDs`);
      toast(`✓ ${fmtNum(made.length)} ${t("fdCount")}`, { type: "success" });
      go("deposits");
    }
  });
}

/* ---------------- negotiation pack ---------------- */
function negotiationData(bank) {
  const deps = enriched().filter(d => d.bank === bank);
  const active = deps.filter(d => d._status === "active");
  const maturing = active.filter(d => alertLevel(d).level !== "normal");
  const total = deps.reduce((a, d) => a + d.principal, 0);
  const avg = deps.length ? deps.reduce((a, d) => a + d.rate, 0) / deps.length : 0;
  const best = Math.max(0, ...enriched().filter(d => d.bank !== bank).map(d => d.rate));
  const bench = benchmarkFor(12);
  return { bank, deps, active, maturing, total, avg, best, bench, ask: Math.max(bench, best + 0.25, avg + 0.25) };
}
function openNegotiation(bank) {
  const banks = [...new Set(enriched().map(d => d.bank).filter(Boolean))].sort();
  const cur = bank || banks[0];
  if (!cur) { toast(L3("बैंक छैन", "No institutions"), { type: "error" }); return; }
  const w = Modal.open(`
    <div class="resolve">
      <div class="field"><label>${L3("संस्था", "Institution")}</label>
        <select id="ngBank" class="input">${banks.map(b => `<option ${b === cur ? "selected" : ""}>${esc(b)}</option>`).join("")}</select></div>
      <div id="ngOut"></div>
    </div>`, {
    title: "🤝 " + L3("नवीकरण वार्ता प्याक", "Renewal negotiation pack"),
    size: "sm", sheet: true, dismissable: true,
    footer: `<button class="btn ghost" data-close>${t("close")}</button><button class="btn primary" id="ngPdf">⎙ ${t("pdf")}</button>`,
    onMount(w2) {
      const paint = () => {
        const d = negotiationData($("#ngBank", w2).value);
        $("#ngOut", w2).innerHTML = `
          <div class="pre-hero">
            <div><span>${L3("यहाँ कुल निक्षेप", "Exposure here")}</span><b>${fmtMoney(d.total, 0)}</b></div>
            <div><span>${L3("औसत दर", "Your avg rate")}</span><b>${fmtNum(d.avg, 2)}%</b></div>
          </div>
          <div class="resolve-facts">
            <div><span>${L3("सक्रिय निक्षेप", "Active FDs")}</span><b>${fmtNum(d.active.length)}</b></div>
            <div><span>${L3("३० दिनभित्र परिपक्व", "Maturing ≤30d")}</span><b>${fmtNum(d.maturing.length)}</b></div>
            <div><span>${L3("अन्यत्र उत्तम दर", "Best rate elsewhere")}</span><b>${fmtNum(d.best, 2)}%</b></div>
            <div><span>${L3("बजार सन्दर्भ", "Market benchmark")}</span><b>${fmtNum(d.bench, 2)}%</b></div>
          </div>
          <div class="pre-loss good">
            <b>${L3("माग गर्नुपर्ने दर", "Ask for")} ${fmtNum(d.ask, 2)}%</b>
            <small>${L3("वार्षिक थप आय", "extra income per year")} ≈ ${fmtMoney(d.total * (d.ask - d.avg) / 100, 0)}</small>
          </div>
          <p class="hint">${L3("नवीकरणअघि यो पाना सम्बन्धित अधिकारीलाई देखाउनुहोस् — कुल निक्षेप, परिपक्व हुँदै गरेको रकम र अन्यत्र पाइने दर स्पष्ट देखिन्छ।", "Show this page to the relationship manager before renewing — exposure, money maturing and the rate available elsewhere are all on one sheet.")}</p>`;
      };
      $("#ngBank", w2).onchange = paint; paint();
      $("[data-close]", w2).onclick = () => Modal.close();
      $("#ngPdf", w2).onclick = () => {
        const d = negotiationData($("#ngBank", w2).value);
        printHtml("Negotiation pack — " + d.bank, `
          <h1>${esc(orgName())} — renewal brief: ${esc(d.bank)}</h1>
          <p class="sub">${formatBs(todayBs().y, todayBs().m, todayBs().d, "long")} · prepared by ${esc(orgName())}</p>
          <div class="psum">
            <div><span>Total exposure</span><b>${fmtNum(d.total, 2)}</b></div>
            <div><span>Active FDs</span><b>${d.active.length}</b></div>
            <div><span>Average rate</span><b>${fmtNum(d.avg, 2)}%</b></div>
            <div><span>Rate requested</span><b>${fmtNum(d.ask, 2)}%</b></div>
          </div>
          <h2>Deposits maturing within 30 days</h2>
          <table class="pt"><thead><tr><th>Holder</th><th>FD No</th><th class="r">Principal</th><th class="r">Rate</th><th>Maturity (BS)</th></tr></thead>
          <tbody>${d.maturing.map(x => `<tr><td>${esc(x.holder)}</td><td>${esc(x.fdNo || "—")}</td><td class="r">${fmtNum(x.principal, 2)}</td><td class="r">${fmtNum(x.rate, 2)}%</td><td>${x._mat.d} ${BS_MONTHS_SHORT_EN[x._mat.m - 1]} ${x._mat.y}</td></tr>`).join("") || `<tr><td colspan="5">None</td></tr>`}</tbody></table>
          <h2>All deposits with this institution</h2>
          <table class="pt"><thead><tr><th>Holder</th><th>FD No</th><th class="r">Principal</th><th class="r">Rate</th><th>Start</th><th>Maturity</th><th>Status</th></tr></thead>
          <tbody>${d.deps.map(x => `<tr><td>${esc(x.holder)}</td><td>${esc(x.fdNo || "—")}</td><td class="r">${fmtNum(x.principal, 2)}</td><td class="r">${fmtNum(x.rate, 2)}%</td><td>${x.startDate}</td><td>${x.maturityDate}</td><td>${x._status}</td></tr>`).join("")}</tbody></table>
          <p class="foot-note">Requested rate ${fmtNum(d.ask, 2)}% vs current average ${fmtNum(d.avg, 2)}% · benchmark ${fmtNum(d.bench, 2)}% · best alternative ${fmtNum(d.best, 2)}% · additional annual income at requested rate ≈ ${fmtNum(d.total * (d.ask - d.avg) / 100, 2)}</p>
          <div class="sign-row"><div>Prepared by ${esc(orgName())}</div><div>Bank acknowledgement</div></div>`);
      };
    }
  });
  return w;
}

/* ---------------- bank rate tracker ---------------- */
const RQ = { bank: "" };
function tenorBucket(months) { return months <= 6 ? "short" : months <= 15 ? "mid" : "long"; }
function renderRates(view) {
  const quotes = Quotes().slice().sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  const banks = [...new Set([...quotes.map(q => q.bank), ...enriched().map(d => d.bank)].filter(Boolean))].sort();
  // latest quote per bank+bucket
  const latest = {};
  quotes.forEach(q => { const k = q.bank + "|" + q.bucket; if (!latest[k] || q.date > latest[k].date) latest[k] = q; });
  const rows = banks.map(b => {
    const mine = enriched().filter(d => d.bank === b);
    const avgRate = mine.length ? mine.reduce((a, d) => a + d.rate, 0) / mine.length : 0;
    return ["short", "mid", "long"].map(bk => ({ bank: b, bucket: bk, quote: latest[b + "|" + bk], avgRate }));
  }).flat().filter(r => r.quote || r.avgRate);
  const portfolioAvg = enriched().length ? enriched().reduce((a, d) => a + d.rate, 0) / enriched().length : 0;
  const bestByBucket = {};
  ["short", "mid", "long"].forEach(bk => {
    const qs = Object.values(latest).filter(q => q.bucket === bk);
    bestByBucket[bk] = qs.length ? Math.max(...qs.map(q => q.rate)) : null;
  });
  view.innerHTML = `
  <div class="grid stats">
    ${statCard({ label: L3("उद्धृत दरहरू", "Quotes logged"), value: fmtNum(quotes.length), sub: `${fmtNum(banks.length)} ${L3("संस्था", "institutions")}`, icon: "⚑" })}
    ${statCard({ label: L3("पोर्टफोलियो औसत", "Portfolio avg"), value: fmtNum(portfolioAvg, 2) + "%", sub: L3("सबै सक्रिय", "all FDs"), icon: "↗" })}
    ${statCard({ label: L3("उत्तम १ वर्ष", "Best 1-year"), value: bestByBucket.mid ? fmtNum(bestByBucket.mid, 2) + "%" : "—", sub: L3("उद्धृत मध्ये", "among quotes"), icon: "★", tone: "tone-green" })}
    ${statCard({ label: L3("सुधारको अवसर", "Upside"), value: bestByBucket.mid ? fmtNum(Math.max(0, bestByBucket.mid - portfolioAvg), 2) + "%" : "—", sub: L3("उत्तम दरसम्म", "to best rate"), icon: "△", tone: "tone-amber" })}
  </div>

  <div class="card">
    <div class="card-head"><h3>⚑ ${L3("बैंक दर ट्र्याकर", "Bank rate tracker")}</h3>
      <button class="btn primary sm" data-q="add">+ ${L3("दर थप्ने", "Log a quote")}</button></div>
    <p class="hint pad-x">${L3("बैंकले दिएको दर यहाँ अभिलेख गर्नुहोस् — एआई विश्लेषणले यही दरलाई सन्दर्भ मान्छ।", "Log the rate a bank quotes you — the AI analysis uses these as its benchmark instead of the defaults.")}</p>
    <div class="rc-list">
      ${rows.length ? rows.map(r => {
        const bench = AI_BENCHMARK[r.bucket];
        const diff = r.quote && r.avgRate ? r.quote.rate - r.avgRate : null;
        return `<div class="rc-row">
          <div class="rc-main">
            <div class="rc-title">${esc(r.bank)} <span class="chip soft">${r.bucket === "short" ? L3("छोटो", "short") : r.bucket === "mid" ? L3("मध्यम", "mid") : L3("लामो", "long")}</span>
              ${diff != null ? `<span class="chip ${diff > 0 ? "chip-green" : "chip-amber"}">${diff > 0 ? "+" : ""}${fmtNum(diff, 2)}%</span>` : ""}</div>
            <div class="rc-sub">${r.quote ? `${L3("उद्धृत", "quoted")} ${bsShort(parseBsKey(r.quote.date))}${r.quote.notes ? " · " + esc(r.quote.notes) : ""}` : L3("उद्धरण छैन", "no quote yet")} · ${L3("बजार दायरा", "benchmark band")} ${fmtNum(bench.min, 1)}–${fmtNum(bench.max, 1)}%</div>
          </div>
          <div class="rc-right"><b>${r.quote ? fmtNum(r.quote.rate, 2) + "%" : "—"}</b><small>${L3("तपाईंको", "yours")} ${r.avgRate ? fmtNum(r.avgRate, 2) + "%" : "—"}</small></div>
          <div class="rc-acts">${r.quote ? `<button class="icon-btn xs" data-q="del:${esc(r.quote.id)}">🗑</button>` : ""}</div>
        </div>`;
      }).join("") : `<p class="muted pad center">${L3("पहिलो दर उद्धरण थप्नुहोस्।", "Log your first rate quote.")}</p>`}
    </div>
  </div>`;
  $$("[data-q]", view).forEach(b => b.onclick = async () => {
    if (b.dataset.q === "add") return openQuoteForm();
    const id = b.dataset.q.slice(4);
    const next = Quotes().filter(q => q.id !== id);
    await Store.kvSet("rateQuotes", next);
    S.rateQuotes = next;
    render();
  });
}
function openQuoteForm() {
  const banks = [...new Set([...Quotes().map(q => q.bank), ...enriched().map(d => d.bank)].filter(Boolean))].sort();
  Modal.open(`
    <div class="resolve">
      <div class="field"><label>${L3("संस्था", "Institution")}</label>
        <input id="qtBank" class="input" list="qtBanks" placeholder="Nabil Bank"><datalist id="qtBanks">${banks.map(b => `<option value="${esc(b)}">`).join("")}</datalist></div>
      <div class="field-row">
        <div class="field"><label>${L3("दर %", "Rate %")}</label><input id="qtRate" class="input" inputmode="decimal" placeholder="10.5"></div>
        <div class="field"><label>${L3("अवधि (महिना)", "Tenor (months)")}</label><input id="qtTen" class="input" inputmode="numeric" value="12"></div>
      </div>
      <div class="field"><label>${L3("मिति (वि.सं.)", "Date (BS)")}</label>${bsFieldHtml("qtDate", todayKey(), "")}</div>
      <div class="field"><label>${L3("टिप्पणी", "Note")}</label><input id="qtNote" class="input" placeholder="${L3("शाखा, कर्मचारी, शर्त", "branch, officer, conditions")}"></div>
    </div>`, {
    title: "⚑ " + L3("दर उद्धरण", "Rate quote"), size: "sm", sheet: true,
    footer: `<button class="btn ghost" data-cancel>${t("cancel")}</button><button class="btn primary" id="qtSave">✓ ${t("save")}</button>`,
    onMount(w) {
      const qtF = wireBsField(w, "qtDate");
      $("[data-cancel]", w).onclick = () => Modal.close();
      $("#qtSave", w).onclick = async () => {
        const rate = parseFloat($("#qtRate", w).value) || 0;
        const bank = $("#qtBank", w).value.trim();
        if (!bank || !rate) { toast(L3("बैंक र दर आवश्यक", "Bank and rate required"), { type: "error" }); return; }
        const months = +$("#qtTen", w).value || 12;
        const q = { id: uid(), bank, rate, months, bucket: tenorBucket(months), date: bsFieldKey(qtF), notes: $("#qtNote", w).value.trim(), createdAt: new Date().toISOString() };
        S.rateQuotes = [...Quotes(), q]; await saveQuotes();
        await logAudit("rate_quote", `${bank} ${rate}% ${months}m`);
        Modal.close(); toast("✓", { type: "success" }); render();
      };
    }
  });
}
/** fold logged quotes into the AI benchmark bands (min = lowest, max = highest quote) */
function benchmarkFromQuotes() {
  const out = {};
  ["short", "mid", "long"].forEach(bk => {
    const qs = Quotes().filter(q => q.bucket === bk);
    if (!qs.length) return;
    const rates = qs.map(q => q.rate);
    out[bk] = { min: Math.min(...rates), max: Math.max(...rates) };
  });
  return out;
}
async function applyQuotesToBenchmark() {
  const b = benchmarkFromQuotes();
  if (!Object.keys(b).length) { toast(L3("पहिले दर उद्धरण थप्नुहोस्", "Log a quote first"), { type: "error" }); return; }
  const merged = { ...(S.aiBench || {}) };
  Object.entries(b).forEach(([k, v]) => { merged[k] = v; });
  S.aiBench = merged;
  await Store.kvSet("aiBench", merged);
  aiApplyBenchmark(merged);
  await logAudit("ai_benchmark", "from quotes");
  toast("✓ " + L3("दर सन्दर्भ अद्यावधिक भयो", "Benchmark updated from quotes"), { type: "success" });
  render();
}

/* ---------------- calendar (.ics) export ---------------- */
function icsEscape(s) {
  return String(s == null ? "" : s)
    .replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,")
    .replace(/\r/g, "\\r").replace(/\n/g, "\\n");
}
function icsDate(obj) {
  const ad = bsToAd(obj.y, obj.m, obj.d);
  return `${ad.getUTCFullYear()}${String(ad.getUTCMonth() + 1).padStart(2, "0")}${String(ad.getUTCDate()).padStart(2, "0")}`;
}
function buildIcs(events) {
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//FD Manager//Nepal Bikram Sambat//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", `X-WR-CALNAME:${icsEscape(orgName())} FDs`];
  events.forEach(e => {
    lines.push("BEGIN:VEVENT");
    lines.push(`UID:${icsEscape(e.uid)}@fd-manager`);
    lines.push(`DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").split(".")[0]}Z`);
    lines.push(`DTSTART;VALUE=DATE:${icsDate(e.date)}`);
    lines.push(`DTEND;VALUE=DATE:${icsDate(e.end || e.date)}`);
    lines.push(`SUMMARY:${icsEscape(e.title)}`);
    lines.push(`DESCRIPTION:${icsEscape(e.desc)}`);
    if (e.alarm) {
      lines.push("BEGIN:VALARM", "TRIGGER:-P7D", "ACTION:DISPLAY", `DESCRIPTION:${icsEscape(e.title)}`, "END:VALARM");
    }
    lines.push("END:VEVENT");
  });
  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}
function exportIcs(what) {
  const evs = [];
  const kind = what || "both";
  enriched().forEach(d => {
    if (d._status === "closed") return;
    if (kind !== "payout" && d._mat) {
      evs.push({
        uid: "mat-" + d.id, date: d._mat, end: addDaysBs(d._mat, 1),
        title: `FD maturity — ${d.holder} · ${d.bank || ""} ${fmtMoneyShort(d.principal)}`,
        desc: `Principal ${fmtNum(d.principal, 2)} @ ${fmtNum(d.rate, 2)}% · maturity value ≈ ${fmtNum(d._math ? d._math.netMaturity : d.principal, 2)} · ${d.fdNo || ""}`,
        alarm: true
      });
    }
    if (kind !== "maturity") {
      expectedInstallments(d).forEach((i, idx) => {
        if (diffDaysBs(i.due, todayBs()) > 0) return;
        evs.push({
          uid: `pay-${d.id}-${idx}`, date: i.due, end: addDaysBs(i.due, 1),
          title: `Interest due — ${d.bank || ""} ${fmtMoneyShort(i.net)}`,
          desc: `${d.holder} · net of TDS ${fmtNum(i.tds, 2)} · FD ${d.fdNo || ""}`,
          alarm: true
        });
      });
    }
  });
  if (!evs.length) { toast(L3("निर्यात गर्न केही छैन", "Nothing to export"), { type: "error" }); return; }
  downloadText(buildIcs(evs), `fd-manager-${stamp()}.ics`, "text/calendar;charset=utf-8");
  logAudit("export_ics", `${evs.length} events`);
  toast(`📅 ${fmtNum(evs.length)} ${L3("इभेन्ट निर्यात भयो", "events exported")}`, { type: "success" });
}

/* ---------------- bulk renew ---------------- */
function openBulkRenew() {
  const pend = maturityRegister().filter(d => d._pending);
  if (!pend.length) { toast(L3("नवीकरण गर्न बाँकी निक्षेप छैन", "Nothing pending renewal"), { type: "info" }); return; }
  const w = Modal.open(`
    <div class="resolve">
      <div class="quick-banner"><span class="qb-ico">↻</span><div>
        <b>${L3("सबै निर्णय बाँकी एकैचोटि", "Resolve all pending FDs")}</b>
        <p>${toNeDigits(pend.length)} ${L3("निक्षेप · कुल साँवा", "FDs · total principal")} ${fmtMoney(pend.reduce((a, d) => a + d.principal, 0), 0)}</p></div></div>
      <div class="field-row">
        <div class="field"><label>${L3("दर", "Rate")}</label>
          <select id="brRate" class="input">
            <option value="same">${L3("पुरानै दर कायम", "keep each FD's rate")}</option>
            ${[...new Set(pend.map(d => d.rate))].map(r => `<option value="${r}">${fmtNum(r, 2)}% ${L3("सबैलाई", "for all")}</option>`).join("")}
            <option value="add">+0.25% ${L3("थप", "increase")}</option>
          </select></div>
        <div class="field"><label>${L3("अवधि (महिना)", "Tenor (months)")}</label>
          <select id="brTen" class="input"><option value="same">${L3("पुरानै अवधि", "as before")}</option>${[3, 6, 12, 24, 36].map(m => `<option value="${m}">${fmtNum(m)} ${L3("महिना", "months")}</option>`).join("")}</select></div>
      </div>
      <div class="field-row">
        <div class="field"><label>${L3("साँवा", "Principal to roll")}</label>
          <select id="brP" class="input">
            <option value="net">${L3("ब्याज सहित (नेट)", "with net interest")}</option>
            <option value="int">${L3("ब्याज मात्र", "interest only")}</option>
            <option value="same">${L3("साँवा मात्र", "principal only")}</option>
          </select></div>
        <div class="field"><label>${L3("सुरु मिति (वि.सं.)", "Start (BS)")}</label>${bsFieldHtml("brDate", todayKey(), "")}</div>
      </div>
      <div class="bulk-preview" id="brPv"></div>
    </div>`, {
    title: "↻ " + L3("सामूहिक नवीकरण", "Bulk renew"),
    size: "sm", sheet: true,
    footer: `<button class="btn ghost" data-cancel>${t("cancel")}</button><button class="btn primary" id="brGo">✓ ${L3("नवीकरण गर्ने", "Renew all")}</button>`,
    onMount(w2) {
      const brF = wireBsField(w2, "brDate");
      const pv = () => {
        const start = brF.get() || todayBs();
        let total = 0;
        const lines = pend.map(d => {
          const mode = $("#brP", w2).value;
          const net = d._math ? d._math.netMaturity : d.principal;
          const int = d._math ? d._math.netInterest : 0;
          const P = mode === "net" ? net : mode === "int" ? int : d.principal;
          total += P;
          const rateSel = $("#brRate", w2).value;
          const rate = rateSel === "same" ? d.rate : rateSel === "add" ? d.rate + 0.25 : +rateSel;
          const tenSel = $("#brTen", w2).value;
          const months = tenSel === "same" ? Math.max(1, Math.round(monthsDiffBs(parseBsKey(d.startDate), parseBsKey(d.maturityDate)))) : +tenSel;
          return { d, P, rate, months, start };
        });
        $("#brPv", w2).innerHTML = `
          <div class="sum-strip tight"><div><span>${L3("कुल नयाँ साँवा", "New principal")}</span><b>${fmtMoney(total, 0)}</b></div>
          <div><span>${L3("निक्षेप", "FDs")}</span><b>${fmtNum(lines.length)}</b></div></div>
          <div class="br-lines">${lines.map(x => `<div class="br-line"><span>${esc(x.d.holder)} · ${esc(x.d.bank || "—")}</span><b>${fmtMoney(x.P, 0)} @ ${fmtNum(x.rate, 2)}% · ${fmtNum(x.months)}m</b></div>`).join("")}</div>`;
        return lines;
      };
      ["#brRate", "#brTen", "#brP"].forEach(s => { $(s, w2).onchange = pv; });
      pv();
      $("[data-cancel]", w2).onclick = () => Modal.close();
      $("#brGo", w2).onclick = async () => {
        const lines = pv();
        const ok = await confirmDialog({ title: L3("नवीकरण", "Renew"), confirmText: L3("हुन्छ", "Yes"), message: L3(`${toNeDigits(lines.length)} निक्षेप नवीकरण गरिनेछ।`, `${lines.length} FDs will be renewed.`) });
        if (!ok) return;
        const made = [];
        const updatedOlds = new Map();
        const nowIso = new Date().toISOString();
        const nowKey = todayKey();
        const note = L3("सामूहिक नवीकरण", "bulk renewal");
        for (const x of lines) {
          const old = S.deps.find(z => z.id === x.d.id);
          if (!old) continue;
          const mat = maturityFromDuration(x.start, x.months, "months");
          if (!mat) {
            toast(L3("परिपक्वता मिति मान्य दायराबाहिर छ", "Maturity date is outside the supported BS range"), { type: "error" });
            return;
          }
          const nu = safeNormalizeDep({
            holder: old.holder, bank: old.bank, branch: old.branch, rate: x.rate,
            principal: Math.round(x.P), startDate: bsKey(x.start.y, x.start.m, x.start.d),
            maturityDate: bsKey(mat.y, mat.m, mat.d), durationValue: x.months, durationUnit: "months",
            payout: old.payout, compounding: old.compounding, tdsRate: old.tdsRate,
            holderType: old.holderType, certStatus: old.certStatus, certNo: old.certNo, certBs: old.certBs,
            renewalOfId: old.id, notes: note
          }, "Invalid bulk renewal");
          if (!nu) return;
          updatedOlds.set(old.id, {
            ...old, resolution: "renewed", status: "closed", renewalToId: nu.id,
            resolvedBs: nowKey, resolvedAt: nowIso, resolutionNote: note
          });
          made.push(nu);
        }
        await Store.commit([{ type: "deposits.putMany", value: [...made, ...updatedOlds.values()] }]);
        S.deps = [...made, ...S.deps.map(z => updatedOlds.get(z.id) || z)];
        await logAudit("bulk_renew", `${made.length} FDs`);
        Modal.close();
        toast(`↻ ${fmtNum(made.length)} ${L3("नवीकरण भयो", "renewed")}`, { type: "success" });
        render();
      };
    }
  });
  return w;
}

/* ---------------- encrypted backup ---------------- */
async function deriveKey(pass, saltB64) {
  const c = requireSubtleCrypto();
  const cleanSalt = safeBase64(saltB64);
  if (!cleanSalt) throw new Error("Invalid backup salt");
  const salt = Uint8Array.from(atob(cleanSalt), ch => ch.charCodeAt(0));
  const base = await c.subtle.importKey("raw", new TextEncoder().encode(pass), "PBKDF2", false, ["deriveKey"]);
  return c.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: 150000, hash: "SHA-256" },
    base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]
  );
}
// chunked: String.fromCharCode(...bytes) blows the call stack past ~100 KB
const b64 = buf => {
  const bytes = new Uint8Array(buf);
  let out = "";
  for (let i = 0; i < bytes.length; i += 0x8000) out += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(out);
};
const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));

async function encryptedBackup() {
  let c;
  try { c = requireSubtleCrypto(); }
  catch (e) { toast(e.message, { type: "error", duration: 6000 }); return; }
  const pass = await promptDialog({
    title: "🔐 " + L3("इन्क्रिप्टेड ब्याकअप", "Encrypted backup"),
    label: L3("पासवर्ड (कम्तीमा ६ अक्षर)", "Password (6+ characters)"),
    type: "password", confirmText: L3("ब्याकअप", "Backup"),
    hint: L3("यो पासवर्ड बिर्सेपछि ब्याकअप खोल्न सकिँदैन।", "If you forget this password the backup cannot be opened.")
  });
  if (!pass || pass.length < 6) { if (pass) toast(L3("पासवर्ड छोटो छ", "Password too short"), { type: "error" }); return; }
  try {
    const atts = await Store.attachAll().catch(() => []);
    const runs = await Store.kvGet("interestRuns", []).catch(() => []);
    const payload = {
      app: "FD Manager", appVersion: 3, exportedAt: new Date().toISOString(),
      exportedBs: todayKey(), developer: "Santosh Phuyal",
      settings: { lang: S.lang, num: S.num, accent: S.accent, memory: S.memory },
      brand: S.brand || {},
      taxRates: S.taxRates || { ...TAX_DEFAULTS },
      deposits: S.deps, attachments: atts,
      interestRuns: runs,
      calcScenarios: S.calcScenarios || [],
      receipts: S.receipts || [], loans: S.loans || [], rateQuotes: S.rateQuotes || [],
      tdsCerts: S.tdsCerts || [], trash: S.trash || [], aiBench: S.aiBench || null
    };
    const saltB64 = b64(c.getRandomValues(new Uint8Array(16)));
    const iv = c.getRandomValues(new Uint8Array(12));
    const key = await deriveKey(pass, saltB64);
    const ct = await c.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(JSON.stringify(payload)));
    const file = { app: "FD Manager", encrypted: true, v: 1, kdf: "PBKDF2-SHA256-150k", cipher: "AES-GCM-256", salt: saltB64, iv: b64(iv), data: b64(ct) };
    downloadText(JSON.stringify(file), `fd-manager-encrypted-${stamp()}.json`, "application/json");
    const nowIso = new Date().toISOString();
    S.lastExport = nowIso;
    Store.kvSet("lastExport", nowIso).catch(() => {});
    await logAudit("backup_encrypted", `${S.deps.length} deposits`);
    toast("🔐 " + L3("इन्क्रिप्टेड ब्याकअप सुरक्षित भयो", "Encrypted backup saved"), { type: "success" });
  } catch (e) {
    toast("Encryption failed: " + e.message, { type: "error" });
  }
}
async function restoreEncrypted(data, filename) {
  let c;
  try { c = requireSubtleCrypto(); }
  catch (e) { toast(e.message, { type: "error", duration: 6000 }); return; }
  if (!data || typeof data !== "object" || !safeBase64(data.salt) || !safeBase64(data.iv) || !safeBase64(data.data)) {
    toast(L3("अमान्य इन्क्रिप्टेड ब्याकअप फाइल", "Invalid encrypted backup file"), { type: "error" });
    return;
  }
  const pass = await promptDialog({
    title: "🔐 " + L3("इन्क्रिप्टेड ब्याकअप खोल्ने", "Open encrypted backup"),
    label: L3("पासवर्ड", "Password"), type: "password",
    confirmText: L3("खोल्ने", "Open"),
    hint: filename || ""
  });
  if (!pass) return;
  try {
    const key = await deriveKey(pass, data.salt);
    const pt = await c.subtle.decrypt({ name: "AES-GCM", iv: unb64(safeBase64(data.iv)) }, key, unb64(safeBase64(data.data)));
    const payload = JSON.parse(new TextDecoder().decode(pt));
    if (!payload || typeof payload !== "object" || !Array.isArray(payload.deposits)) throw new Error("not an FD Manager backup");
    const scenarioCount = Array.isArray(payload.calcScenarios) ? payload.calcScenarios.length : 0;
    if (!payload.deposits.length && !scenarioCount) throw new Error("no deposits or calculator scenarios found");
    const foundLine = L3(
      `${toNeDigits(payload.deposits.length)} निक्षेप · ${toNeDigits(scenarioCount)} परिदृश्य भेटियो — के गर्ने?`,
      `${payload.deposits.length} deposits · ${scenarioCount} calculator scenarios found — what should happen?`
    );
    const choice = await confirmDialog({
      title: t("restore"), confirmText: t("restore"), message: foundLine,
      extra: `<div class="restore-opts">
        <label class="radio"><input type="radio" name="rmode" value="merge" checked><span><b>Merge</b><small>${LANG === "ne" ? "नयाँ थप्ने, उही ID भएको अद्यावधिक गर्ने" : "Add new, update matching IDs"}</small></span></label>
        <label class="radio"><input type="radio" name="rmode" value="replace"><span><b>Replace</b><small>${LANG === "ne" ? "सबै मेटेर ब्याकअपबाट पुनःस्थापना" : "Erase everything, then restore"}</small></span></label>
      </div>`,
      result: w => ($$('input[name=rmode]', w).find(r => r.checked) || {}).value || "merge"
    });
    if (!choice) return;
    const finalMode = choice === "replace" ? "replace" : "merge";
    S.interestRuns = await Store.kvGet("interestRuns", []).catch(() => S.interestRuns || []);
    const list = payload.deposits.map(normalizeDep);
    const { ops, next } = buildBackupCommit(payload, list, finalMode);
    await Store.commit(ops);
    applyBackupState(next);
    await logAudit("restore_encrypted", `${list.length} deposits (${finalMode})`);
    toast("🔓 " + L3("पुनःस्थापना भयो", "Restored") + " · " + fmtNum(list.length) + " " + t("fdCount") + " · " + fmtNum(Math.min(scenarioCount, 100)) + " " + L3("परिदृश्य", "scenarios"), { type: "success" });
  } catch (e) {
    toast(L3("पासवर्ड मिलेन वा फाइल बिग्रियो", "Wrong password or corrupted file") + ": " + e.message, { type: "error", duration: 5000 });
  }
}

/* ---------------- audit trail with diffs ---------------- */
let AUD = { q: "", type: "all", limit: 200 };
async function renderAuditLog(view) {
  const all = (await Store.auditAll()).reverse();
  const types = [...new Set(all.map(a => a.type))];
  let rows = all;
  if (AUD.type !== "all") rows = rows.filter(r => r.type === AUD.type);
  const q = AUD.q.trim().toLowerCase();
  if (q) rows = rows.filter(r => (r.detail || "").toLowerCase().includes(q) || r.type.includes(q));
  const shown = rows.slice(0, AUD.limit);
  view.innerHTML = `
  <div class="card">
    <div class="card-head"><h3>🕘 ${L3("लेखापरीक्षण लग", "Audit trail")}</h3>
      <div class="row-gap">
        <button class="btn ghost sm" data-au="csv">⤓ ${t("csv")}</button>
        <button class="btn ghost sm" data-au="pdf">⎙ ${t("pdf")}</button>
      </div></div>
    <div class="toolbar">
      <div class="search-wrap"><span class="search-ico">⌕</span>
        <input id="auQ" class="search" placeholder="${L3("खोज्नुहोस्…", "Search…")}" value="${esc(AUD.q)}"></div>
      <select class="select sm" id="auType"><option value="all">${t("all")}</option>${types.map(tp => `<option ${AUD.type === tp ? "selected" : ""}>${esc(tp)}</option>`).join("")}</select>
    </div>
    <div class="sum-strip tight">
      <div><span>${L3("जम्मा", "Entries")}</span><b>${fmtNum(all.length)}</b></div>
      <div><span>${L3("देखाइएको", "Shown")}</span><b>${fmtNum(shown.length)}</b></div>
      <div><span>${L3("प्रकार", "Types")}</span><b>${fmtNum(types.length)}</b></div>
    </div>
    <div class="audit-list">
      ${shown.length ? shown.map(r => {
        const d = r.diff || [];
        return `<div class="aud-row">
          <div class="aud-ico">${({ add: "＋", edit: "✎", delete: "🗑", bulk_delete: "🗑", bulk_edit: "✎", restore: "⤒", backup: "⤓", export_csv: "⤓", export_xlsx: "⤓", print_list: "⎙", smart_add: "✨", pin: "🔒", trash: "🗑", undelete: "↺", receipt_add: "₨", receipt_delete: "🗑", loan_add: "🏦", loan_close: "✓", rate_quote: "⚑", bulk_renew: "↻", backup_encrypted: "🔐", restore_encrypted: "🔓", ladder_create: "▦", tds_cert: "📄", settlement: "✓", renew: "↻" }[r.type] || "•")}</div>
          <div class="aud-main">
            <div class="aud-top"><b>${esc(r.type.replace(/_/g, " "))}</b><span>${esc(r.detail || "")}</span></div>
            ${d.length ? `<div class="aud-diff">${d.slice(0, 6).map(x => `<div class="df"><i>${esc(x.field)}</i><s>${esc(x.from == null ? "—" : x.from)}</s><b>${esc(x.to == null ? "—" : x.to)}</b></div>`).join("")}${d.length > 6 ? `<small>+${d.length - 6}</small>` : ""}</div>` : ""}
          </div>
          <small class="aud-when">${r.bs ? bsShort(parseBsKey(r.bs)) : ""}<br>${new Date(r.ts).toTimeString().slice(0, 5)}</small>
        </div>`;
      }).join("") : `<p class="muted pad center">—</p>`}
    </div>
    ${rows.length > shown.length ? `<div class="btn-grid"><button class="btn ghost" data-au="more">${L3("थप देखाउने", "Show more")}</button></div>` : ""}
  </div>`;
  const qEl = $("#auQ", view);
  if (qEl) qEl.oninput = debounce(e => { AUD.q = e.target.value; render(); }, 250);
  if ($("#auType", view)) $("#auType", view).onchange = e => { AUD.type = e.target.value; render(); };
  $$("[data-au]", view).forEach(b => b.onclick = () => {
    const a = b.dataset.au;
    if (a === "more") { AUD.limit += 200; return render(); }
    if (a === "csv") {
      const out = [["Timestamp", "BS date", "Type", "Detail", "Field changes"]];
      rows.forEach(r => out.push([r.ts, r.bs, r.type, r.detail || "", (r.diff || []).map(x => `${x.field}: ${x.from} → ${x.to}`).join("; ")]));
      downloadCsvText(toCSV(out), `fd-audit-trail-${stamp()}.csv`);
      return toast(t("csv") + " ⤓", { type: "success" });
    }
    if (a === "pdf") {
      printHtml("Audit trail", `<h1>Audit trail</h1>
        <p class="sub">${fmtNum(rows.length)} entries · ${formatBs(todayBs().y, todayBs().m, todayBs().d, "long")}</p>
        <table class="pt"><thead><tr><th style="width:14%">When</th><th style="width:18%">Action</th><th>Detail</th><th style="width:26%">Changes</th></tr></thead>
        <tbody>${rows.slice(0, 400).map(r => `<tr><td>${esc(r.bs || "")}<br><small>${esc(new Date(r.ts).toTimeString().slice(0, 5))}</small></td><td>${esc(r.type)}</td><td>${esc(r.detail || "")}</td><td><small>${(r.diff || []).map(x => `${esc(x.field)}: ${esc(String(x.from))} → ${esc(String(x.to))}`).join("<br>")}</small></td></tr>`).join("")}</tbody></table>
        <div class="sign-row"><div>Prepared by ${esc(orgName())}</div><div>Audited by</div></div>`, { wide: true });
    }
  });
}

/* ---------------- dashboard audit strip ---------------- */
function auditStripHtml() {
  if (!S.deps.length) return "";
  const R = reconciliation();
  const V = settlementVariance().filter(r => Math.abs(r._diff) > 1);
  const certs = TdsCerts().length ? 0 : 1;
  const binN = (S.trash || []).length;
  const chips = [];
  if (R.missingN) chips.push({ k: "reconcile", cls: "lv-red", n: R.missingN, l: L3("ब्याज नआएको", "interest missing"), amt: R.missingAmt });
  if (R.shortN) chips.push({ k: "reconcile", cls: "lv-blue", n: R.shortN, l: L3("कम आएको", "short credits"), amt: R.shortAmt });
  if (V.length) chips.push({ k: "variance", cls: "lv-blink", n: V.length, l: L3("भुक्तानी फरक", "settlement variance"), amt: Math.abs(V.reduce((a, r) => a + r._diff, 0)) });
  const certPend = certRegister().filter(d => d.certStatus === "notYet" && d._tds > 0);
  const certOver = typeof overdueCertificates === "function" ? overdueCertificates() : [];
  if (certOver.length) {
    chips.push({ k: "certs", cls: "lv-red", n: certOver.length, l: L3("प्रमाणपत्र ढिलो", "certificates overdue"), amt: certOver.reduce((a, r) => a + r.tds, 0) });
  } else if (certPend.length) {
    chips.push({ k: "certs", cls: "lv-blue", n: certPend.length, l: L3("प्रमाणपत्र बाँकी", "certificates pending"), amt: certPend.reduce((a, d) => a + d._tds, 0) });
  }
  if (certs) chips.push({ k: "tds", cls: "lv-blue", n: 0, l: L3("टीडीएस मिलान बाँकी", "TDS not reconciled"), amt: 0 });
  if (binN) chips.push({ k: "trash", cls: "more", n: binN, l: L3("रद्दीमा", "in bin"), amt: 0 });
  if (!chips.length) return "";
  return `<div class="alert-strip">${chips.map(c => `
    <button class="alert-chip ${c.cls}" data-aud-go="${c.k}">
      <span class="ac-dot"></span>${c.n ? `<b>${toNeDigits(c.n)}</b>` : ""}<span>${c.l}</span>
      ${c.amt ? `<small>${fmtMoneyShort(c.amt)}</small>` : ""}
    </button>`).join("")}</div>`;
}
function wireAuditStrip(root) {
  $$("[data-aud-go]", root).forEach(b => b.onclick = () => go(b.dataset.audGo));
}

/* ---------------- institution rename ---------------- */
function openBankRename() {
  const banks = [...new Set(enriched().map(d => d.bank).filter(Boolean))].sort();
  if (!banks.length) { toast(L3("बैंक छैन", "No institutions"), { type: "error" }); return; }
  Modal.open(`
    <div class="resolve">
      <div class="field"><label>${L3("पुरानो नाम", "Current name")}</label>
        <select id="bnFrom" class="input">${banks.map(b => `<option>${esc(b)}</option>`).join("")}</select></div>
      <div class="field"><label>${L3("नयाँ नाम", "New name")}</label>
        <input id="bnTo" class="input" list="bnList" placeholder="Nepal Investment Mega Bank">
        <datalist id="bnList">${BANKS.map(b => `<option value="${esc(b)}">`).join("")}</datalist></div>
      <div class="sum-strip tight" id="bnSum"></div>
      <p class="hint">${L3("मर्जर वा नाम परिवर्तन भएमा सबै निक्षेपको बैंक नाम एकैचोटि बदलिन्छ — प्रत्येक निक्षेपको परिवर्तन लेखापरीक्षण लगमा अभिलेख हुन्छ।", "When a bank merges or is renamed, every FD is updated at once and each change is written to the audit trail.")}</p>
    </div>`, {
    title: "🏦 " + L3("बैंक नाम परिवर्तन", "Rename institution"),
    size: "sm", sheet: true,
    footer: `<button class="btn ghost" data-cancel>${t("cancel")}</button><button class="btn primary" id="bnGo">✓ ${L3("बदल्ने", "Rename")}</button>`,
    onMount(w) {
      const sum = () => {
        const from = $("#bnFrom", w).value;
        const list = S.deps.filter(d => d.bank === from);
        $("#bnSum", w).innerHTML = `<div><span>${L3("प्रभावित निक्षेप", "FDs affected")}</span><b>${fmtNum(list.length)}</b></div>
          <div><span>${L3("कुल साँवा", "Principal")}</span><b>${fmtMoneyShort(list.reduce((a, d) => a + d.principal, 0))}</b></div>`;
        $("#bnTo", w).value = $("#bnTo", w).value || from;
      };
      $("#bnFrom", w).onchange = sum; sum();
      $("[data-cancel]", w).onclick = () => Modal.close();
      $("#bnGo", w).onclick = async () => {
        const from = $("#bnFrom", w).value, to = $("#bnTo", w).value.trim();
        if (!to || to === from) { toast(L3("नयाँ नाम हाल्नुहोस्", "Enter a new name"), { type: "error" }); return; }
        const affected = S.deps.filter(d => d.bank === from);
        affected.forEach(d => {
          const before = { ...d };
          d.bank = to; d.updatedAt = new Date().toISOString();
          logAudit("edit", `${d.holder} · institution renamed`, depDiff(before, d));
        });
        S.loans = Loans().map(l => l.bank === from ? { ...l, bank: to } : l);
        S.rateQuotes = Quotes().map(q => q.bank === from ? { ...q, bank: to } : q);
        S.tdsCerts = TdsCerts().map(c => c.bank === from ? { ...c, bank: to } : c);
        await Store.commit([
          { type: "deposits.putMany", value: affected },
          { type: "kv.set", key: "loans", value: S.loans },
          { type: "kv.set", key: "rateQuotes", value: S.rateQuotes },
          { type: "kv.set", key: "tdsCerts", value: S.tdsCerts }
        ]);
        await logAudit("bank_rename", `${from} → ${to} (${affected.length})`);
        Modal.close(); toast(`✓ ${fmtNum(affected.length)} ${L3("अद्यावधिक", "updated")}`, { type: "success" });
        render();
      };
    }
  });
}

/* ---------------- organisation profile (branding) ---------------- */
function renderBrandCard() {
  const b = S.brand || {};
  // only data: image URLs are allowed — a restored backup could carry anything else
  const logo = safeDataImageUrl(b.logo);
  return `<section class="card">
    <div class="card-head"><h3>🏢 ${L3("संस्थाको प्रोफाइल", "Organisation profile")}</h3>
      <span class="chip soft">${L3("PDF / Excel मा देखिन्छ", "shows on PDF & Excel")}</span></div>
    <p class="hint pad-x">${L3("यहाँ भरेको नाम, ठेगाना र लोगो सबै निर्यात र प्रिन्टमा लेटरहेडको रूपमा देखिन्छ।", "The name, address and logo below appear as a letterhead on every export and printout.")}</p>
    <div class="brand-form">
      <div class="brand-logo-box">
        <div class="brand-logo" id="blPrev">${logo ? `<img src="${esc(logo)}" alt="">` : `<span>${esc((b.name || "FD").slice(0, 2).toUpperCase())}</span>`}</div>
        <input type="file" id="blFile" accept="image/*" hidden>
        <button class="btn ghost sm" id="blPick">📷 ${L3("लोगो", "Logo")}</button>
        ${logo ? `<button class="btn ghost sm" id="blClear">✕</button>` : ""}
      </div>
      <div class="brand-fields">
        <div class="field"><label>${L3("नाम", "Name")}</label><input id="bfName" class="input" value="${esc(b.name || "")}" placeholder="PTCN Pvt. Ltd."></div>
        <div class="field"><label>${L3("ठेगाना", "Address")}</label><input id="bfAddr" class="input" value="${esc(b.address || "")}" placeholder="Kamaladi, Kathmandu"></div>
        <div class="field-row">
          <div class="field"><label>${L3("प्यान / दर्ता नं.", "PAN / Reg. no.")}</label><input id="bfPan" class="input" value="${esc(b.pan || "")}"></div>
          <div class="field"><label>${L3("निक्षेप नं. अगाडिको अक्षर", "FD no. prefix")}</label><input id="bfPrefix" class="input" value="${esc(b.fdPrefix || "")}" placeholder="PTCN"></div>
        </div>
        <button class="btn primary sm" id="bfSave">✓ ${t("save")}</button>
      </div>
    </div>
  </section>`;
}
function wireBrandCard(view) {
  const pick = $("#blPick", view), file = $("#blFile", view);
  if (!pick) return;
  pick.onclick = () => file.click();
  file.onchange = () => {
    const f = file.files && file.files[0];
    if (!f) return;
    if (f.size > 400 * 1024) { toast(L3("लोगो ४००KB भन्दा सानो हुनुपर्छ", "Logo must be under 400 KB"), { type: "error" }); return; }
    const rd = new FileReader();
    rd.onload = () => { S.brand = sanitizeBrand({ ...(S.brand || {}), logo: rd.result }); saveBrand(); render(); };
    rd.readAsDataURL(f);
  };
  if ($("#blClear", view)) $("#blClear", view).onclick = () => { S.brand = { ...(S.brand || {}), logo: "" }; saveBrand(); render(); };
  $("#bfSave", view).onclick = async () => {
    S.brand = sanitizeBrand({
      ...(S.brand || {}),
      name: $("#bfName", view).value.trim(), address: $("#bfAddr", view).value.trim(),
      pan: $("#bfPan", view).value.trim(), fdPrefix: $("#bfPrefix", view).value.trim()
    });
    await saveBrand(); await logAudit("brand", S.brand.name || "-");
    toast("✓ " + t("saved"), { type: "success" }); render();
  };
}

/* ===========================================================
   Depositor type · TDS certificate status (v1.4.1)
   =========================================================== */

const CERT_STATES = {
  obtained:      { cls: "chip-green", ne: "प्राप्त", en: "obtained",  ico: "📄" },
  notApplicable: { cls: "soft",       ne: "आवश्यक छैन", en: "not applicable", ico: "—" },
  notYet:        { cls: "chip-amber", ne: "बाँकी", en: "not received yet", ico: "…" }
};
function certState(dep) {
  const k = dep && CERT_STATES[dep.certStatus] ? dep.certStatus : "notYet";
  return { key: k, ...CERT_STATES[k] };
}
function certBadge(dep) {
  const c = certState(dep);
  const label = LANG === "ne" ? c.ne : c.en;
  return `<span class="chip ${c.cls}" title="${LANG === "ne" ? "टीडीएस प्रमाणपत्र" : "TDS certificate"}">${c.ico} ${label}</span>`;
}
/** every FD with its certificate state, for the register */
function certRegister() {
  return enriched()
    .filter(d => d._status !== "closed" || d.resolution)
    .map(d => {
      const tds = d._math ? d._math.tds : 0;
      return { ...d, _tds: tds, _state: certState(d) };
    })
    .sort((a, b) => (a.certStatus === "notYet" ? -1 : 0) - (b.certStatus === "notYet" ? -1 : 0) || (b.principal - a.principal));
}

/** push the configured rates onto existing deposits (only where it changes something) */
async function applyTaxRatesDialog() {
  const r = taxRates();
  const targets = S.deps.filter(d => {
    const want = taxRateFor(d.holderType);
    return d.tdsRate == null || +d.tdsRate !== want;
  });
  const ok = await confirmDialog({
    title: L3("कर दर लागू गर्ने", "Apply tax rates"),
    confirmText: t("save"),
    message: L3(
      `व्यक्ति ${fmtNum(r.individual, 2)}% · संस्था ${fmtNum(r.organization, 2)}% — ${toNeDigits(targets.length)} निक्षेपको टीडीएस दर अद्यावधिक हुनेछ।`,
      `Individual ${fmtNum(r.individual, 2)}% · organisation ${fmtNum(r.organization, 2)}% — ${targets.length} FDs will have their TDS rate updated.`
    ),
    extra: targets.length ? `<div class="bulk-list">${targets.slice(0, 12).map(d => `<div class="mini-row"><b>${esc(d.holder)}</b><span>${esc(d.bank || "—")} · ${fmtNum(d.tdsRate != null ? d.tdsRate : 0, 2)}% → ${fmtNum(taxRateFor(d.holderType), 2)}%</span></div>`).join("")}${targets.length > 12 ? `<div class="mini-row"><b>+${targets.length - 12}</b></div>` : ""}</div>` : ""
  });
  if (!ok || !targets.length) return;
  const updated = targets.map(d => {
    const before = { ...d };
    d.tdsRate = taxRateFor(d.holderType);
    d.updatedAt = new Date().toISOString();
    logAudit("edit", `${d.holder} · TDS rate`, depDiff(before, d));
    return d;
  });
  await Store.putMany(updated);
  await logAudit("tax_apply", `${updated.length} FDs`);
  toast(`✓ ${fmtNum(updated.length)} ${t("updated")}`, { type: "success" });
  render();
}

/* ---------------- certificate register view ---------------- */
const CR = { filter: "all", bank: "" };
function renderCerts(view) {
  const all = certRegister();
  let rows = all;
  if (CR.filter !== "all") rows = rows.filter(d => d.certStatus === CR.filter);
  if (CR.bank) rows = rows.filter(d => d.bank === CR.bank);
  const banks = [...new Set(all.map(d => d.bank).filter(Boolean))].sort();
  const got = all.filter(d => d.certStatus === "obtained");
  const pend = all.filter(d => d.certStatus === "notYet");
  const na = all.filter(d => d.certStatus === "notApplicable");
  view.innerHTML = `
  <div class="grid stats">
    ${statCard({ label: L3("प्रमाणपत्र प्राप्त", "Obtained"), value: fmtNum(got.length), sub: `${L3("टीडीएस", "TDS")} ${fmtMoneyShort(got.reduce((a, d) => a + d._tds, 0))}`, icon: "📄", tone: "tone-green" })}
    ${statCard({ label: L3("बाँकी", "Still to collect"), value: fmtNum(pend.length), sub: `${L3("टीडीएस", "TDS")} ${fmtMoneyShort(pend.reduce((a, d) => a + d._tds, 0))}`, icon: "…", tone: "tone-amber" })}
    ${statCard({ label: L3("आवश्यक छैन", "Not applicable"), value: fmtNum(na.length), sub: L3("जस्तै: कर छुट", "e.g. exempt"), icon: "—" })}
    ${statCard({ label: L3("कुल टीडीएस", "Total TDS"), value: fmtMoneyShort(all.reduce((a, d) => a + d._tds, 0)), sub: `${fmtNum(all.length)} ${L3("निक्षेप", "FDs")}`, icon: "%" })}
  </div>

  <div class="card">
    <div class="card-head"><h3>📄 ${L3("प्रमाणपत्र अवस्था", "Certificate register")}</h3>
      <div class="row-gap">
        <button class="btn ghost sm" data-cr="csv">⤓ ${t("csv")}</button>
        <button class="btn ghost sm" data-cr="bulk">✎ ${L3("अवस्था सेट", "Set status")}</button>
        <button class="btn ghost sm" data-cr="edit">${t("bulkEdit")}</button>
      </div></div>
    <div class="mat-tools">
      <div class="chips-row" style="padding:0">
        ${[["all", t("all")], ["notYet", L3("बाँकी", "Pending")], ["obtained", L3("प्राप्त", "Obtained")], ["notApplicable", L3("लागू हुँदैन", "N/A")]]
          .map(([k, l]) => `<button class="pill ${CR.filter === k ? "on" : ""}" data-crf="${k}">${l}</button>`).join("")}
      </div>
      ${banks.length ? `<select class="select sm" id="crBank"><option value="">${t("institution")}: ${t("all")}</option>${banks.map(b => `<option ${CR.bank === b ? "selected" : ""}>${esc(b)}</option>`).join("")}</select>` : ""}
    </div>
    <div class="dep-list">
      ${rows.length ? rows.map(d => `
        <div class="dep-row cert-row" data-open="${esc(d.id)}">
          <label class="cbx" data-stop><input type="checkbox" data-csel="${esc(d.id)}" ${S.sel.has(d.id) ? "checked" : ""}><span></span></label>
          <div class="dep-main">
            <div class="dep-title">${esc(d.holder)} ${certBadge(d)}</div>
            <div class="dep-sub">${esc(d.bank || "—")}${d.fdNo ? " · #" + esc(d.fdNo) : ""}${d.certNo ? " · " + esc(d.certNo) : ""}</div>
            <div class="dep-meta">
              <span>${fmtMoney(d.principal, 0)}</span><span class="sep">·</span>
              <span>${d.holderType === "organization" ? L3("संस्था", "organisation") : L3("व्यक्ति", "individual")}</span><span class="sep">·</span>
              <span>${L3("टीडीएस", "TDS")} ${fmtNum(d._tdsRate, 2)}%</span>
              ${d.certBs ? `<span class="sep">·</span><span>${bsShort(parseBsKey(d.certBs))}</span>` : ""}
            </div>
          </div>
          <div class="dep-right">
            <div class="dep-amt">${fmtMoneyShort(d._tds)}</div>
            <div class="cert-quick" data-stop>
              ${["notYet", "obtained", "notApplicable"].map(k => `<button class="mini-chip ${d.certStatus === k ? "on" : ""}" data-cs="${esc(d.id)}|${k}" title="${esc(CERT_STATES[k].ne)}">${CERT_STATES[k].ico}</button>`).join("")}
            </div>
          </div>
        </div>`).join("") : `<p class="muted pad center">${t("noResults")}</p>`}
    </div>
  </div>
  <p class="note-line pad-x">${L3("प्रत्येक निक्षेपमा 📄 बाट अवस्था एकै थिचाइमा बदल्न सकिन्छ। बैंकले वर्षान्तमा दिने टीडीएस प्रमाणपत्र प्राप्त भएपछि यहाँ अद्यावधिक गर्नुहोस् — मिलान तथा लेखापरीक्षणका लागि आवश्यक पर्छ।",
    "Tap the chips on any row to change its state in one click. Keep this up to date as banks issue their year-end TDS certificates — it feeds the reconciliation and the audit trail.")}</p>`;

  $$("[data-crf]", view).forEach(b => b.onclick = () => { CR.filter = b.dataset.crf; render(); });
  if ($("#crBank", view)) $("#crBank", view).onchange = e => { CR.bank = e.target.value; render(); };
  $$("[data-stop]", view).forEach(el => el.onclick = e => e.stopPropagation());
  $$("[data-cs]", view).forEach(b => b.onclick = async e => {
    e.stopPropagation();
    const [id, k] = b.dataset.cs.split("|");
    const d = S.deps.find(x => x.id === id);
    if (!d) return;
    const before = { ...d };
    const updated = { ...d, certStatus: k, certBs: k === "obtained" && !d.certBs ? todayKey() : d.certBs, updatedAt: new Date().toISOString() };
    await Store.put(updated);
    Object.assign(d, updated);
    await logAudit("cert_status", `${updated.holder} · ${k}`, depDiff(before, updated));
    render();
  });
  $$("[data-open]", view).forEach(r => r.onclick = () => openDepositView(r.dataset.open));
  $$("[data-csel]", view).forEach(c => c.onchange = () => {
    if (c.checked) S.sel.add(c.dataset.csel); else S.sel.delete(c.dataset.csel);
  });
  $$("[data-cr]", view).forEach(b => b.onclick = async () => {
    if (b.dataset.cr === "edit") { openBulkEdit(); return; }
    if (b.dataset.cr === "csv") {
      const out = [["Holder", "Type", "Bank", "FD No", "Principal", "TDS %", "TDS amount", "Certificate", "Cert no", "Cert date (BS)"]];
      rows.forEach(d => out.push([d.holder, d.holderType, d.bank, d.fdNo, d.principal, d._tdsRate, +d._tds.toFixed(2), d.certStatus, d.certNo || "", d.certBs || ""]));
      downloadCsvText(toCSV(out), `fd-tds-certificates-${stamp()}.csv`);
      logAudit("export_csv", "certificate register");
      return toast(t("csv") + " ⤓", { type: "success" });
    }
    // bulk set for ticked rows
    const ids = $$("[data-csel]", view).filter(c => c.checked).map(c => c.dataset.csel);
    if (!ids.length) { toast(L3("पहिले निक्षेप छान्नुहोस्", "Tick some deposits first"), { type: "error" }); return; }
    const w = Modal.open(`
      <div class="resolve">
        <div class="field"><label>${L3("प्रमाणपत्र अवस्था", "Certificate status")}</label>
          <select id="cbsVal" class="input">${Object.entries(CERT_STATES).map(([k, v]) => `<option value="${k}">${v.ico} ${LANG === "ne" ? v.ne : v.en}</option>`).join("")}</select></div>
        <div class="field"><label>${L3("प्रमाणपत्र नं. (वैकल्पिक)", "Certificate no. (optional)")}</label><input id="cbsNo" class="input" placeholder="TDS/2083/0142"></div>
        <div class="field"><label>${L3("प्राप्त मिति (वि.सं.)", "Received on (BS)")}</label>${bsFieldHtml("cbsDate", todayKey(), "")}</div>
        <p class="hint">${L3(`${toNeDigits(ids.length)} निक्षेपमा लागू हुनेछ।`, `Applies to ${ids.length} deposits.`)}</p>
      </div>`, {
      title: L3("प्रमाणपत्र अवस्था सेट", "Set certificate status"), size: "sm", sheet: true,
      footer: `<button class="btn ghost" data-cancel>${t("cancel")}</button><button class="btn primary" id="cbsGo">✓ ${t("save")}</button>`,
      onMount(w2) {
        const cbsF = wireBsField(w2, "cbsDate");
        $("[data-cancel]", w2).onclick = () => Modal.close();
        $("#cbsGo", w2).onclick = async () => {
          const val = $("#cbsVal", w2).value;
          const no = $("#cbsNo", w2).value.trim();
          const dbs = bsFieldKey(cbsF);
          const changed = [];
          S.deps.forEach(d => {
            if (!ids.includes(d.id)) return;
            const before = { ...d };
            d.certStatus = val;
            if (no) d.certNo = no;
            if (val === "obtained") d.certBs = dbs;
            d.updatedAt = new Date().toISOString();
            logAudit("cert_status", `${d.holder} · ${val}`, depDiff(before, d));
            changed.push(d);
          });
          await Store.putMany(changed);
          await logAudit("cert_bulk", `${changed.length} FDs → ${val}`);
          Modal.close(); toast(`✓ ${fmtNum(changed.length)} ${t("updated")}`, { type: "success" }); render();
        };
      }
    });
  });
}

/* ===========================================================
   v1.4.2 — payout calendar, cashflow analysis, certificate
   collection alerts, and full CRUD on receipts & loans.
   =========================================================== */

/* ---------------- small shared helpers ---------------- */
function bsMonthName(m, short) {
  if (LANG === "ne") return short ? BS_MONTHS_NE[m - 1].slice(0, 4) : BS_MONTHS_NE[m - 1];
  return short ? BS_MONTHS_SHORT_EN[m - 1] : BS_MONTHS_EN[m - 1];
}

/* ---------------- deposits that actually pay interest out ---------------- */
function payingDeps() {
  return enriched().filter(d => d._status !== "closed" || d.resolution || d._mat);
}
function isPeriodic(dep) { return !!PAYOUT_MONTHS[dep.payout]; }

/**
 * Every scheduled interest credit of one FD, with the BS + AD dates, the gross
 * interest, the TDS and the net the bank actually pays. `reconcileDep` supplies
 * the paid / missing / future status and the matched receipt.
 */
function payoutSchedule(dep, opts) {
  const withReceipts = !(opts && opts.receipts === false);
  const rec = withReceipts ? reconcileDep(dep, Receipts()) : null;
  const rows = rec ? rec.rows : expectedInstallments(dep).map(i => ({ ...i, status: "future", duePast: false, receipt: null }));
  return rows.map(r => {
    const t = parseBsKey(r.key) || r.due;
    const ad = bsToAd(t.y, t.m, t.d);
    return {
      ...r, _bs: t, _ad: ad,
      monthKey: `${t.y}-${String(t.m).padStart(2, "0")}`,
      fy: fyStartYear(t),
      monthLabel: bsMonthName(t.m),
      adLabel: ad ? formatAd(ad) : ""
    };
  });
}

/**
 * Interest still to be received for the *current* quarter (or current month for
 * monthly payers). Anything already scheduled before the current period started
 * counts as paid by the bank — exactly how Nepali banks settle quarter interest.
 */
function currentPeriodPayouts(d) {
  const today = todayBs();
  if (!isPeriodic(d) || !d._mat) return [];
  if (d._status === "closed" && !d.resolution) return [];
  const startP = parseBsKey(d.startDate);
  if (!startP) return [];
  const curStart = d.payout === "monthly"
    ? { y: today.y, m: today.m, d: 1 }
    : (d.payout === "quarterly" ? fyQuarter(today).from
      : (d.payout === "halfYearly" ? fyHalf(today).from : fyRange(today).from));
  const curEnd = d.payout === "monthly" ? bsMonthEnd(today.y, today.m)
    : (d.payout === "quarterly" ? fyQuarter(today).to
      : (d.payout === "halfYearly" ? fyHalf(today).to : fyRange(today).to));
  return expectedInstallments(d).filter(i => {
    if (diffDaysJs(curStart, i.due) < 0) return false;    // already paid out earlier
    if (diffDaysJs(curEnd, i.due) > 0) return false;      // later period
    return true;
  }).map(i => ({ ...i, periodFrom: curStart, periodTo: curEnd, current: true }));
}

/** nearest upcoming (or late) payout of the current period, monthly payers included */
function nextPayout(list) {
  const today = todayBs();
  const deps = (list || enriched()).filter(d => d._mat && (d._status !== "closed" || d.resolution));
  const cands = [];
  deps.forEach(d => {
    if (!isPeriodic(d)) return;                     // maturity interest is not a payout
    let rows = currentPeriodPayouts(d);
    if (!rows.length) return;                       // nothing due in this period
    rows.forEach(row => {
      if (!row || !row.due) return;
      const gap = diffDaysJs(today, row.due);          // + = days remaining
      if (gap < -45) return;                        // long gone, ignore
      cands.push({ dep: d, row, gap, rank: gap < 0 ? 0 : 1, late: gap < 0 });
    });
  });
  if (!cands.length) return null;
  cands.sort((a, b) => a.rank - b.rank || Math.abs(a.gap) - Math.abs(b.gap));
  const best = cands[0];
  const t = parseBsKey(best.row.key) || best.row.due;
  const ad = bsToAd(t.y, t.m, t.d);
  return { ...best, bs: t, ad, others: cands.length - 1 };
}

/** all current-period payouts across the book (for the card + dashboard roll-up) */
function currentPeriodRows() {
  const out = [];
  enriched().forEach(d => currentPeriodPayouts(d).forEach(r => out.push({ dep: d, row: r })));
  out.sort((a, b) => diffDaysJs(b.row.due, a.row.due));
  return out;
}

/** monthly accrual of one FD — the interest posted each month, paid at quarter end */
function monthlyAccrual(d) {
  const s = parseBsKey(d.startDate), m = parseBsKey(d.maturityDate);
  if (!s || !m) return [];
  const out = [];
  let cur = { y: s.y, m: s.m, d: 1 };
  for (let k = 0; k < 400; k++) {
    if (diffDaysJs(m, cur) > 0) break;      // cur is past m

    // half-open month segments [first of month, first of next month) so the
    // per-month day counts add up exactly to the life of the FD
    const nextStart = (() => { const n = addMonthsBs(cur, 1, 1); return { y: n.y, m: n.m, d: 1 }; })();
    // stop === m means "these are the last days of the FD", so trim the month
    const stop = nextStart.y === m.y && nextStart.m === m.m && nextStart.d === m.d ? m
      : (diffDaysJs(m, nextStart) > 0 ? m : nextStart);   // maturity falls inside this month
    const lastDay = (stop.y === m.y && stop.m === m.m && stop.d === m.d) ? m
      : (() => { const p = addDaysBs(stop, -1); return { y: p.y, m: p.m, d: p.d }; })();
    const a = accrueBetween(d, cur, stop);
    const q = fyQuarter(cur);
    out.push({
      y: cur.y, m: cur.m, from: { ...cur }, to: lastDay, stop,
      ...a, q: q.q, fy: q.ys,
      due: (() => { const inst = expectedInstallments(d).find(i => diffDaysJs(cur, i.due) >= 0); return inst ? inst.due : null; })(),
      future: diffDaysJs(todayBs(), cur) > 0
    });
    const nxt = addMonthsBs(cur, 1, 1);
    cur = { y: nxt.y, m: nxt.m, d: 1 };
    if (k > 360) break;
  }
  return out;
}

/** quarterly accrual of one FD — label, span in BS, gross/tds/net */
function quarterlyAccrual(d) {
  return expectedInstallments(d).map(i => {
    const q = fyQuarter(i.due);
    return {
      key: i.key, due: i.due, from: q.from, to: q.to, label: `Q${q.q}`,
      fy: q.ys, gross: i.gross, tds: i.tds, net: i.net,
      paid: diffDaysJs(q.to, todayBs()) > 0,
      current: q.q === fyQuarter(todayBs()).q && q.ys === fyQuarter(todayBs()).ys
    };
  });
}

function nextPayoutCard() {
  const n = nextPayout();
  const q = fyQuarter(todayBs());
  const periodLbl = L3(`Q${toNeDigits(q.q)} · ${fyLabel(q.ys)} · ${spanLabel(q.from, q.to)}`, `Q${q.q} · ${fyLabel(q.ys)} · ${spanLabel(q.from, q.to, "en")}`);
  if (!n) {
    const anyPeriodic = enriched().some(d => isPeriodic(d) && d._status === "active");
    return `<section class="card np-card np-empty">
      <div class="card-head"><h3>₨ ${L3("यो त्रैमासको ब्याज", "Interest — current quarter")}</h3>
        <span class="chip soft">${periodLbl}</span></div>
      <p class="muted pad">${anyPeriodic
        ? L3("यो त्रैमासमा कुनै भुक्तानी बाँकी छैन — अघिल्लो त्रैमासको ब्याज बैंकले भुक्तानी गरिसकेको मानिएको छ।", "Nothing left to receive this quarter — last quarter's interest is treated as already paid by the bank.")
        : L3("मासिक वा त्रैमासिक ब्याज भुक्तानी भएको निक्षेप थप्नुहोस्।", "Add an FD with monthly or quarterly payout to track interest here.")}</p>
    </section>`;
  }
  const d = n.dep, r = n.row;
  const days = n.gap;
  const when = n.late
    ? L3(`${toNeDigits(Math.abs(days))} दिन ढिलो`, `${Math.abs(days)} days late`)
    : days === 0 ? L3("आज", "today") : L3(`${toNeDigits(days)} दिनबाँकी`, `in ${days} days`);
  const tone = n.late ? "tone-rose" : days <= 7 ? "tone-amber" : "tone-green";
  const stateChip = `<span class="chip chip-green"><i></i>${L3("अपेक्षित", "expected")}</span>`;
  return `<section class="card np-card ${tone}">
    <div class="card-head"><h3>₨ ${L3("अर्को ब्याज भुक्तानी", "Next interest payout")}</h3>
      <div class="row-gap">${stateChip}<button class="link" data-act="recon">${L3("मिलान", "reconcile")} →</button></div></div>
    <p class="np-period">${periodLbl} ${L3("को बाँकी ब्याज — अघिल्ला त्रैमास भुक्तानी भइसकेको।", "— what is still to come; earlier quarters are already paid.")}</p>
    <div class="np-body">
      <div class="np-date">
        <b>${toNeDigits(n.bs.d)}</b><span>${bsMonthName(n.bs.m)}</span><i>${toNeDigits(n.bs.y)}</i>
      </div>
      <div class="np-main">
        <div class="np-amount">${fmtMoney(r.net, 2)}</div>
        <div class="np-meta">${L3("कुल ब्याज", "gross")} ${fmtMoney(r.gross, 0)} · ${L3("टीडीएस", "TDS")} ${fmtMoney(r.tds, 0)} · ${toNeDigits(r.days || 0)} ${L3("दिन", "days")}</div>
        <div class="np-who"><b>${esc(d.holder)}</b> · ${esc(d.bank || "—")}${d.fdNo ? " · #" + esc(d.fdNo) : ""}</div>
        <div class="np-sub">${t(d.payout === "onMaturity" ? "atEnd" : d.payout)} · ${fmtNum(d.principal, 0)} @ ${fmtNum(d.rate, 2)}% · <b class="${n.late ? "rose" : ""}">${when}</b></div>
      </div>
      <div class="np-side">
        <div><span>${L3("वि.सं.", "BS")}</span><b>${bsKey(n.bs.y, n.bs.m, n.bs.d)}</b></div>
        <div><span>AD</span><b>${n.ad ? formatAd(n.ad) : "—"}</b></div>
      </div>
    </div>
    <div class="np-actions">
      <button class="btn primary sm" data-act="recv" data-id="${esc(d.id)}">✓ ${L3("प्राप्त भयो", "Mark received")}</button>
      <button class="btn ghost sm" data-act="viewfd" data-id="${esc(d.id)}">${L3("महिना/त्रैमास विवरण", "Month / quarter view")}</button>
      <button class="btn ghost sm" data-act="cashflow">📈 ${L3("नगद प्रवाह", "Cashflow")}</button>
    </div>
    ${currentPeriodSummary(n)}
  </section>`;
}

/** the rest of this quarter's payouts, plus the quarter total */
function currentPeriodSummary(n) {
  const rows = currentPeriodRows();
  const tot = rows.reduce((a, x) => a + x.row.net, 0);
  const rest = rows.filter(x => !(x.dep.id === n.dep.id && x.row.key === n.row.key)).slice(0, 4);
  return `<div class="np-qsum">
    <div class="npq-total"><span>${L3("यो त्रैमासमा बाँकी", "left this quarter")}</span><b>${fmtMoney(tot, 0)}</b>
      <small>${toNeDigits(rows.length)} ${L3("भुक्तानी", "payouts")}</small></div>
    ${rest.map(x => `<div class="np-next-row" data-act="viewfd" data-id="${esc(x.dep.id)}">
      <span class="npr-date">${toNeDigits(x.row.due.d)} ${bsMonthName(x.row.due.m, true)}</span>
      <span class="npr-name">${esc(x.dep.holder)}<small> · ${esc(x.dep.bank || "—")}</small></span>
      <span class="npr-amt">${fmtMoneyShort(x.row.net)}</span>
    </div>`).join("")}
  </div>`;
}

/** the following payouts of the current period only (no maturity events) */
function nextPayoutList(n) {
  const rows = currentPeriodRows().filter(x => !(x.dep.id === n.dep.id && x.row.key === n.row.key));
  if (!rows.length) return "";
  return `<div class="np-next">
    <div class="np-next-head">${L3("यही त्रैमासका अन्य भुक्तानी", "Elsewhere this quarter")}</div>
    ${rows.slice(0, 3).map(x => {
      const gap = diffDaysJs(todayBs(), x.row.due);
      return `<div class="np-next-row" data-act="viewfd" data-id="${esc(x.dep.id)}">
        <span class="npr-date">${toNeDigits(x.row.due.d)} ${bsMonthName(x.row.due.m, true)}</span>
        <span class="npr-name">${esc(x.dep.holder)}<small> · ${esc(x.dep.bank || "—")}</small></span>
        <span class="npr-amt">${fmtMoneyShort(x.row.net)}</span>
        <span class="npr-gap ${gap < 0 ? "rose" : ""}">${gap < 0 ? L3(`${toNeDigits(-gap)} दिन ढिलो`, `${-gap}d late`) : L3(`${toNeDigits(gap)} दिन`, `${gap}d`)}</span>
      </div>`;
    }).join("")}
  </div>`;
}

/* ---------------- cashflow analysis ---------------- */
/**
 * Month-by-month interest projection: how much cash the FDs throw off (net of
 * TDS) and how much principal comes back, for the next `months` months.
 */
function cashflowMonths(months) {
  const n = months || 12;
  const today = todayBs();
  const startIdx = today.y * 12 + (today.m - 1);
  const buckets = [];
  for (let k = 0; k < n; k++) {
    const idx = startIdx + k;
    // Baishakh-first fiscal ordering is irrelevant here; just walk BS months
    const y = Math.floor(idx / 12), m = (idx % 12) + 1;
    buckets.push({ y, m, key: `m${k}`, interest: 0, gross: 0, tds: 0, principal: 0, count: 0, parts: [] });
  }
  const index = (obj) => obj.y * 12 + (obj.m - 1) - startIdx;
  const addTo = (obj, patch) => {
    const i = index(obj);
    if (i < 0 || i >= n) return false;
    const b = buckets[i];
    Object.keys(patch).forEach(k => { if (typeof patch[k] === "number") b[k] += patch[k]; });
    return true;
  };
  enriched().forEach(d => {
    if (!d._mat) return;
    if (d._status === "closed" && !d.resolution) return;
    // periodic interest credits
    if (isPeriodic(d)) {
      expectedInstallments(d).forEach(i => {
        const t = i.due;
        if (addTo(t, { interest: i.net, gross: i.gross, tds: i.tds, count: 1 })) {
          const b = buckets[index(t)]; b.parts.push({ kind: "int", d, amt: i.net });
        }
      });
    }
    // the principal comes back at maturity — and for cumulative FDs the whole
    // interest arrives with it, so book that as interest (net of TDS), not capital
    const back = d.principal;
    const cumInterest = !isPeriodic(d) && d._math ? Math.max(0, d._math.totalInterest - d._math.tds) : 0;
    const cumTds = !isPeriodic(d) && d._math ? d._math.tds : 0;
    if (addTo(d._mat, { principal: back, interest: cumInterest, tds: cumTds, count: 1 })) {
      const b = buckets[index(d._mat)];
      b.parts.push({ kind: "prin", d, amt: back });
      if (cumInterest > 0) b.parts.push({ kind: "mat", d, amt: cumInterest });
    }
  });
  return buckets;
}
function cashflowSummary(months) {
  const b = cashflowMonths(months || 12);
  const raw = b.map(x => x.interest);
  const avg = raw.reduce((a, v) => a + v, 0) / (raw.length || 1);
  const peak = b.reduce((a, x) => (x.interest > (a ? a.interest : -1) ? x : a), null);
  const dry = b.filter(x => x.interest < avg * 0.5);
  // longest run of consecutive weak months
  let run = 0, best = 0, bestEnd = -1;
  b.forEach((x, i) => { if (x.interest < avg * 0.5) { run++; if (run > best) { best = run; bestEnd = i; } } else run = 0; });
  const gapStart = best ? b[bestEnd - best + 1] : null, gapEnd = best ? b[bestEnd] : null;
  return {
    buckets: b, total: raw.reduce((a, v) => a + v, 0), avg, peak,
    principalBack: b.reduce((a, x) => a + x.principal, 0),
    tds: b.reduce((a, x) => a + x.tds, 0),
    dryCount: dry.length, gapRun: best, gapStart, gapEnd
  };
}

function renderCashflow(view) {
  const months = CF.months;
  const S1 = cashflowSummary(months);
  const max = Math.max(1, ...S1.buckets.map(b => b.interest + b.principal));
  const fmtMonth = (x) => `${bsMonthName(x.m, true)} ${toNeDigits(String(x.y).slice(2))}`;
  view.innerHTML = `
  <div class="grid stats">
    ${statCard({ label: L3(`${toNeDigits(months)} महिनाको ब्याज`, `Interest · ${months} mo`), value: fmtMoneyShort(S1.total), sub: `${L3("औसत", "avg")} ${fmtMoneyShort(S1.avg)}/${L3("महिना", "mo")}`, icon: "₨", tone: "tone-green" })}
    ${statCard({ label: L3("सबैभन्दा राम्रो महिना", "Best month"), value: S1.peak ? fmtMonth(S1.peak) : "—", sub: S1.peak ? fmtMoney(S1.peak.interest, 0) : "", icon: "▲" })}
    ${statCard({ label: L3("पुँजी फिर्ता", "Principal back"), value: fmtMoneyShort(S1.principalBack), sub: L3("परिपक्व भएर", "from maturities"), icon: "↩" })}
    ${statCard({ label: L3("कमजोर महिना", "Weak months"), value: fmtNum(S1.dryCount), sub: S1.gapRun > 1 ? L3(`${toNeDigits(S1.gapRun)} महिना लगातार`, `${S1.gapRun}-month gap`) : L3("नगद प्रवाह", "cashflow"), icon: "▽", tone: S1.gapRun > 2 ? "tone-amber" : "" })}
  </div>

  <section class="card">
    <div class="card-head"><h3>📈 ${L3("नगद प्रवाह — महिना अनुसार", "Cashflow by month")}</h3>
      <div class="chips-row" style="padding:0">
        ${[6, 12, 24, 36].map(m => `<button class="pill ${months === m ? "on" : ""}" data-cfm="${m}">${toNeDigits(m)}${L3("म", "mo")}</button>`).join("")}
      </div></div>
    <div class="cf-chart">
      ${S1.buckets.map(b => {
        const h = Math.max(2, Math.round((b.interest / max) * 100));
        const hp = Math.max(0, Math.round((b.principal / max) * 100));
        return `<div class="cf-col" data-cfb="${b.y}-${b.m}" title="${fmtMonth(b)} · ${fmtMoney(b.interest, 0)}">
          <div class="cf-bars"><i class="cf-p" style="height:${hp}%"></i><i class="cf-i" style="height:${h}%"></i></div>
          <div class="cf-x">${bsMonthName(b.m, true)}</div>
        </div>`;
      }).join("")}
    </div>
    <div class="cf-legend"><span><i class="lg-i"></i>${L3("ब्याज (नेट)", "interest (net)")}</span><span><i class="lg-p"></i>${L3("पुँजी फिर्ता", "principal back")}</span></div>
  </section>

  <section class="card">
    <div class="card-head"><h3>${L3("महिनागत विवरण", "Month-wise detail")}</h3>
      <button class="btn ghost sm" data-cf="csv">⤓ ${t("csv")}</button></div>
    <div class="cf-table">
      <div class="cf-th"><span>${L3("महिना", "Month")}</span><span>${L3("ब्याज", "Interest")}</span><span>${L3("पुँजी", "Principal")}</span><span>${L3("जम्मा", "Total")}</span></div>
      ${S1.buckets.map(b => `<div class="cf-tr ${b.interest < S1.avg * 0.5 ? "weak" : ""}" data-cfb="${b.y}-${b.m}">
        <span class="cf-m">${fmtMonth(b)}</span>
        <span>${b.interest ? fmtMoneyShort(b.interest) : "—"}</span>
        <span>${b.principal ? fmtMoneyShort(b.principal) : "—"}</span>
        <span><b>${fmtMoneyShort(b.interest + b.principal)}</b></span>
      </div>`).join("")}
    </div>
  </section>
  <p class="note-line pad-x">${L3("ब्याज नेट (टीडीएस कटेर) देखाइएको छ। स्तम्भमा थिच्दा त्यो महिनाको विवरण खुल्छ।", "Interest is shown net of TDS. Tap a month to see what pays in it.")}</p>`;

  $$("[data-cfm]", view).forEach(b => b.onclick = () => { CF.months = +b.dataset.cfm; render(); });
  $$("[data-cfb]", view).forEach(b => b.onclick = () => openCashflowMonth(b.dataset.cfb));
  const csv = $("[data-cf='csv']", view);
  if (csv) csv.onclick = () => {
    const out = [["Month (BS)", "Year", "Interest net", "TDS", "Principal back", "Total"]];
    S1.buckets.forEach(b => out.push([bsMonthName(b.m), b.y, +b.interest.toFixed(2), +b.tds.toFixed(2), +b.principal.toFixed(2), +(b.interest + b.principal).toFixed(2)]));
    downloadCsvText(toCSV(out), `fd-cashflow-${stamp()}.csv`);
    logAudit("export_csv", "cashflow");
    toast("CSV ⤓", { type: "success" });
  };
}
const CF = { months: 12 };

function openCashflowMonth(key) {
  const [y, m] = key.split("-").map(Number);
  const S1 = cashflowSummary(CF.months);
  const b = S1.buckets.find(x => x.y === y && x.m === m);
  if (!b) return;
  const L = (ne, en) => (LANG === "ne" ? ne : en);
  Modal.open(`
    <div class="cf-month">
      <div class="cfm-head"><b>${bsMonthName(m)} ${toNeDigits(y)}</b>
        <span>${L("ब्याज", "interest")} ${fmtMoney(b.interest, 2)} · ${L("पुँजी", "principal")} ${fmtMoney(b.principal, 2)}</span></div>
      ${b.parts.length ? b.parts.map(p => `<div class="cfm-row" data-open="${esc(p.d.id)}">
        <span class="cfm-ico">${p.kind === "int" ? "₨" : p.kind === "mat" ? "⚑" : "↩"}</span>
        <div class="cfm-main"><b>${esc(p.d.holder)}</b><small>${esc(p.d.bank || "—")} · ${p.kind === "int" ? L("ब्याज भुक्तानी", "interest payout") : p.kind === "mat" ? L("परिपक्व भुक्तानी", "maturity payout") : L("पुँजी फिर्ता", "principal back")}</small></div>
        <b class="cfm-amt">${fmtMoney(p.amt, 0)}</b></div>`).join("") : `<p class="muted pad center">${L("यो महिना केही छैन", "Nothing this month")}</p>`}
    </div>`, { title: L("नगद प्रवाह विवरण", "Cashflow detail"), size: "sm", sheet: true });
  const w = document.querySelector(".modal-wrap");
  $$("[data-open]", w || document).forEach(r => r.onclick = () => { Modal.close(); setTimeout(() => openDepositView(r.dataset.open), 160); });
}

/* ---------------- certificate collection alerts (> 14 days) ---------------- */
const CERT_GRACE_DAYS = 14;
/**
 * A certificate can only be chased once the income it covers has actually been
 * taxed — i.e. 14 days after the first interest payout (or after maturity for
 * cumulative FDs). Returns the FDs that are overdue for collection.
 */
function overdueCertificates() {
  const today = todayBs();
  return enriched().map(d => {
    if (d.certStatus !== "notYet") return null;
    if (d._status === "closed" && !d.resolution) return null;
    // only FDs whose interest actually leaves the bank — cumulative FDs carry
    // their tax inside the maturity payout, so there is no separate certificate
    if (!isPeriodic(d)) return null;
    const inst = expectedInstallments(d);
    if (!inst.length) return null;
    const first = inst[0].due;
    const days = diffDaysBs(first, today);
    if (days <= CERT_GRACE_DAYS) return null;
    const tds = inst.reduce((a, i) => a + i.tds, 0);
    return { dep: d, sinceDays: days, since: first, tds, overdueBy: days - CERT_GRACE_DAYS };
  }).filter(Boolean).sort((a, b) => b.overdueBy - a.overdueBy);
}

function certAlertCard() {
  const rows = overdueCertificates();
  if (!rows.length) {
    const pend = certRegister().filter(d => d.certStatus === "notYet");
    if (!pend.length) return "";
    return `<section class="card cert-alert ok">
      <div class="card-head"><h3>📄 ${L3("प्रमाणपत्र अवस्था", "Certificate status")}</h3>
        <button class="link" data-act="certAll">${L3("रजिस्टर", "register")} →</button></div>
      <div class="ca-sum"><span class="chip chip-amber">… ${L3(`${toNeDigits(pend.length)} बाँकी`, `${pend.length} pending`)}</span>
        <span class="muted sm">${L3("२ हप्ताभित्र भुक्तानी भएकाको मात्र — ढिलो भएको छैन।", "none older than two weeks — nothing to chase yet.")}</span></div>
    </section>`;
  }
  const total = rows.reduce((a, r) => a + r.tds, 0);
  return `<section class="card cert-alert">
    <div class="card-head"><h3>📄 ${L3("प्रमाणपत्र संकलन गर्नुहोस्", "Collect TDS certificates")} <span class="chip chip-rose">${toNeDigits(rows.length)}</span></h3>
      <button class="link" data-act="certAll">${L3("सबै", "all")} →</button></div>
    <p class="ca-lead">${L3(`ब्याज भुक्तानी भएको ${toNeDigits(CERT_GRACE_DAYS)} दिनभित्र प्रमाणपत्र नआएको — बैंकमा सम्झाउनुहोस्।`, `No certificate arrived within ${CERT_GRACE_DAYS} days of the interest payout — these need chasing at the bank.`)}
      <b>${L3("कुल टीडीएस", "TDS at stake")} ${fmtMoney(total, 0)}</b></p>
    <div class="ca-list">
      ${rows.slice(0, 4).map(r => `<div class="ca-row" data-open="${esc(r.dep.id)}">
        <div class="ca-main"><b>${esc(r.dep.holder)}</b><small>${esc(r.dep.bank || "—")} · ${L3("भुक्तानी", "payout")} ${bsShort(r.since)}</small></div>
        <div class="ca-days"><b class="rose">${toNeDigits(r.overdueBy)}</b><small>${L3("दिन ढिलो", "days over")}</small></div>
        <div class="ca-amt">${fmtMoneyShort(r.tds)}</div>
        <div class="ca-acts" data-stop>
          <button class="mini-chip" data-ca="obtained:${esc(r.dep.id)}" title="${L3("प्राप्त भयो", "mark obtained")}">📄</button>
          <button class="mini-chip" data-ca="na:${esc(r.dep.id)}" title="${L3("लागू हुँदैन", "not applicable")}">—</button>
        </div>
      </div>`).join("")}
    </div>
    ${rows.length > 4 ? `<button class="btn ghost sm wide-btn" data-act="certAll">${L3(`${toNeDigits(rows.length - 4)} थप`, `${rows.length - 4} more`)} →</button>` : ""}
  </section>`;
}
function wireCertAlert(root) {
  $$(".ca-acts[data-stop]", root).forEach(el => el.onclick = e => e.stopPropagation());
  $$("[data-ca]", root).forEach(b => b.onclick = async e => {
    e.stopPropagation();
    const [kind, id] = b.dataset.ca.split(":");
    const d = S.deps.find(x => x.id === id);
    if (!d) return;
    const before = { ...d };
    const status = kind === "na" ? "notApplicable" : "obtained";
    const updated = { ...d, certStatus: status, certBs: status === "obtained" && !d.certBs ? todayKey() : d.certBs, updatedAt: new Date().toISOString() };
    await Store.put(updated);
    Object.assign(d, updated);
    await logAudit("cert_status", `${updated.holder} · ${status}`, depDiff(before, updated));
    toast("✓ " + t("updated"), { type: "success" });
    render();
  });
  $$("[data-open]", root).forEach(r => r.onclick = () => openDepositView(r.dataset.open));
}

const LG = { tab: "month" };



/* month-wise + quarter-wise interest embedded in the FD detail sheet */
function ledgerBlockHtml(d) {
  if (!d) return "";
  const mo = monthlyAccrual(d);
  const qu = quarterlyAccrual(d);
  if (!mo.length) return "";
  const today = todayBs();
  const curQ = fyQuarter(today);
  const monthly = d.payout === "monthly";
  const totGross = mo.reduce((a, r) => a + r.gross, 0);
  const totNet = mo.reduce((a, r) => a + r.net, 0);
  const paidQ = qu.filter(r => r.paid && !r.current), curQr = qu.filter(r => r.current);
  const lifeNet = qu.reduce((a, r) => a + r.net, 0);

  // month grid: one row per BS month, interest accrued in that month
  const mRows = mo.map(r => {
    const isNow = r.y === today.y && r.m === today.m;
    const inCur = r.q === curQ.q && r.fy === curQ.ys;
    return `<div class="mwi-row ${isNow ? "now" : ""} ${r.future ? "fut" : ""}">
      <span class="mwi-m">${bsMonthName(r.m, true)} <i>${toNeDigits(String(r.y).slice(2))}</i></span>
      <span class="mwi-d">${toNeDigits(r.days)}d</span>
      <span class="mwi-g">${fmtMoney(r.gross, 0)}</span>
      <span class="mwi-n"><b>${fmtMoney(r.net, 0)}</b></span>
      ${inCur ? `<span class="mwi-tag">${L3("यो त्रैमास", "this Q")}</span>` : r.future ? `<span class="mwi-tag soft">${L3("आउँदो", "ahead")}</span>` : `<span class="mwi-tag done">${L3("भयो", "done")}</span>`}
    </div>`;
  }).join("");

  // quarter grid
  const qRows = qu.map(r => `<div class="qwi-row ${r.current ? "now" : ""} ${r.paid ? "done" : ""}">
      <div class="qwi-head"><b>${L3("त्रैमास", "Q")} ${toNeDigits(r.label.slice(1))}</b> <small>${fyLabel(r.fy)}</small>
        <span class="chip ${r.paid ? "chip-green" : r.current ? "chip-amber" : "soft"}">${r.paid ? L3("प्राप्त", "paid") : r.current ? L3("चालु", "now") : L3("बाँकी", "due")}</span></div>
      <div class="qwi-span">${spanLabel(r.from, r.to)}<small>${L3("भुक्तानी", "paid on")} ${bsShort(r.due)}</small></div>
      <div class="qwi-amt"><b>${fmtMoney(r.net, 0)}</b><small>${L3("कुल", "gross")} ${fmtMoney(r.gross, 0)} · TDS ${fmtMoney(r.tds, 0)}</small></div>
    </div>`).join("");

  return `<div class="ledger-block">
    <div class="lb-head"><b>₨ ${L3("ब्याज — महिना र त्रैमास", "Interest — month & quarter")}</b>
      <span class="chip soft">${t(d.payout === "onMaturity" ? "atEnd" : d.payout)}</span></div>
    <div class="lb-sum">
      <div><span>${L3("जीवनकाल नेट", "life net")}</span><b class="green">${fmtMoney(lifeNet, 0)}</b></div>
      <div><span>${L3("महिनाको औसत", "avg / month")}</span><b>${fmtMoney(totNet / (mo.length || 1), 0)}</b></div>
      <div><span>${L3("भुक्तानी भएका त्रैमास", "quarters paid")}</span><b>${toNeDigits(paidQ.length)}/${toNeDigits(qu.length)}</b></div>
      <div><span>${L3("यो त्रैमास", "this quarter")}</span><b>${curQr.length ? fmtMoney(curQr[0].net, 0) : "—"}</b></div>
    </div>

    <div class="mwi-title">${L3("महिना अनुसार ब्याज (बैंकले महिनैपिच्छे जम्मा गर्छ)", "Month-wise interest (bank accrues it monthly)")}</div>
    <div class="mwi-grid">
      <div class="mwi-head"><span>${L3("महिना", "Month")}</span><span>${L3("दिन", "Days")}</span><span>${L3("कुल", "Gross")}</span><span>${L3("नेट", "Net")}</span><span></span></div>
      ${mRows}
    </div>

    <div class="mwi-title">${L3("त्रैमास अनुसार ब्याज (निक्षेपको जीवनभर)", "Quarter-wise interest (whole life of the FD)")}</div>
    <div class="qwi-grid">${qRows}</div>
    <div class="qwi-note">${L3(`नेट जम्मा ${fmtMoney(lifeNet, 0)} · कुल ${fmtMoney(totGross, 0)}`, `net total ${fmtMoney(lifeNet, 0)} · gross ${fmtMoney(totGross, 0)}`)}</div>
    <p class="hint">${L3("नेपाली बैंकले ब्याज महिनैपिच्छे जम्मा गरे पनि भुक्तानी भने त्रैमासको अन्त्यमा (असोज ३०, पौष ३०, चैत ३०, असार ३१/३२) गर्छ। अघिल्ला त्रैमास भुक्तानी भइसकेको मानिएको छ; अर्को ब्याज चालु त्रैमासको मात्र देखाइन्छ।", "Banks accrue interest monthly but pay it at the quarter end (Ashwin 30, Poush 30, Chaitra 30, Ashadh 31/32). Earlier quarters count as paid; only the current quarter is shown as upcoming.")}</p>
  </div>`;
}

/* ---------------- per-FD payout ledger + CRUD ---------------- */
function openPayoutLedger(id) {
  const d = enriched().find(x => x.id === id);
  if (!d) return;
  const rows = payoutSchedule(d);
  const paid = rows.filter(r => r.status === "paid" || r.status === "short");
  const due = rows.filter(r => r.status === "missing" || r.status === "short");
  const fut = rows.filter(r => r.status === "future");
  const gross = rows.reduce((a, r) => a + r.gross, 0);
  const net = rows.reduce((a, r) => a + r.net, 0);
  const tds = rows.reduce((a, r) => a + r.tds, 0);
  const today = todayBs();
  // monthly calendar grid built from the actual due dates
  const byMonth = {};
  rows.forEach(r => { (byMonth[r.monthKey] = byMonth[r.monthKey] || []).push(r); });
  const monthKeys = Object.keys(byMonth).sort();
  const w = Modal.open(`
    <div class="ledger">
      <div class="lg-top">
        <div><span>${t("holder")}</span><b>${esc(d.holder)}</b></div>
        <div><span>${t("bank")}</span><b>${esc(d.bank || "—")}</b></div>
        <div><span>${L3("योजना", "schedule")}</span><b>${t(d.payout === "onMaturity" ? "atEnd" : d.payout)}</b></div>
        <div><span>${L3("दर", "rate")}</span><b>${fmtNum(d.rate, 2)}%</b></div>
      </div>
      <div class="lg-sum">
        <div><span>${L3("कुल ब्याज", "total interest")}</span><b class="green">${fmtMoney(gross, 2)}</b></div>
        <div><span>${L3("टीडीएस", "TDS")}</span><b class="rose">${fmtMoney(tds, 2)}</b></div>
        <div><span>${L3("नेट भुक्तानी", "net payouts")}</span><b>${fmtMoney(net, 2)}</b></div>
        <div><span>${L3("किस्ता", "installments")}</span><b>${fmtNum(rows.length)}</b></div>
      </div>

      <div class="lg-tabs">
        <button class="pill ${LG.tab === "month" ? "on" : ""}" data-lgt="month">${L3("महिना अनुसार", "month-wise")}</button>
        <button class="pill ${LG.tab === "quarter" ? "on" : ""}" data-lgt="quarter">${L3("त्रैमास अनुसार", "quarter-wise")}</button>
        <button class="pill ${LG.tab === "cal" ? "on" : ""}" data-lgt="cal">${L3("भुक्तानी क्यालेन्डर", "payout calendar")}</button>
        <button class="pill ${LG.tab === "list" ? "on" : ""}" data-lgt="list">${L3("किस्ता तालिका", "installments")}</button>
        <button class="pill ${LG.tab === "year" ? "on" : ""}" data-lgt="year">${L3("वर्ष अनुसार", "by year")}</button>
      </div>

      <div id="lgBody">
        ${LG.tab === "month" ? (() => {
          const rows = monthlyAccrual(d);
          const tb = todayBs();
          const mx = Math.max(1, ...rows.map(r => r.gross));
          const tot = rows.reduce((a, r) => a + r.net, 0);
          return `<div class="lg-months">
            <div class="lgn-head"><span>${L3("महिना", "Month")}</span><span>${L3("दिन", "Days")}</span><span>${L3("कुल", "Gross")}</span><span>TDS</span><span>${L3("नेट", "Net")}</span></div>
            ${rows.map(r => {
              const now = r.y === tb.y && r.m === tb.m;
              return `<div class="lgn-row ${now ? "now" : ""} ${r.future ? "fut" : ""}">
                <span class="lgn-m">${bsMonthName(r.m)} <i>${toNeDigits(r.y)}</i>
                  <div class="lgn-bar"><i style="width:${Math.round(r.gross / mx * 100)}%"></i></div></span>
                <span>${toNeDigits(r.days)}</span>
                <span>${fmtMoney(r.gross, 0)}</span>
                <span class="rose">${fmtMoney(r.tds, 0)}</span>
                <span><b>${fmtMoney(r.net, 2)}</b></span>
              </div>`;
            }).join("")}
            <div class="lgn-foot"><span>${L3("जम्मा (करपछि)", "total after tax")}</span><span></span><span></span><span></span><b>${fmtMoney(tot, 2)}</b></div>
            <p class="hint">${L3("बैंकले ब्याज महिनैपिच्छे जम्मा गर्छ र त्रैमासको अन्त्यमा भुक्तानी गर्छ।", "The bank accrues each month's interest and pays it at the quarter end.")}</p>
          </div>`;
        })() : LG.tab === "quarter" ? (() => {
          const rows = quarterlyAccrual(d);
          const tot = rows.reduce((a, r) => a + r.net, 0);
          const mx = Math.max(1, ...rows.map(r => r.net));
          return `<div class="lg-quarters">
            ${rows.map(r => `<div class="lgq-row ${r.current ? "now" : ""} ${r.paid ? "done" : ""}">
              <div class="lgq-top">
                <b>${L3("त्रैमास", "Q")} ${toNeDigits(r.label.slice(1))}</b><small>${fyLabel(r.fy)}</small>
                <span class="chip ${r.paid ? "chip-green" : r.current ? "chip-amber" : "soft"}">${r.paid ? L3("प्राप्त", "paid") : r.current ? L3("चालु", "current") : L3("बाँकी", "due")}</span>
              </div>
              <div class="lgq-span">${spanLabel(r.from, r.to)} · ${L3("भुक्तानी", "pays")} ${bsShort(r.due)}</div>
              <div class="lgq-bar"><i style="width:${Math.round(r.net / mx * 100)}%"></i></div>
              <div class="lgq-foot"><b>${fmtMoney(r.net, 0)}</b><small>${L3("करपछि", "after tax")} · ${L3("कुल", "gross")} ${fmtMoney(r.gross, 0)} · TDS ${fmtMoney(r.tds, 0)}</small></div>
            </div>`).join("")}
            <div class="lgn-foot"><span>${L3("जीवनभर जम्मा", "life total")}</span><span></span><span></span><b>${fmtMoney(tot, 2)}</b></div>
            <p class="hint">${L3("अघिल्ला त्रैमास बैंकले भुक्तानी गरिसकेको मानिएको छ — अर्को भुक्तानी चालु त्रैमासको मात्र।", "Earlier quarters are treated as paid by the bank — only the current quarter is still to come.")}</p>
          </div>`;
        })() : LG.tab === "cal" ? `<div class="lg-cal">
          ${monthKeys.map(k => {
            const [y, m] = k.split("-").map(Number);
            const items = byMonth[k];
            const tot = items.reduce((a, r) => a + r.net, 0);
            return `<div class="lg-month ${items.some(r => r.status === "missing") ? "miss" : items.every(r => r.status === "paid") ? "paid" : ""}">
              <div class="lgm-head"><b>${bsMonthName(m)}</b><span>${toNeDigits(y)}</span><i>${fmtMoneyShort(tot)}</i></div>
              ${items.map(r => `<div class="lgm-row ${r.status}">
                <span class="lgm-d">${toNeDigits(r.due.d)}</span>
                <span class="lgm-t">${r.status === "paid" ? "✓ " + L3("प्राप्त", "paid") : r.status === "missing" ? L3("नआएको", "missing") : r.status === "short" ? L3("कम", "short") : ""}</span>
                <b>${fmtMoneyShort(r.net)}</b>
                <div class="lgm-acts">
                  ${r.receipt ? `<button class="mini-chip" data-lgr="del:${esc(r.receipt.id)}" title="${t("delete")}">🗑</button>` : ""}
                  ${r.status !== "paid" ? `<button class="mini-chip" data-lgr="recv:${esc(r.key)}:${r.net.toFixed(2)}" title="${L3("प्राप्त भयो", "mark received")}">✓</button>` : `<button class="mini-chip" data-lgr="edit:${esc(r.receipt ? r.receipt.id : "")}" title="${t("edit")}">✎</button>`}
                </div>
              </div>`).join("")}
            </div>`;
          }).join("")}
        </div>` : LG.tab === "list" ? `<div class="lg-list">
          <div class="lgl-head"><span>${L3("मिति (वि.सं.)", "Date (BS)")}</span><span>${L3("कुल", "Gross")}</span><span>${L3("टीडीएस", "TDS")}</span><span>${L3("नेट", "Net")}</span><span>${L3("अवस्था", "Status")}</span><span></span></div>
          ${rows.map(r => `<div class="lgl-row" data-lgr-row="${esc(r.key)}">
            <span>${bsKey(r.due.y, r.due.m, r.due.d)}</span>
            <span>${fmtMoney(r.gross, 2)}</span>
            <span class="rose">${fmtMoney(r.tds, 2)}</span>
            <span><b>${fmtMoney(r.net, 2)}</b></span>
            <span>${r.status === "paid" ? `<span class="chip chip-green">✓</span>` : r.status === "missing" ? `<span class="chip chip-rose">${L3("नआएको", "missing")}</span>` : r.status === "short" ? `<span class="chip chip-amber">${L3("कम", "short")}</span>` : `<span class="chip soft">${L3("बाँकी", "future")}</span>`}</span>
            <span class="lgl-acts">
              ${r.receipt ? `<button class="mini-chip" data-lgr="del:${esc(r.receipt.id)}">🗑</button><button class="mini-chip" data-lgr="edit:${esc(r.receipt.id)}">✎</button>` : `<button class="mini-chip" data-lgr="recv:${esc(r.key)}:${r.net.toFixed(2)}">✓</button>`}
            </span>
          </div>`).join("")}
        </div>` : (() => {
          const byYear = {};
          rows.forEach(r => { byYear[r.due.y] = (byYear[r.due.y] || 0) + r.net; });
          const ys = Object.keys(byYear).sort();
          const mx = Math.max(1, ...ys.map(y => byYear[y]));
          return `<div class="lg-years">
            ${ys.map(y => `<div class="lgy-row">
              <span class="lgy-y">${toNeDigits(y)}</span>
              <div class="lgy-bar"><i style="width:${Math.round(byYear[y] / mx * 100)}%"></i></div>
              <b>${fmtMoney(byYear[y], 0)}</b>
              <small>${toNeDigits(rows.filter(r => r.due.y === +y).length)} ${L3("किस्ता", "payments")}</small>
            </div>`).join("")}
          </div>`;
        })()}
      </div>

      <div class="lg-foot">
        <button class="btn primary sm" data-lg="addrec">＋ ${L3("प्राप्ति अभिलेख", "Record receipt")}</button>
        <button class="btn ghost sm" data-lg="csv">⤓ ${t("csv")}</button>
        <button class="btn ghost sm" data-lg="ics">▦ .ics</button>
        <button class="btn ghost sm" data-lg="print">⎙ ${t("pdf")}</button>
      </div>
    </div>`, { title: L3("ब्याज भुक्तानी खाता", "Interest payout ledger"), size: "sm", sheet: true });

  const ww = w || document.querySelector(".modal-wrap");
  $$("[data-lgt]", ww).forEach(b => b.onclick = () => { LG.tab = b.dataset.lgt; openPayoutLedger(id); });
  $$("[data-lgr]", ww).forEach(b => b.onclick = async (e) => {
    e.stopPropagation();
    const [act, ...rest] = b.dataset.lgr.split(":");
    if (act === "recv") {
      const [key, amt] = rest;
      Modal.close();
      setTimeout(() => openReceiptForm(id, { bsDate: key, amount: +amt }), 160);
    }
    if (act === "edit") { Modal.close(); setTimeout(() => openReceiptForm(null, Receipts().find(r => r.id === rest[0]) || {}, rest[0]), 160); }
    if (act === "del") { await deleteReceipt(rest[0]); Modal.close(); setTimeout(() => openPayoutLedger(id), 200); }
  });
  $$("[data-lg]", ww).forEach(b => b.onclick = () => {
    const a = b.dataset.lg;
    if (a === "addrec") { Modal.close(); setTimeout(() => openReceiptForm(id), 160); }
    if (a === "csv") {
      const out = [["FD", "Bank", "Due (BS)", "Due (AD)", "Gross", "TDS", "Net", "Status", "Received on", "Received amount"]];
      rows.forEach(r => out.push([d.holder, d.bank, bsKey(r.due.y, r.due.m, r.due.d), r.adLabel, +r.gross.toFixed(2), +r.tds.toFixed(2), +r.net.toFixed(2), r.status, r.receipt ? r.receipt.bsDate : "", r.receipt ? r.receipt.amount : ""]));
      downloadCsvText(toCSV(out), `fd-payouts-${stamp()}.csv`);
      logAudit("export_csv", `payout ledger · ${d.holder}`);
      toast("CSV ⤓", { type: "success" });
    }
    if (a === "ics") exportLedgerIcs(d, rows);
    if (a === "print") exportPdfLedger(d, rows);
  });
}

function exportLedgerIcs(d, rows) {
  const evs = rows.map(r => ({
    uid: `po-${d.id}-${r.key}`, date: r.due, end: addDaysBs(r.due, 1),
    title: `FD interest — ${d.holder} · ${d.bank || ""} ${fmtMoneyShort(r.net)}`,
    desc: `Net ${fmtNum(r.net, 2)} (gross ${fmtNum(r.gross, 2)}, TDS ${fmtNum(r.tds, 2)}) · ${d.fdNo || ""}`,
    alarm: true
  }));
  const ics = buildIcs(evs);
  downloadText(ics, `fd-payouts-${stamp()}.ics`, "text/calendar");
  logAudit("export_ics", `payouts · ${d.holder}`);
  toast(`.ics ⤓ ${fmtNum(evs.length)}`, { type: "success" });
}

function exportPdfLedger(d, rows) {
  const html = `<h2>${esc(d.holder)} — ${L3("ब्याज भुक्तानी तालिका", "Interest payout schedule")}</h2>
    <p>${esc(d.bank || "")} · ${fmtNum(d.rate, 2)}% · ${fmtMoney(d.principal, 0)} · ${t(d.payout === "onMaturity" ? "atEnd" : d.payout)}</p>
    <table><thead><tr><th>${L3("मिति", "Due")}</th><th>${L3("कुल ब्याज", "Gross")}</th><th>TDS</th><th>${L3("नेट", "Net")}</th><th>${L3("अवस्था", "Status")}</th></tr></thead>
    <tbody>${rows.map(r => `<tr><td>${r.adLabel || bsKey(r.due.y, r.due.m, r.due.d)}</td><td>${fmtMoney(r.gross, 2)}</td><td>${fmtMoney(r.tds, 2)}</td><td>${fmtMoney(r.net, 2)}</td><td>${r.status}</td></tr>`).join("")}</tbody></table>`;
  printHtml(`${L3("भुक्तानी तालिका", "payout schedule")} — ${d.holder}`, html);
  logAudit("print_list", `payout ledger · ${d.holder}`);
}

/* ---------------- CRUD completion: edit receipts, edit loans ---------------- */
function openReceiptForm(fdId, prefill, editId) {
  const editing = editId ? Receipts().find(r => r.id === editId) : null;
  const deps = enriched().filter(d => d._status !== "closed" || d.resolution);
  const base = editing || prefill || {};
  const opts = deps.map(d => `<option value="${esc(d.id)}" ${d.id === (fdId || base.fdId) ? "selected" : ""}>${esc(d.holder)} · ${esc(d.bank || "—")} · ${fmtMoneyShort(d.principal)}</option>`).join("");
  const w = Modal.open(`
    <div class="resolve">
      <div class="field"><label>${L3("निक्षेप", "Deposit")}</label>
        <select id="rcFd" class="input">${opts}</select></div>
      <div class="field-row">
        <div class="field"><label>${L3("प्राप्त मिति", "Received on (BS)")}</label>
          ${bsFieldHtml("rcDate", base.bsDate || todayKey(), "")}</div>
        <div class="field"><label>${L3("रकम", "Amount")} *</label>
          <input id="rcAmt" class="input amt" inputmode="decimal" value="${base.amount != null ? base.amount : ""}"></div>
      </div>
      <div class="field-row">
        <div class="field"><label>${L3("माध्यम", "Mode")}</label>
          <select id="rcMode" class="input">
            ${[["transfer", L3("बैंक ट्रान्सफर", "Bank transfer")], ["cheque", L3("चेक", "Cheque")], ["cash", L3("नगद", "Cash")], ["adjust", L3("समायोजन", "Adjustment")]]
              .map(([k, l]) => `<option value="${k}" ${base.mode === k ? "selected" : ""}>${l}</option>`).join("")}
          </select></div>
        <div class="field"><label>${L3("सन्दर्भ / भौचर", "Reference / voucher")}</label>
          <input id="rcRef" class="input" value="${esc(base.ref || "")}" placeholder="TXN-0091"></div>
      </div>
      <div class="field"><label>${L3("टिप्पणी", "Note")}</label>
        <input id="rcNote" class="input" value="${esc(base.note || "")}"></div>
      ${editing ? `<div class="field"><label>${L3("मेटाउने", "Delete")}</label>
        <button class="btn danger sm" id="rcDel">🗑 ${t("delete")}</button></div>` : ""}
      <p class="hint">${L3("अपेक्षित रकम स्वतः भरिएको छ — बैंकले थोरै फरक पठाएको भए सच्याउनुहोस्।", "Expected amount is prefilled — adjust it if the bank credited a different figure.")}</p>
    </div>`, {
    title: editing ? L3("प्राप्ति सम्पादन", "Edit receipt") : L3("ब्याज प्राप्ति अभिलेख", "Record interest received"),
    size: "sm", sheet: true,
    footer: `<button class="btn ghost" data-cancel>${t("cancel")}</button><button class="btn primary" id="rcSave">✓ ${t("save")}</button>`,
    onMount(w2) {
      const rcF = wireBsField(w2, "rcDate");
      const fdSel = $("#rcFd", w2), amt = $("#rcAmt", w2);
      const fill = () => {
        const d = deps.find(x => x.id === fdSel.value);
        if (!d) return;
        const r = reconcileDep(d, Receipts());
        const next = r.rows.find(x => x.status === "missing") || r.rows.find(x => x.status === "short") || r.rows.find(x => x.status !== "paid");
        if (!next) return;
        if (!base.amount) amt.value = Math.round(next.net * 100) / 100;
        if (!base.bsDate && rcF) rcF.set(next.key);
      };
      fdSel.onchange = fill; if (!base.amount) fill();
      $("[data-cancel]", w2).onclick = () => Modal.close();
      if ($("#rcDel", w2)) $("#rcDel", w2).onclick = async () => { Modal.close(); setTimeout(() => deleteReceipt(editing.id), 160); };
      $("#rcSave", w2).onclick = async () => {
        const amount = parseAmount(amt.value);
        if (!amount) { toast(L3("रकम हाल्नुहोस्", "Enter an amount"), { type: "error" }); return; }
        const rec = {
          id: editing ? editing.id : uid(), fdId: fdSel.value, bsDate: bsFieldKey(rcF), amount,
          mode: $("#rcMode", w2).value, ref: $("#rcRef", w2).value.trim(),
          note: $("#rcNote", w2).value.trim(), createdAt: editing ? editing.createdAt : new Date().toISOString()
        };
        if (editing) S.receipts = Receipts().map(r => r.id === rec.id ? rec : r);
        else S.receipts = [...Receipts(), rec];
        await saveReceipts();
        await logAudit(editing ? "receipt_edit" : "receipt_add", `${rec.bsDate} · ${fmtMoney(amount, 0)}`);
        Modal.close(); toast("✓ " + t(editing ? "updated" : "saved"), { type: "success" }); render();
      };
    }
  });
  return w;
}

function openLoanForm(editId) {
  const editing = editId ? Loans().find(l => l.id === editId) : null;
  const deps = enriched().filter(d => d._status === "active");
  if (!deps.length) { toast(L3("सक्रिय निक्षेप छैन", "No active FDs"), { type: "error" }); return; }
  const b = editing || {};
  const w = Modal.open(`
    <div class="resolve">
      <div class="field"><label>${L3("धितो निक्षेप", "Collateral FD")}</label>
        <select id="lnFd" class="input">${deps.map(d => `<option value="${esc(d.id)}" ${b.fdId === d.id ? "selected" : ""}>${esc(d.holder)} · ${esc(d.bank || "—")} · ${fmtMoneyShort(d.principal)}</option>`).join("")}</select></div>
      <div class="field-row">
        <div class="field"><label>${L3("ऋण रकम", "Loan amount")}</label>
          <input id="lnAmt" class="input amt" inputmode="decimal" value="${b.amount != null ? b.amount : ""}" placeholder="800000"></div>
        <div class="field"><label>${L3("ब्याजदर %", "Rate %")}</label>
          <input id="lnRate" class="input" inputmode="decimal" value="${b.rate != null ? b.rate : 8.5}"></div>
      </div>
      <div class="field-row">
        <div class="field"><label>${L3("बैंक", "Bank")}</label><input id="lnBank" class="input" value="${esc(b.bank || "")}"></div>
        <div class="field"><label>${L3("सुरु (वि.सं.)", "Start (BS)")}</label>${bsFieldHtml("lnStart", b.startBs || todayKey(), "")}</div>
      </div>
      ${editing ? `<div class="field-row">
        <div class="field"><label>${L3("अन्त्य (वि.सं.)", "End (BS)")}</label>${bsFieldHtml("lnEnd", b.endBs || "", "")}</div>
        <div class="field"><label>${L3("मेटाउने", "Delete")}</label><button class="btn danger sm" id="lnDel">🗑 ${t("delete")}</button></div>
      </div>` : ""}
      <div class="quick-amounts" id="lnQuick">${[70, 80, 90].map(p => `<button type="button" class="q-amt" data-pct="${p}">${p}% LTV</button>`).join("")}</div>
    </div>`, {
    title: (editing ? "✎ " : "🏦 ") + L3("ऋण अभिलेख", "Record loan"),
    size: "sm", sheet: true,
    footer: `<button class="btn ghost" data-cancel>${t("cancel")}</button><button class="btn primary" id="lnSave">✓ ${t("save")}</button>`,
    onMount(w2) {
      const lnF = wireBsField(w2, "lnStart"); const lnEndF = $("#lnEnd", w2) ? wireBsField(w2, "lnEnd") : null;
      $$("[data-pct]", w2).forEach(btn => btn.onclick = () => {
        const d = deps.find(x => x.id === $("#lnFd", w2).value);
        if (d) $("#lnAmt", w2).value = Math.round(d.principal * (+btn.dataset.pct / 100));
      });
      $("[data-cancel]", w2).onclick = () => Modal.close();
      if ($("#lnDel", w2)) $("#lnDel", w2).onclick = async () => {
        const ok = await confirmDialog({ title: t("delete"), danger: true, confirmText: t("delete"), message: L3("यो ऋण अभिलेख मेटाउने?", "Delete this loan record?") });
        if (!ok) return;
        S.loans = Loans().filter(l => l.id !== editing.id);
        await saveLoans(); await logAudit("loan_delete", editing.id);
        Modal.close(); toast(t("deleted"), { type: "success" }); render();
      };
      $("#lnSave", w2).onclick = async () => {
        const amount = parseAmount($("#lnAmt", w2).value);
        if (!amount) { toast(L3("रकम हाल्नुहोस्", "Enter an amount"), { type: "error" }); return; }
        const rec = {
          id: editing ? editing.id : uid(),
          fdId: $("#lnFd", w2).value, amount,
          rate: parseFloat(toEnDigits($("#lnRate", w2).value)) || 0,
          bank: $("#lnBank", w2).value.trim(), startBs: bsFieldKey(lnF),
          endBs: (lnEndF && bsFieldKey(lnEndF)) || (editing ? editing.endBs : null),
          createdAt: editing ? editing.createdAt : new Date().toISOString()
        };
        if (editing) S.loans = Loans().map(l => l.id === rec.id ? rec : l);
        else S.loans = [...Loans(), rec];
        await saveLoans();
        await logAudit(editing ? "loan_edit" : "loan_add", `${fmtMoney(amount, 0)} · ${rec.rate}%`);
        Modal.close(); toast("✓ " + t(editing ? "updated" : "saved"), { type: "success" }); render();
      };
    }
  });
  return w;
}

/* ---------------- dashboard certificate-status tile ---------------- */
function certStatTile() {
  const all = certRegister();
  const got = all.filter(d => d.certStatus === "obtained").length;
  const pend = all.filter(d => d.certStatus === "notYet").length;
  const over = overdueCertificates().length;
  const pct = all.length ? Math.round(got / all.length * 100) : 0;
  const tone = over ? "tone-rose" : pend ? "tone-amber" : "tone-green";
  return `<div class="stat ${tone} stat-link" data-act="certAll">
    <div class="stat-top"><span class="stat-label">${L3("प्रमाणपत्र अवस्था", "Certificate status")}</span><span class="stat-ico">📄</span></div>
    <div class="stat-value">${toNeDigits(got)}<small class="stat-of">/${toNeDigits(all.length)}</small></div>
    <div class="stat-sub">${over ? L3(`${toNeDigits(over)} ढिलो · ${toNeDigits(pend)} बाँकी`, `${over} overdue · ${pend} pending`) : L3(`${toNeDigits(pend)} बाँकी`, `${pend} pending`)}</div>
    <div class="stat-bar"><i style="width:${pct}%"></i></div>
  </div>`;
}

/* ---------------- dashboard cashflow mini-chart ---------------- */
function dashCashflowCard() {
  const Sm = cashflowSummary(12);
  if (!Sm.buckets.some(b => b.interest > 0 || b.principal > 0)) return "";
  const max = Math.max(1, ...Sm.buckets.map(b => b.interest + b.principal));
  return `<section class="card cf-mini">
    <div class="card-head"><h3>📈 ${L3("आउँदो १२ महिनाको नगद प्रवाह", "Cashflow — next 12 months")}</h3>
      <button class="link" data-act="cashflow">${L3("विस्तृत", "full analysis")} →</button></div>
    <div class="cfm-row-hero">
      <div><span>${L3("कुल ब्याज", "interest")}</span><b class="green">${fmtMoneyShort(Sm.total)}</b></div>
      <div><span>${L3("औसत/महिना", "avg / month")}</span><b>${fmtMoneyShort(Sm.avg)}</b></div>
      <div><span>${L3("पुँजी फिर्ता", "principal back")}</span><b>${fmtMoneyShort(Sm.principalBack)}</b></div>
      <div><span>${L3("कमजोर महिना", "weak months")}</span><b class="${Sm.gapRun > 2 ? "rose" : ""}">${toNeDigits(Sm.dryCount)}</b></div>
    </div>
    <div class="cf-chart sm">
      ${Sm.buckets.map(b => `<div class="cf-col" title="${bsMonthName(b.m)} · ${fmtMoney(b.interest, 0)}">
        <div class="cf-bars"><i class="cf-p" style="height:${Math.round(b.principal / max * 100)}%"></i><i class="cf-i" style="height:${Math.max(2, Math.round(b.interest / max * 100))}%"></i></div>
        <div class="cf-x">${bsMonthName(b.m, true)}</div></div>`).join("")}
    </div>
    ${Sm.gapRun > 1 && Sm.gapStart ? `<p class="cf-warn">⚠ ${L3(`${bsMonthName(Sm.gapStart.m)}–${bsMonthName(Sm.gapEnd.m)} ${toNeDigits(Sm.gapEnd.y)} मा ${toNeDigits(Sm.gapRun)} महिना ब्याज कम हुनेछ — परिपक्वता मिलाउनुहोस्।`, `Interest drops for ${Sm.gapRun} months (${bsMonthName(Sm.gapStart.m)}–${bsMonthName(Sm.gapEnd.m)} ${Sm.gapEnd.y}) — stagger maturities to smooth it.`)}</p>` : ""}
  </section>`;
}
function wireDashCashflow(root) {
  const card = $(".cf-mini", root);
  if (!card) return;
  $$(".cf-col", card).forEach((c, i) => {
    const b = cashflowSummary(12).buckets[i];
    if (b) c.onclick = () => openCashflowMonth(`${b.y}-${b.m}`);
  });
}

/* compact payout schedule embedded in the FD detail sheet */
function quarterInterestCard() {
  const today = todayBs();
  const q = fyQuarter(today);
  const list = enriched().filter(d => isPeriodic(d) && (d._status !== "closed" || d.resolution));
  const rows = list.map(d => {
    const pend = currentPeriodPayouts(d);
    const qu = quarterlyAccrual(d);
    const cur = qu.find(r => r.current);
    const netNow = pend.reduce((a, r) => a + r.net, 0);
    // how much of this quarter has already been earned (quarter start → today)
    const accruedSoFar = accrueBetween(d, q.from, today).net;
    const nextDue = pend.length ? pend.map(r => r.due).sort((a, b) => diffDaysJs(b, a))[0] : null;
    return { d, pend, cur, netNow, accruedSoFar, nextDue, lifeQuarters: qu.length, paidQuarters: qu.filter(r => r.paid && !r.current).length };
  }).filter(r => r.cur || r.pend.length);
  if (!rows.length) {
    const anyCum = enriched().some(d => !isPeriodic(d));
    return `<section class="card qi-card">
      <div class="card-head"><h3>${L3("यो त्रैमासको ब्याज", "Interest this quarter")}</h3>
        <span class="chip soft">${L3(`Q${toNeDigits(q.q)} · ${fyLabel(q.ys)}`, `Q${q.q} · ${fyLabel(q.ys)}`)}</span></div>
      <p class="muted pad">${anyCum
        ? L3("मासिक/त्रैमासिक भुक्तानी भएको निक्षेप छैन — परिपक्वतामा ब्याज आउने निक्षेप यहाँ देखिँदैन।", "No monthly or quarterly payout FDs — cumulative FDs pay interest at maturity and are not listed here.")
        : L3("यो त्रैमासमा बाँकी ब्याज छैन।", "Nothing pending this quarter.")}</p>
    </section>`;
  }
  const tot = rows.reduce((a, r) => a + r.netNow, 0);
  const settled = rows.reduce((a, r) => a + r.accruedSoFar, 0);
  return `<section class="card qi-card">
    <div class="card-head"><h3>${L3("यो त्रैमासको ब्याज", "Interest this quarter")}</h3>
      <div class="row-gap"><span class="chip chip-amber">${L3(`Q${toNeDigits(q.q)} · ${fyLabel(q.ys)}`, `Q${q.q} · ${fyLabel(q.ys)}`)}</span>
      <button class="link" data-act="cashflow">${L3("नगद प्रवाह", "cashflow")} →</button></div></div>
    <p class="qi-sub">${spanLabel(q.from, q.to)} · ${L3("भुक्तानी मिति", "pays on")} ${bsShort(q.to)} <span class="muted">${L3("(अघिल्ला त्रैमास भुक्तानी भइसकेको)", "(earlier quarters already paid)")}</span></p>
    <div class="qi-sum">
      <div><span>${L3("बाँकी ब्याज", "still to come")}</span><b class="green">${fmtMoney(tot, 0)}</b></div>
      <div><span>${L3("यो त्रैमास अहिलेसम्म भएको", "earned so far this quarter")}</span><b>${fmtMoney(settled, 0)}</b></div>
      <div><span>${L3("निक्षेप", "FDs")}</span><b>${toNeDigits(rows.length)}</b></div>
    </div>
    <div class="qi-list">
      ${rows.map(r => {
        const gap = r.nextDue ? diffDaysJs(today, r.nextDue) : null;
        return `<div class="qi-row" data-open="${esc(r.d.id)}">
          <div class="qi-main"><b>${esc(r.d.holder)}</b>
            <small>${esc(r.d.bank || "—")} · ${t(r.d.payout)} · ${fmtNum(r.d.rate, 2)}% · ${r.paidQuarters}/${r.lifeQuarters} ${L3("त्रैमास भुक्तानी", "quarters paid")}</small></div>
          <div class="qi-amt"><b>${fmtMoney(r.netNow, 0)}</b>
            <small>${r.nextDue ? `${bsShort(r.nextDue)}${gap != null ? " · " + (gap < 0 ? L3(`${toNeDigits(-gap)} दिन ढिलो`, `${-gap}d late`) : L3(`${toNeDigits(gap)} दिन`, `${gap}d`)) : ""}` : L3("भुक्तानी भयो", "paid")}</small></div>
          <div class="qi-acts" data-stop>
            <button class="mini-chip" data-qi="${esc(r.d.id)}" title="${L3("महिना/त्रैमास विवरण", "month / quarter detail")}">▤</button>
          </div>
        </div>`;
      }).join("")}
    </div>
  </section>`;
}
function wireQuarterInterest(root) {
  $$(".qi-acts[data-stop]", root).forEach(el => el.onclick = e => e.stopPropagation());
  $$("[data-qi]", root).forEach(b => b.onclick = (e) => {
    e.stopPropagation();
    openPayoutLedger(b.dataset.qi);
  });
  $$(".qi-row[data-open]", root).forEach(r => r.onclick = () => openPayoutLedger(r.dataset.open));
}

/* ---------------- matured, still undecided ---------------- */
function maturedBanner() {
  const pend = enriched().filter(d => d._status === "matured" && !d.resolution && d._mat);
  if (!pend.length) return "";
  const amt = pend.reduce((a, d) => a + d.principal, 0);
  const oldest = pend.reduce((a, d) => Math.max(a, diffDaysJs(d._mat, todayBs())), 0);
  return `<div class="card pm-line">
    <span>⏳</span>
    <div><b>${L3(`${toNeDigits(pend.length)} निक्षेप परिपक्व — ब्याज रोकिएको`,
      `${pend.length} FD${pend.length > 1 ? "s" : ""} matured — interest stopped`)}</b>
      <div class="muted sm">${L3(`सबैभन्दा पुरानो ${toNeDigits(oldest)} दिन अघि · ${fmtMoney(amt, 0)} साँवा · नवीकरण/भुक्तानी छान्नुहोस्`,
        `oldest ${oldest} days ago · ${fmtMoney(amt, 0)} principal · pick renew or settle`)}</div></div>
    <button class="btn ghost sm" data-act="matAll">${L3("हेर्नुहोस्", "Open")} →</button>
  </div>`;
}

/* ===========================================================
   Backup compatibility
   Reads backups from other Nepali FD managers (e.g. the
   "fd-manager-nepal" v2 format with profiles) and maps them
   onto this app's deposit model.
   =========================================================== */

const FREQ_MAP = {
  q: "quarterly", quarterly: "quarterly", "3": "quarterly", "3m": "quarterly",
  m: "monthly", monthly: "monthly", "1": "monthly", "1m": "monthly",
  h: "halfYearly", half: "halfYearly", halfyearly: "halfYearly", "half-yearly": "halfYearly",
  "6": "halfYearly", "6m": "halfYearly", s: "halfYearly", sa: "halfYearly",
  y: "yearly", yearly: "yearly", annual: "yearly", annually: "yearly", "12": "yearly", "12m": "yearly"
};
const MODE_MAP = {
  payout: "onMaturity", cumulative: "onMaturity", compound: "onMaturity", reinvest: "onMaturity",
  accumulate: "onMaturity", maturity: "onMaturity", none: "onMaturity",
  simple: "monthly", monthly: "monthly", quarterly: "quarterly", halfyearly: "halfYearly",
  yearly: "yearly", annual: "yearly"
};

/** Does this look like our own backup? */
function isNativeBackup(d) {
  const arr = Array.isArray(d) ? d : (d && d.deposits);
  if (d && d.app === "FD Manager" && Array.isArray(d.calcScenarios)) return true;
  return Array.isArray(arr) && arr.length > 0 && arr.some(x => x && x.startDate && x.maturityDate);
}
/** Does this look like the fd-manager-nepal (profiles / compact keys) backup? */
function isFdnpBackup(d) {
  if (!d) return false;
  if (d.app === "fd-manager-nepal") return true;
  if (Array.isArray(d.profiles)) return true;
  const arr = Array.isArray(d) ? d : [];
  return arr.some(x => x && (x.P != null || x.months != null) && (x.bank || x.holder));
}

/** add N months on the Gregorian calendar, clamping the day (31 Jan + 1m = 28/29 Feb) */
function addAdMonths(date, months) {
  const y = date.getUTCFullYear(), m = date.getUTCMonth(), d = date.getUTCDate();
  const total = m + months;
  const ny = y + Math.floor(total / 12), nm = ((total % 12) + 12) % 12;
  const last = new Date(Date.UTC(ny, nm + 1, 0)).getUTCDate();
  return new Date(Date.UTC(ny, nm, Math.min(d, last)));
}
function toNumber(v, dflt) {
  if (v == null || v === "") return dflt;
  const n = parseFloat(toEnDigits(String(v)).replace(/[,\s]/g, ""));
  return isFinite(n) ? n : dflt;
}

/**
 * Classify a raw date field:
 *   BS field (basis:"bs" but year near AD today) vs AD field ('2026-03-23')
 *   Returns { kind: "bs" | "ad" | "none", y, m, d }
 */
/** loose Gregorian date parse — accepts what parseLooseBs rejects (Jul 31 etc.) */
function parseLooseAd(input) {
  const s = toEnDigits(String(input == null ? "" : input).trim());
  const m = /^(\d{4})\s*[-\/. ]\s*(\d{1,2})\s*[-\/. ]\s*(\d{1,2})$/.exec(s) || /^(\d{4})(\d{2})(\d{2})$/.exec(s);
  if (!m) return null;
  const y = +m[1], mo = +m[2], d = +m[3];
  const dt = new Date(Date.UTC(y, mo - 1, d));
  return (dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d) ? { y, m: mo, d } : null;
}

function classifyDate(raw, yearHintBs) {
  const s = toEnDigits(String(raw == null ? "" : raw).trim());
  let o = parseLooseBs(s);
  const adToday = new Date().getUTCFullYear();
  if (!o) {
    // a real Gregorian date can still fail parseLooseBs because it is not a
    // valid BS date (e.g. 2026-07-31, 2026-08-31, 2026-10-31) — check AD first
    const g = parseLooseAd(s);
    if (!g) return { kind: "none" };
    const looksAd = (g.y >= adToday - 30 && g.y <= adToday + 30) || g.y < BS_MIN_YEAR;
    return looksAd ? { kind: "ad", ...g } : { kind: "none" };
  }
  // A 4-digit year around the current BS year (or 2000–2199 and clearly not Gregorian-looking)
  const looksAd = o.y >= adToday - 30 && o.y <= adToday + 30;
  const looksBs = o.y >= yearHintBs - 30 && o.y <= yearHintBs + 40;
  if (looksAd && !looksBs) return { kind: "ad", ...o };
  if (!looksAd && looksBs) return { kind: "bs", ...o };
  // ambiguous (only possible if ranges overlap – they never do) → treat as supplied basis
  return { kind: looksBs ? "bs" : "ad", ...o };
}

/**
 * Normalise any supported backup into { deposits:[], certificates:[], meta:{} }
 * opts.dateMode: "auto" | "bs" | "ad"  (auto = detect per value)
 */
function convertBackup(raw, opts = {}) {
  const dateMode = opts.dateMode || "auto";
  const tb = todayBs();
  const deposits = [];
  const certificates = [];
  const meta = { app: raw && raw.app, version: raw && raw.version, exported: raw && raw.exported, profiles: [], detected: "native" };

  const attachCert = (dep, cf, holderLabel) => {
    if (!cf || !cf.b64) return;
    const id = "att_" + cleanStr(dep.id, 120) + "_" + uid();
    const name = cf.name || ("certificate-" + id + ".jpg");
    const cand = sanitizeAttachment({
      id, depositId: dep.id, name, mime: cf.mime || "image/jpeg",
      size: cf.size || Math.round((cf.b64.length * 3) / 4), b64: cf.b64
    });
    if (!cand) return;
    certificates.push(cand);
    dep.certificates = [...(dep.certificates || []), { id, name, mime: cand.mime, size: cand.size }];
  };

  /* ---------- fd-manager-nepal style ---------- */
  const fromFdnpItem = (f, profileName) => {
    f = f && typeof f === "object" ? f : {};
    const holder = cleanStr(f.holder || profileName || "—", 200).trim() || "—";
    // ---- date resolution
    let startObj = null, startKind = "none", startAdDate = null;
    const rawStart = f.start || f.startDate || f.startBs || f.startAd || "";
    if (rawStart) {
      if (dateMode === "bs") {
        const o = parseLooseBs(rawStart); if (o) { startObj = o; startKind = "bs"; }
      } else if (dateMode === "ad") {
        const o = parseLooseAd(rawStart);
        if (o) { startAdDate = new Date(Date.UTC(o.y, o.m - 1, o.d)); const b = adToBs(startAdDate); if (b) { startObj = b; startKind = "ad"; } }
      } else {
        const c = classifyDate(rawStart, tb.y);
        if (c.kind === "bs") { startObj = { y: c.y, m: c.m, d: c.d }; startKind = "bs"; }
        else if (c.kind === "ad") {
          startAdDate = new Date(Date.UTC(c.y, c.m - 1, c.d));
          const b = adToBs(startAdDate);
          if (b) { startObj = b; startKind = "ad"; }
        }
      }
    }
    if (!startObj) startObj = { ...tb };
    if (!isValidBs(startObj.y, startObj.m, startObj.d)) startObj = { ...tb };

    // ---- term
    let months = toNumber(f.months, 0);
    if (!months && f.years) months = toNumber(f.years, 0) * 12;
    if (!months && f.days) months = Math.max(1, Math.round(toNumber(f.days, 0) / 30.4375));
    if (!months) months = 12;

    // ---- maturity date (explicit wins)
    let matObj = null;
    const rawMat = f.maturity || f.maturityDate || f.end || f.mat || "";
    if (rawMat) {
      if (dateMode === "bs") { const o = parseLooseBs(rawMat); if (o) matObj = o; }
      else if (dateMode === "ad") {
        const o = parseLooseAd(rawMat);
        if (o) { const b = adToBs(new Date(Date.UTC(o.y, o.m - 1, o.d))); if (b) matObj = b; }
      } else {
        const c = classifyDate(rawMat, tb.y);
        if (c.kind === "bs") matObj = { y: c.y, m: c.m, d: c.d };
        else if (c.kind === "ad") { const b = adToBs(new Date(Date.UTC(c.y, c.m - 1, c.d))); if (b) matObj = b; }
      }
    }
    if (!matObj || !isValidBs(matObj.y, matObj.m, matObj.d)) {
      if (startAdDate) {
        const ad = addAdMonths(startAdDate, Math.round(months));
        const b = adToBs(ad);
        matObj = b || addMonthsBs(startObj, Math.round(months));
      } else {
        matObj = addMonthsBs(startObj, Math.round(months));
      }
    }

    // ---- mode / frequency / compounding
    const grossMode = String(f.mode || "").toLowerCase();
    const freqKey = String(f.freq || f.frequency || "").toLowerCase();
    const freqPayout = FREQ_MAP[freqKey]; // monthly / quarterly / halfYearly / yearly
    let payout = "onMaturity";
    if (grossMode === "payout" || grossMode === "periodic" || grossMode === "installment") {
      // the source app pays interest out every `freq` — that IS the payout cadence here
      payout = freqPayout || "quarterly";
    } else if (MODE_MAP[grossMode]) {
      payout = MODE_MAP[grossMode];
    } else if (MODE_MAP[freqKey]) {
      payout = MODE_MAP[freqKey];
    }
    let compounding = "simple";
    if (payout === "onMaturity") {
      compounding = FREQ_MAP[freqKey] || "quarterly";
      if (f.mode === "payout") {
        // paying out periodically is, from the FD's point of view, non-cumulative
        compounding = "simple";
      }
    }
    // keep the original cadence as a hint so interest runs can reproduce it
    const payoutFreq = FREQ_MAP[freqKey] || FREQ_MAP[String(f.f)] || (grossMode === "payout" ? "quarterly" : null);

    const dep = normalizeDep({
      id: "imp_" + (f.id != null ? String(f.id) : uid()),
      holder,
      bank: cleanStr(f.bank, 200).trim(),
      branch: cleanStr(f.branch, 200).trim(),
      fdNo: cleanStr(f.cert || f.fdNo || f.receipt || "", 200).trim(),
      principal: toNumber(f.P != null ? f.P : (f.principal != null ? f.principal : f.amount), 0),
      rate: toNumber(f.r != null ? f.r : (f.rate != null ? f.rate : f.interestRate), 0),
      startDate: bsKey(startObj.y, startObj.m, startObj.d),
      maturityDate: bsKey(matObj.y, matObj.m, matObj.d),
      durationValue: Math.round(months),
      durationUnit: "months",
      payout,
      compounding,
      holderType: /pvt|private|ltd|limited|company|co\.|bank|finance|organi[sz]ation|institute|\binc\b/i.test(String(f.holder || f.name || "")) ? "organization" : "individual",
      certStatus: ["obtained", "yes", "true", "1"].includes(String(f.cert || f.certificate || "").toLowerCase()) ? "obtained" : "notYet",
      tdsRate: f.tds != null && f.tds !== "" ? toNumber(f.tds, 0) : null,   // stored rate wins; blank → settings default
      status: /close|mature/i.test(String(f.status || "")) ? String(f.status).toLowerCase() : "active",
      notes: [f.tag, f.nominee ? "Nominee: " + cleanStr(f.nominee, 200) : "", f.note, f.remarks, payoutFreq ? "payout:" + payoutFreq : ""]
        .filter(Boolean).map(x => cleanStr(x, 500)).join(" · "),
      tags: f.tag ? [cleanStr(f.tag, 80)] : [],
      source: { app: "fd-manager-nepal", id: f.id != null ? String(f.id) : null, profile: profileName || null, startKind }
    });
    attachCert(dep, f.certFile || f.certificate || f.file, holder);
    return dep;
  };

  if (isFdnpBackup(raw)) {
    meta.detected = "fd-manager-nepal";
    const profiles = Array.isArray(raw.profiles) ? raw.profiles
      : Array.isArray(raw) ? [{ name: "Imported", fds: raw }]
        : [{ name: raw.profile || "Imported", fds: raw.fds || raw.deposits || [] }];
    profiles.forEach(pr => {
      const name = (pr.name || pr.id || "Profile").toString();
      const fds = Array.isArray(pr.fds) ? pr.fds : (Array.isArray(pr.deposits) ? pr.deposits : []);
      meta.profiles.push({ id: pr.id, name, count: fds.length });
      fds.forEach(f => {
        const dep = fromFdnpItem(f, name);
        if (dep.principal > 0 || dep.holder) deposits.push(dep);
      });
    });
    // templates are folded in as holder presets in the UI, nothing to store
    return { deposits, certificates, meta };
  }

  /* ---------- native / generic ---------- */
  meta.detected = "native";
  const arr = Array.isArray(raw) ? raw : (raw.deposits || raw.fds || raw.data || []);
  arr.forEach(x => {
    if (!x) return;
    if (x.P != null || x.months != null) { // mixed file
      const dep = fromFdnpItem(x, raw.profile || null);
      if (dep.principal > 0 || dep.holder) deposits.push(dep);
      return;
    }
    const dep = normalizeDep({ ...x, id: x.id && String(x.id).startsWith("fd_") ? x.id : "imp_" + (x.id != null ? x.id : uid()) });
    deposits.push(dep);
    if (x.certFile) attachCert(dep, x.certFile, dep.holder);
  });
  return { deposits, certificates, meta };
}

/** Human summary of a parsed backup, used by the preview sheet */
function describeBackup(parsed) {
  const list = parsed.deposits;
  const T = list.reduce((a, d) => {
    const m = depositMath(d, todayBs());
    a.p += d.principal; a.i += m ? m.accrued : 0; a.m += m ? m.maturityAmount : 0;
    a.banks.add(d.bank); a.holders.add(d.holder);
    return a;
  }, { p: 0, i: 0, m: 0, banks: new Set(), holders: new Set() });
  const dates = list.map(d => d.startDate).sort();
  return {
    count: list.length,
    principal: T.p, accrued: T.i, maturity: T.m,
    banks: [...T.banks].filter(Boolean),
    holders: [...T.holders].filter(Boolean),
    from: dates[0], to: dates[dates.length - 1],
    certs: parsed.certificates.length,
    profiles: parsed.meta.profiles || [],
    detected: parsed.meta.detected,
    app: parsed.meta.app, exported: parsed.meta.exported
  };
}

/* ===========================================================
   Backup import UI: preview, profile→holder, date basis,
   duplicate detection, merge / replace
   =========================================================== */

const IMPORT_STATE = { parsed: null, mode: "merge", opts: { dateMode: "auto", profileMap: {}, keepIds: true } };

function importBackupFlow() {
  const inp = document.createElement("input");
  inp.type = "file"; inp.accept = "application/json,.json"; inp.style.display = "none";
  document.body.appendChild(inp);
  inp.addEventListener("cancel", () => inp.remove());
  inp.onchange = async () => {
    const f = inp.files && inp.files[0];
    inp.remove();
    if (!f) return;
    try {
      if (f.size > 32 * 1024 * 1024) throw new Error("Backup file is larger than 32 MB");
      const txt = await readTextFile(f);
      const raw = JSON.parse(txt.replace(/^\ufeff/, ""));
      if (raw && raw.encrypted) { await restoreEncrypted(raw, f.name); return; }
      openImportPreview(raw, f.name);
    } catch (e) {
      toast("फाइल पढ्न सकिएन / Could not read the file: " + e.message, { type: "error" });
    }
  };
  inp.click();
}

/** duplicate detection: same holder + bank + principal + rate + start */
function importDuplicates(deposits) {
  const keys = new Set(S.deps.map(d => [d.holder.toLowerCase(), (d.bank || "").toLowerCase(), d.principal, d.rate, d.startDate].join("|")));
  return deposits.map(d => ({ dep: d, dup: keys.has([d.holder.toLowerCase(), (d.bank || "").toLowerCase(), d.principal, d.rate, d.startDate].join("|")) }));
}

function openImportPreview(raw, filename) {
  // reset per import
  IMPORT_STATE.mode = "merge";
  IMPORT_STATE.opts = { dateMode: "auto", profileMap: {}, keepIds: true };
  const redraw = () => {
    let parsed;
    try { parsed = convertBackup(raw, IMPORT_STATE.opts); }
    catch (err) { toast("Invalid backup: " + err.message, { type: "error" }); return; }
    IMPORT_STATE.parsed = parsed;
    const sum = describeBackup(parsed);
    const dup = importDuplicates(parsed.deposits);
    const dupCount = dup.filter(d => d.dup).length;
    const L = (ne, en) => (LANG === "ne" ? ne : en);

    const profileNames = [...new Set(parsed.deposits.map(d => d.source && d.source.profile).filter(Boolean))];
    const holderCount = {};
    parsed.deposits.forEach(d => holderCount[d.holder] = (holderCount[d.holder] || 0) + 1);
    const currentHolders = [...new Set(S.deps.map(d => d.holder))];
    const holderOptions = [...new Set([...currentHolders, ...Object.keys(holderCount)])].filter(Boolean).sort();

    const html = `
    <div class="import-flow">
      <div class="quick-banner">
        <span class="qb-ico">⤒</span>
        <div><b>${L("ब्याकअप पहिचान भयो", "Backup recognised")}</b>
        <p>${esc(sum.app || "unknown")}${sum.exported ? " · " + esc(sum.exported) : ""} · ${esc(filename || "")}</p></div>
      </div>

      <div class="imp-summary">
        <div><span>${t("fdCount")}</span><b>${fmtNum(sum.count)}</b></div>
        <div><span>${t("totalPrincipal")}</span><b>${fmtMoneyShort(sum.principal)}</b></div>
        <div><span>${L("संस्था", "Institutions")}</span><b>${fmtNum(sum.banks.length)}</b></div>
        <div><span>${L("प्रमाणपत्र", "Certificates")}</span><b>${fmtNum(sum.certs)}</b></div>
      </div>

      ${profileNames.length ? `<div class="imp-block">
        <div class="imp-block-head"><b>${L("प्रोफाइल → खातावाला", "Profile → account holder")}</b>
          <small>${L("तपाईंको अन्य एपका प्रोफाइललाई यहाँको खातावालामा जोड्नुहोस्", "Map the other app's profiles onto holder names here")}</small></div>
        ${profileNames.map(p => `<div class="imp-map-row">
          <span class="imp-prof">${esc(p)}</span><span class="imp-arrow">→</span>
          <input class="input" data-prof="${esc(p)}" list="impHolders" value="${esc(IMPORT_STATE.opts.profileMap[p] != null ? IMPORT_STATE.opts.profileMap[p] : p)}">
        </div>`).join("")}
        <datalist id="impHolders">${holderOptions.map(h => `<option value="${esc(h)}">`).join("")}</datalist>
      </div>` : ""}

      <div class="imp-block">
        <div class="imp-block-head"><b>${L("मिति आधार", "Date basis")}</b>
          <small>${L("ब्याकअपका मिति कुन पात्रोमा छन्?", "Which calendar are the backup dates written in?")}</small></div>
        <div class="seg wide">
          ${[["auto", L("स्वतः पहिचान", "Auto-detect")], ["bs", "BS"], ["ad", "AD"]].map(([k, l]) =>
            `<button class="seg-btn ${IMPORT_STATE.opts.dateMode === k ? "on" : ""}" data-dm="${k}">${l}</button>`).join("")}
        </div>
        <p class="hint inline">${dateBasisHint(parsed, L)}</p>
      </div>

      <div class="imp-block">
        <div class="imp-block-head"><b>${L("के गर्ने?", "What should happen?")}</b></div>
        <label class="radio"><input type="radio" name="imode" value="merge" ${IMPORT_STATE.mode === "merge" ? "checked" : ""}>
          <span><b>${L("गाभ्ने (Merge)", "Merge")}</b><small>${L("नयाँ थप्ने, दोहोरिएका भए अद्यावधिक गर्ने", "Add new ones, update duplicates")}</small></span></label>
        <label class="radio"><input type="radio" name="imode" value="append" ${IMPORT_STATE.mode === "append" ? "checked" : ""}>
          <span><b>${L("थप्ने मात्र (Append)", "Append only")}</b><small>${L("सबै नयाँ प्रविष्टि बनाउने", "Always create new entries")}</small></span></label>
        <label class="radio"><input type="radio" name="imode" value="replace" ${IMPORT_STATE.mode === "replace" ? "checked" : ""}>
          <span><b>${L("पुनःस्थापना (Replace)", "Replace everything")}</b><small>${L("हालको डाटा मेटेर ब्याकअप राख्ने", "Erase current data, keep the backup")}</small></span></label>
        ${dupCount ? `<p class="hint inline warn">⚠ ${fmtNum(dupCount)} ${L("प्रविष्टि पहिले नै छन् (उही नाम, बैंक, साँवा, दर, सुरु मिति)", "entries already exist (same holder, bank, principal, rate, start)")}</p>` : ""}
      </div>

      <div class="imp-block">
        <div class="imp-block-head"><b>${L("पूर्वावलोकन", "Preview")}</b><span class="muted sm">${fmtNum(Math.min(8, parsed.deposits.length))} / ${fmtNum(parsed.deposits.length)}</span></div>
        <div class="imp-preview">${dup.slice(0, 8).map(({ dep, dup: isDup }) => `
          <div class="imp-prow">
            <div class="imp-pmain">
              <b>${esc(dep.holder)}</b>
              <small>${esc(dep.bank || "—")}</small>
              <span>${fmtMoney(dep.principal, 0)} · ${fmtNum(dep.rate, 2)}% · ${esc(bsKeyToShort(dep.startDate))} → ${esc(bsKeyToShort(dep.maturityDate))}</span>
            </div>
            ${isDup ? `<span class="chip matured">${L("दोहोरो", "dup")}</span>` : `<span class="chip active">${L("नयाँ", "new")}</span>`}
          </div>`).join("")}</div>
        ${parsed.deposits.length > 8 ? `<p class="hint inline">+ ${fmtNum(parsed.deposits.length - 8)} ${L("अरू", "more")}</p>` : ""}
      </div>

      <div class="sticky-actions">
        <button class="btn ghost" data-cancel>${t("cancel")}</button>
        <button class="btn primary" id="impGo">⤒ ${L("आयात गर्नुहोस्", "Import")} ${fmtNum(parsed.deposits.length)}</button>
      </div>
    </div>`;

    const w = Modal.open(html, { title: "⤒ " + t("backup") + " → " + t("app"), size: "md", sub: L("अर्को एपको ब्याकअप यहाँ पढ्न मिल्छ", "Backups from other FD apps can be imported here") });

    $$("input[name=imode]", w).forEach(r => r.onchange = () => { if (r.checked) IMPORT_STATE.mode = r.value; });
    $$("[data-dm]", w).forEach(b => b.onclick = () => { IMPORT_STATE.opts.dateMode = b.dataset.dm; redraw(); });
    $$("[data-prof]", w).forEach(inp => inp.onchange = () => {
      const mapped = inp.value.trim() || inp.dataset.prof;
      IMPORT_STATE.opts.profileMap[inp.dataset.prof] = mapped;
      // Re-run the converter so the preview, duplicate count and summary all
      // reflect the mapping. Modal.open() replaces the old modal atomically.
      const body = $(".modal-body", w), scroll = body ? body.scrollTop : 0;
      redraw();
      const next = Modal._el, nextBody = next && $(".modal-body", next);
      if (nextBody) nextBody.scrollTop = scroll;
      toast(`${inp.dataset.prof} → ${mapped}`, { type: "info", duration: 1800 });
    });
    $("[data-cancel]", w).onclick = () => Modal.close();
    $("#impGo", w).onclick = async () => {
      const modeEl = $$("input[name=imode]", w).find(r => r.checked);
      const mode = modeEl ? modeEl.value : "merge";
      let parsed3;
      try { parsed3 = convertBackup(raw, IMPORT_STATE.opts); }
      catch (err) { toast("Invalid backup: " + err.message, { type: "error" }); return; }
      try { await runImport(parsed3, mode); }
      catch (err) { toast("Import failed: " + err.message, { type: "error" }); return; }
      Modal.close();
    };
  };
  redraw();
}

function dateBasisHint(parsed, L) {
  const kinds = parsed.deposits.map(d => d.source && d.source.startKind).filter(Boolean);
  const ad = kinds.filter(k => k === "ad").length, bs = kinds.filter(k => k === "bs").length;
  if (!kinds.length) return "";
  if (ad && !bs) return L(`सबै मिति AD (ग्रेगोरियन) देखिए — BS मा रूपान्तरण हुनेछ।`, `All dates look Gregorian (AD) — they will be converted to BS.`);
  if (bs && !ad) return L(`सबै मिति पहिले नै BS मा छन्।`, `All dates are already BS.`);
  return L(`${fmtNum(bs)} BS र ${fmtNum(ad)} AD मिति भेटियो — मिश्रित।`, `${bs} BS and ${ad} AD dates found — mixed.`);
}

async function runImport(parsed, mode) {
  const L = (ne, en) => (LANG === "ne" ? ne : en);
  const map = IMPORT_STATE.opts.profileMap || {};
  const clean = parsed.deposits.map(d => {
    const copy = normalizeDep(d);
    if (copy.source && copy.source.profile && map[copy.source.profile]) copy.holder = cleanStr(map[copy.source.profile], 200);
    return copy;
  });
  const ops = [];
  let attachments = (parsed.certificates || []).map(sanitizeAttachment).filter(Boolean);
  let toWrite = [], nextDeps, added = 0, updated = 0;
  let clearedAux = false;
  if (mode === "replace") {
    ops.push({ type: "deposits.clear" }, { type: "attachments.clear" });
    ["receipts", "loans", "rateQuotes", "tdsCerts", "trash", "interestRuns", "calcScenarios"].forEach(k =>
      ops.push({ type: "kv.set", key: k, value: [] }));
    ops.push({ type: "kv.set", key: "brand", value: {} },
             { type: "kv.set", key: "memory", value: null },
             { type: "kv.set", key: "aiBench", value: null },
             { type: "kv.set", key: "taxRates", value: { ...TAX_DEFAULTS } },
             { type: "kv.set", key: "lastExport", value: null });
    clearedAux = true;
    toWrite = clean.slice();
    nextDeps = clean.slice();
    added = clean.length;
  } else if (mode === "append") {
    const depIdMap = new Map();
    const attIdMap = new Map();
    const nowIso = new Date().toISOString();
    const fresh = clean.map(d => {
      const newDepId = uid();
      depIdMap.set(d.id, newDepId);
      const certs = Array.isArray(d.certificates) ? d.certificates.map(c => {
        if (!c || typeof c !== "object") return c;
        const newAttId = "att_" + uid();
        if (c.id) attIdMap.set(c.id, newAttId);
        return { ...c, id: newAttId };
      }) : [];
      return normalizeDep({ ...d, id: newDepId, certificates: certs, createdAt: nowIso });
    });
    attachments = attachments.map(a => {
      const newId = attIdMap.get(a.id) || ("att_" + uid());
      const newDepId = depIdMap.get(a.depositId) || a.depositId;
      return { ...a, id: newId, depositId: newDepId };
    });
    toWrite = fresh;
    nextDeps = [...fresh, ...S.deps];
    added = fresh.length;
  } else {
    const byKey = new Map(S.deps.map(d => [naturalKey(d), d]));
    const bySrcId = new Map();
    S.deps.forEach(x => { if (x.source && x.source.id) bySrcId.set(x.source.id, x); });
    const writtenById = new Map();
    clean.forEach(d => {
      const nk = naturalKey(d);
      const srcId = d.source && d.source.id;
      const existing = byKey.get(nk) || (srcId ? bySrcId.get(srcId) : null);
      if (existing) {
        const merged = normalizeDep({ ...existing, ...d, id: existing.id, createdAt: existing.createdAt });
        if (!writtenById.has(existing.id)) updated++;
        writtenById.set(existing.id, merged);
        byKey.set(nk, merged);
        if (srcId) bySrcId.set(srcId, merged);
      } else {
        added++;
        writtenById.set(d.id, d);
        byKey.set(nk, d);
        if (srcId) bySrcId.set(srcId, d);
      }
    });
    toWrite = [...writtenById.values()];
    nextDeps = mergeById(S.deps, toWrite);
  }
  ops.push({ type: "deposits.putMany", value: toWrite });
  attachments.forEach(a => ops.push({ type: "attachments.put", value: a }));
  await Store.commit(ops);
  S.deps = nextDeps;
  if (clearedAux) {
    S.receipts = []; S.loans = []; S.rateQuotes = []; S.tdsCerts = [];
    S.trash = []; S.interestRuns = []; S.calcScenarios = [];
    S.brand = {}; S.memory = null; S.aiBench = null;
    S.taxRates = { ...TAX_DEFAULTS }; S.lastExport = null;
    S.calcHub.selectedScenarioId = null;
    aiApplyBenchmark(null);
  }
  await logAudit("import", `${added} added, ${updated} updated (${parsed.meta.detected})`);
  render();
  toast(`⤒ ${L("आयात सम्पन्न", "Import complete")} · ${fmtNum(added)} ${L("नयाँ", "new")}${updated ? ", " + fmtNum(updated) + " " + L("अद्यावधिक", "updated") : ""}${attachments.length ? " · " + fmtNum(attachments.length) + " 📎" : ""}`, { type: "success", duration: 5200 });
}

function naturalKey(d) {
  return [d.holder.toLowerCase(), (d.bank || "").toLowerCase(), d.principal, d.rate, d.startDate].join("|");
}

/* ---------------- attachments viewer ---------------- */
async function openCertificates(depId) {
  const dep = S.deps.find(d => d.id === depId);
  if (!dep) return;
  const list = dep.certificates || [];
  if (!list.length) { toast(LANG === "ne" ? "कुनै प्रमाणपत्र छैन — सम्पादन फारमबाट थप्नुहोस्" : "No certificates — add one from the edit form"); return; }
  const cards = await Promise.all(list.map(async c => {
    const a = await Store.attachGet(c.id);
    const payload = a ? safeBase64(a.b64) : "";
    const mime = a ? safeMimeType(a.mime) : "";
    const isImg = mime.startsWith("image/") && mime !== "image/svg+xml";
    const src = payload && isImg ? `data:${mime};base64,${payload}` : "";
    const thumb = src
      ? `<img src="${esc(src)}" alt="${esc(c.name)}" loading="lazy">`
      : (payload ? `<div class="cert-missing cert-doc">${mime === "application/pdf" ? "PDF" : "FILE"}</div>` : `<div class="cert-missing">?</div>`);
    return `<figure class="cert-card">
      ${thumb}
      <figcaption><b>${esc(c.name)}</b><small>${Math.round((c.size || 0) / 1024)} KB</small>
        <div class="cert-actions">
          <button class="btn ghost sm" data-certsave="${esc(c.id)}">⤓ ${LANG === "ne" ? "डाउनलोड" : "Download"}</button>
          <button class="btn ghost sm" data-certdel="${esc(c.id)}">🗑</button>
        </div>
      </figcaption></figure>`;
  }));
  Modal.open(`<div class="cert-grid">${cards.join("")}</div>`, {
    title: `📎 ${t("certificates")} — ${dep.holder || ""}`, size: "md", sheet: true,
    onMount(w) {
      $$("[data-certsave]", w).forEach(b => b.onclick = async () => {
        const a = await Store.attachGet(b.dataset.certsave);
        if (!a) return;
        const payload = safeBase64(a.b64);
        if (!payload) { toast("Invalid attachment", { type: "error" }); return; }
        let bin;
        try { bin = atob(payload); }
        catch (_) { toast("Invalid attachment", { type: "error" }); return; }
        const arr = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
        downloadBlob(new Blob([arr], { type: safeMimeType(a.mime) }), a.name);
      });
      $$("[data-certdel]", w).forEach(b => b.onclick = async () => {
        const id = b.dataset.certdel;
        const nextCerts = (dep.certificates || []).filter(c => c.id !== id);
        const updatedDep = { ...dep, certificates: nextCerts };
        await Store.commit([
          { type: "attachments.remove", id },
          { type: "deposits.put", value: updatedDep }
        ]);
        dep.certificates = nextCerts;
        Modal.close(); setTimeout(() => openCertificates(depId), 150);
      });
    }
  });
}

/** Attach a certificate image/PDF to a deposit from the form */
function attachCertificateFile(file, dep, onDone, opts) {
  if (!file) return;
  if (file.size > 4 * 1024 * 1024) { toast("4 MB भन्दा सानो फाइल राख्नुहोस्", { type: "error" }); return; }
  const defer = !!(opts && opts.deferStore);
  const rd = new FileReader();
  rd.onload = async () => {
    const b64 = String(rd.result).split(",")[1] || "";
    const id = "att_" + uid();
    const att = sanitizeAttachment({ id, depositId: dep.id, name: file.name, mime: file.type || "application/octet-stream", size: file.size, b64 });
    if (!att) { toast("Could not read the attachment", { type: "error" }); return; }
    if (!defer) await Store.attachPut(att);
    dep.certificates = [...(dep.certificates || []), { id, name: att.name, mime: att.mime, size: att.size }];
    if (onDone) onDone(dep.certificates, att);
  };
  rd.readAsDataURL(file);
}

/* ===========================================================
   Export / backup / restore / audit
   =========================================================== */
async function buildBackupData({ includeBlobs = true } = {}) {
  const atts = includeBlobs ? await Store.attachAll().catch(() => []) : [];
  const runs = await Store.kvGet("interestRuns", []).catch(() => []);
  // profiles keeping the imported grouping intact, so a re-import stays organised
  const profileMap = {};
  S.deps.forEach(d => {
    const key = (d.source && d.source.profile) || d.holder || "Default";
    profileMap[key] = profileMap[key] || { id: key, name: key, fds: [] };
    profileMap[key].fds.push({
      id: d.id, holder: d.holder, bank: d.bank, branch: d.branch, fdNo: d.fdNo,
      principal: d.principal, rate: d.rate, startDate: d.startDate, maturityDate: d.maturityDate,
      durationValue: d.durationValue, durationUnit: d.durationUnit,
      payout: d.payout, compounding: d.compounding, tdsRate: effectiveTdsRate(d),
      holderType: d.holderType === "organization" ? "Organisation" : "Individual", certStatus: d.certStatus,
      status: d.status, notes: d.notes, tags: d.tags, certificates: d.certificates || []
    });
  });
  const brand = S.brand || {};
  return {
    app: "FD Manager", appVersion: 3,
    developer: "Santosh Phuyal",
    settings: { lang: S.lang, num: S.num, accent: S.accent, memory: S.memory },
    count: S.deps.length,
    deposits: S.deps,
    profiles: Object.values(profileMap),
    interestRuns: runs,
    calcScenarios: S.calcScenarios || [],
    attachments: atts,
    receipts: S.receipts || [],
    loans: S.loans || [],
    rateQuotes: S.rateQuotes || [],
    tdsCerts: S.tdsCerts || [],
    trash: S.trash || [],
    brand: includeBlobs ? brand : { ...brand, logo: "" },
    taxRates: S.taxRates || { ...TAX_DEFAULTS },
    aiBench: S.aiBench || null,
    templates: []
  };
}

async function backupJson() {
  const data = await buildBackupData({ includeBlobs: true });
  const atts = data.attachments || [];
  const payload = {
    app: data.app, appVersion: data.appVersion,
    exportedAt: new Date().toISOString(),
    exportedBs: bsKey(todayBs().y, todayBs().m, todayBs().d),
    ...data
  };
  downloadText(JSON.stringify(payload), `fd-manager-backup-${stamp()}.json`, "application/json");
  S.lastExport = new Date().toISOString();
  Store.kvSet("lastExport", S.lastExport).catch(() => {});
  logAudit("backup", `${S.deps.length} deposits`);
  toast(t("backup") + " ⤓ " + fmtNum(S.deps.length) + " " + t("fdCount") + (atts.length ? " · 📎 " + fmtNum(atts.length) : ""), { type: "success" });
}

/** Build one atomic commit and the matching in-memory state for a backup. */
function buildBackupCommit(data, list, mode) {
  const replace = mode === "replace";
  const ops = [], next = {};
  const unique = [...new Map(list.map(d => [d.id, d])).values()];
  if (replace) {
    ops.push({ type: "deposits.clear" }, { type: "attachments.clear" });
    ["receipts", "loans", "rateQuotes", "tdsCerts", "trash", "interestRuns", "calcScenarios"].forEach(k =>
      ops.push({ type: "kv.set", key: k, value: [] }));
    ops.push({ type: "kv.set", key: "brand", value: {} },
             { type: "kv.set", key: "memory", value: null },
             { type: "kv.set", key: "aiBench", value: null },
             { type: "kv.set", key: "taxRates", value: { ...TAX_DEFAULTS } },
             { type: "kv.set", key: "lastExport", value: null });
    next.receipts = []; next.loans = []; next.rateQuotes = [];
    next.tdsCerts = []; next.trash = []; next.interestRuns = [];
    next.brand = {}; next.memory = null; next.aiBench = null;
    next.taxRates = { ...TAX_DEFAULTS }; next.lastExport = null;
    next.calcScenarios = [];
    next.deps = unique.slice();
  } else {
    next.deps = mergeById(S.deps, unique);
  }
  ops.push({ type: "deposits.putMany", value: unique });

  const aux = (key, prop, cap = 1000) => {
    if (!Array.isArray(data[key])) return;
    const incoming = sanitizeAuxRecords(data[key], cap);
    const value = replace ? incoming : mergeById(S[prop] || [], incoming);
    ops.push({ type: "kv.set", key, value });
    next[prop] = value;
  };
  aux("receipts", "receipts");
  aux("loans", "loans");
  aux("rateQuotes", "rateQuotes");
  aux("tdsCerts", "tdsCerts");
  aux("trash", "trash");
  aux("interestRuns", "interestRuns", 40);
  if (Array.isArray(data.calcScenarios)) {
    const incoming = sanitizeCalcScenarios(data.calcScenarios, 100);
    const value = replace ? incoming : mergeById(S.calcScenarios || [], incoming);
    ops.push({ type: "kv.set", key: "calcScenarios", value });
    next.calcScenarios = value;
  }

  if (Array.isArray(data.attachments)) {
    for (const a of data.attachments) {
      const sa = sanitizeAttachment(a);
      if (sa) ops.push({ type: "attachments.put", value: sa });
    }
  }
  const settings = sanitizeSettings(data.settings);
  const rawBrand = (data.brand && typeof data.brand === "object") ? data.brand : settings.brand;
  if (rawBrand) {
    next.brand = sanitizeBrand(replace ? rawBrand : { ...(S.brand || {}), ...rawBrand });
    ops.push({ type: "kv.set", key: "brand", value: next.brand });
  }
  const tax = sanitizeTaxRates(data.taxRates);
  if (tax) {
    next.taxRates = tax;
    ops.push({ type: "kv.set", key: "taxRates", value: tax });
  }
  if (data.aiBench === null && replace) {
    next.aiBench = null;
  } else if (data.aiBench && typeof data.aiBench === "object") {
    const bench = sanitizeBenchmark(data.aiBench);
    if (bench) {
      next.aiBench = bench;
      ops.push({ type: "kv.set", key: "aiBench", value: bench });
    }
  }
  if (settings.memory) {
    next.memory = settings.memory;
    ops.push({ type: "kv.set", key: "memory", value: settings.memory });
  }
  if (settings.lang || settings.num || settings.accent) {
    next.lang = settings.lang || S.lang;
    next.num = settings.num || (settings.lang ? "en" : S.num);
    next.accent = settings.accent || S.accent;
    ops.push({ type: "kv.set", key: "prefs", value: { lang: next.lang, num: next.num, accent: next.accent } });
  }
  return { ops, next };
}
function applyBackupState(next) {
  Object.assign(S, next);
  if ("aiBench" in next) aiApplyBenchmark(next.aiBench);
  if (next.calcScenarios) S.calcHub.selectedScenarioId = null;
  if (next.lang || next.num) applyLang();
  renderShell(); render();
}

function restoreJson() {
  const inp = document.createElement("input");
  inp.type = "file"; inp.accept = "application/json,.json";
  inp.style.display = "none";
  document.body.appendChild(inp);
  inp.addEventListener("cancel", () => inp.remove());
  inp.onchange = async () => {
    const f = inp.files && inp.files[0];
    inp.remove();
    if (!f) return;
    try {
      if (f.size > 32 * 1024 * 1024) throw new Error("Backup file is larger than 32 MB");
      const txt = await readTextFile(f);
      const data = JSON.parse(txt.replace(/^\ufeff/, ""));
      if (data && data.encrypted) { await restoreEncrypted(data, f.name); return; }
      if (!isNativeBackup(data)) { openImportPreview(data, f.name); return; }
      const arr = Array.isArray(data) ? data : (data.deposits || []);
      const scenarioCount = Array.isArray(data.calcScenarios) ? data.calcScenarios.length : 0;
      if (!Array.isArray(arr) || (!arr.length && !scenarioCount)) throw new Error("no deposits or calculator scenarios found");
      const foundLine = LANG === "ne"
        ? `${toNeDigits(arr.length)} निक्षेप · ${toNeDigits(scenarioCount)} परिदृश्य भेटियो — के गर्ने?`
        : `${arr.length} deposits · ${scenarioCount} calculator scenarios found — what should happen?`;
      const choice = await confirmDialog({
        title: t("restore"), confirmText: t("restore"), message: foundLine,
        extra: `<div class="restore-opts">
          <label class="radio"><input type="radio" name="rmode" value="merge" checked><span><b>Merge</b><small>${LANG === "ne" ? "नयाँ थप्ने, उही ID भएको अद्यावधिक गर्ने" : "Add new, update matching IDs"}</small></span></label>
          <label class="radio"><input type="radio" name="rmode" value="replace"><span><b>Replace</b><small>${LANG === "ne" ? "सबै मेटेर ब्याकअपबाट पुनःस्थापना" : "Erase everything, then restore"}</small></span></label>
        </div>`,
        result: w => ($$('input[name=rmode]', w).find(r => r.checked) || {}).value || "merge"
      });
      if (!choice) return;
      const finalMode = choice === "replace" ? "replace" : "merge";
      S.interestRuns = await Store.kvGet("interestRuns", []).catch(() => S.interestRuns || []);
      const list = arr.map(normalizeDep);
      const { ops, next } = buildBackupCommit(data, list, finalMode);
      await Store.commit(ops);
      applyBackupState(next);
      await logAudit("restore", `${list.length} deposits (${finalMode})`);
      toast(`⤒ ${t("restored")} · ${fmtNum(list.length)} ${t("fdCount")} · ${fmtNum(Math.min(scenarioCount, 100))} ${L3("परिदृश्य", "scenarios")}`, { type: "success" });
    } catch (err) {
      toast("Invalid backup file: " + err.message, { type: "error" });
    }
  };
  inp.click();
}

/* ---------------- flattened rows ---------------- */
function exportRows(list) {
  const header = ["Holder", "Bank", "Branch", "FD No", "Principal", "Rate %", "Start (BS)", "Maturity (BS)", "Start (AD)", "Maturity (AD)", "Days", "Duration (months)", "Interest", "TDS", "Maturity amount", "Status", "Payout", "Compounding", "Notes"];
  const rows = list.map(d => {
    const m = d._math || {};
    const s = d._start, mt = d._mat;
    return [
      d.holder, d.bank, d.branch, d.fdNo, d.principal, d.rate,
      s ? bsKey(s.y, s.m, s.d) : (d.startDate || ""),
      mt ? bsKey(mt.y, mt.m, mt.d) : (d.maturityDate || ""),
      s ? formatAd(bsToAd(s.y, s.m, s.d)) : "",
      mt ? formatAd(bsToAd(mt.y, mt.m, mt.d)) : "",
      m.totalDays || 0, (s && mt) ? Math.round(monthsDiffBs(s, mt) * 100) / 100 : "",
      +((m.totalInterest || 0).toFixed(2)), +((m.tds || 0).toFixed(2)), +((m.maturityAmount || 0).toFixed(2)),
      d._status, d.payout, d.compounding, d.notes
    ];
  });
  return { header, rows };
}

function exportCsv(list) {
  const data = list || filtered();
  const { header, rows } = exportRows(data);
  downloadCsvText(toCSV([header, ...rows]), `fd-manager-${stamp()}.csv`);
  logAudit("export_csv", `${data.length}`);
  toast(t("csv") + " ⤓", { type: "success" });
}

function exportExcel(list) {
  const data = list || filtered();
  const { header, rows } = exportRows(data);
  const T = totals(data);
  const summary = [
    [t("totalPrincipal"), T.principal], [t("accrued"), +T.accrued.toFixed(2)],
    [t("maturityValue"), +T.maturity.toFixed(2)], [t("estTax"), +T.tds.toFixed(2)],
    [t("activeFDs"), T.activeCount], [t("matured"), T.matured],
    [t("avgRate") + " %", +T.avgRate.toFixed(3)],
    ["Generated (BS)", bsKey(todayBs().y, todayBs().m, todayBs().d)],
    ["Developer", "Santosh Phuyal"]
  ];
  const blob = buildXlsx([
    { name: "Summary", header: ["Item", "Value"], rows: summary, widths: [30, 22] },
    { name: "Deposits", header, rows, widths: [22, 22, 14, 12, 14, 9, 13, 13, 13, 13, 8, 12, 13, 11, 15, 10, 12, 13, 30] }
  ]);
  downloadBlob(blob, `fd-manager-${stamp()}.xlsx`);
  logAudit("export_xlsx", `${data.length}`);
  toast(t("excel") + " ⤓", { type: "success" });
}

function exportPdfList(list) {
  const data = list || filtered();
  const T = totals(data);
  const tb = todayBs();
  const body = `
    <h1>FD Portfolio Report</h1>
    <p class="sub">As of ${formatBs(tb.y, tb.m, tb.d, "long")} · ${fmtNum(data.length)} deposits</p>
    <div class="psum">
      <div><span>${t("totalPrincipal")}</span><b>${fmtMoneyHybrid(T.principal, 2)}</b></div>
      <div><span>${t("accrued")}</span><b>${fmtMoneyHybrid(T.accrued, 2)}</b></div>
      <div><span>${t("maturityValue")}</span><b>${fmtMoneyHybrid(T.maturity, 2)}</b></div>
      <div><span>${t("estTax")}</span><b>${fmtMoneyHybrid(T.tds, 2)}</b></div>
    </div>
    <table class="pt wide">
      <thead><tr><th style="width:4%">#</th><th style="width:20%">${t("holder")}</th><th style="width:19%">${t("institution")}</th><th class="r" style="width:11%">${t("principal")}</th><th class="r" style="width:7%">Rate</th><th style="width:13%">Maturity (BS)</th><th class="r" style="width:12%">${t("interest")}</th><th class="r" style="width:14%">Maturity amt.</th></tr></thead>
      <tbody>${data.map((d, i) => `<tr>
        <td>${i + 1}</td><td><b>${esc(d.holder)}</b><br><small>${esc(d.fdNo || "")}</small></td>
        <td>${esc(d.bank || "—")}${d.branch ? "<br><small>" + esc(d.branch) + "</small>" : ""}</td>
        <td class="r">${fmtMoneyHybrid(d.principal, 2).replace("Rs ", "")}</td><td class="r">${fmtNum(d.rate, 2)}%</td>
        <td>${d._mat ? d._mat.d + " " + BS_MONTHS_SHORT_EN[d._mat.m - 1] + " " + d._mat.y : "—"}<br><small>${d._mat ? formatAd(bsToAd(d._mat.y, d._mat.m, d._mat.d)) + " AD" : ""}</small></td>
        <td class="r">${fmtNum(d._math.accrued, 2)}</td>
        <td class="r"><b>${fmtNum(d._math.maturityAmount, 2)}</b></td></tr>`).join("")}</tbody>
      <tfoot><tr><td colspan="3"><b>Total</b></td><td class="r"><b>${fmtNum(T.principal, 2)}</b></td><td></td><td></td><td class="r"><b>${fmtNum(T.accrued, 2)}</b></td><td class="r"><b>${fmtNum(T.maturity, 2)}</b></td></tr></tfoot>
    </table>
    <p class="foot-note">${words(T.maturity)}</p>`;
  printHtml("FD Portfolio Report", body, { wide: true });
  logAudit("print_list", `${data.length}`);
}

function exportPdfOne(d) {
  const m = d._math;
  const body = `
    <h1>Fixed Deposit Statement</h1>
    <p class="sub">${esc(d.holder)} ${d.fdNo ? "· FD #" + esc(d.fdNo) : ""}</p>
    <div class="psum">
      <div><span>${t("principal")}</span><b>${fmtMoneyHybrid(d.principal, 2)}</b></div>
      <div><span>${t("rate")}</span><b>${fmtNum(d.rate, 2)}%</b></div>
      <div><span>${t("accrued")}</span><b>${fmtMoneyHybrid(m.accrued, 2)}</b></div>
      <div><span>${t("maturityValue")}</span><b>${fmtMoneyHybrid(m.maturityAmount, 2)}</b></div>
    </div>
    <table class="pt kvp"><tbody>
      <tr><td><b>${t("institution")}</b></td><td>${esc(d.bank || "—")} ${d.branch ? "· " + esc(d.branch) : ""} ${d.fdNo ? "· #" + esc(d.fdNo) : ""}</td></tr>
      <tr><td><b>${t("start")}</b></td><td>${d._start.d} ${BS_MONTHS_EN[d._start.m - 1]} ${d._start.y} BS<br><small>${formatAd(bsToAd(d._start.y, d._start.m, d._start.d), "long")} AD</small></td></tr>
      <tr><td><b>${t("maturity")}</b></td><td>${d._mat.d} ${BS_MONTHS_EN[d._mat.m - 1]} ${d._mat.y} BS<br><small>${formatAd(bsToAd(d._mat.y, d._mat.m, d._mat.d), "long")} AD</small></td></tr>
      <tr><td><b>${t("duration")}</b></td><td>${fmtNum(m.totalDays)} days · ${fmtNum(Math.round(monthsDiffBs(d._start, d._mat) * 100) / 100)} months</td></tr>
      <tr><td><b>${t("payout")}</b></td><td>${t(d.payout === "onMaturity" ? "atEnd" : d.payout)} · ${t(d.compounding === "simple" ? "simple" : d.compounding)}</td></tr>
      <tr><td><b>Interest earned</b></td><td>${fmtMoneyHybrid(m.accrued, 2)} of ${fmtMoneyHybrid(m.totalInterest, 2)}</td></tr>
      <tr><td><b>TDS (${fmtNum(d._tdsRate != null ? d._tdsRate : effectiveTdsRate(d), 1)}%)</b></td><td>${fmtMoneyHybrid(m.tds, 2)}</td></tr>
      <tr><td><b>Net maturity</b></td><td><b>${fmtMoneyHybrid(m.netMaturity, 2)}</b></td></tr>
      <tr><td><b>${t("status")}</b></td><td>${d._status}</td></tr>
      ${d.notes ? `<tr><td><b>${t("notes")}</b></td><td>${esc(d.notes)}</td></tr>` : ""}
    </tbody></table>
    <p class="foot-note">${words(m.maturityAmount)}</p>
    <div class="sign-row"><div>Depositor signature</div><div>Authorised signatory</div></div>`;
  printHtml("FD Statement", body);
}

async function shareDeposit(d) {
  const m = d._math;
  const txt = `FD — ${d.holder}
${d.bank || ""}${d.branch ? " · " + d.branch : ""}${d.fdNo ? " · #" + d.fdNo : ""}
Principal: ${fmtMoney(d.principal, 0)} @ ${d.rate}%
${formatBs(d._start.y, d._start.m, d._start.d, "long")} → ${formatBs(d._mat.y, d._mat.m, d._mat.d, "long")}
Interest: ${fmtMoney(m.totalInterest, 0)} · Maturity: ${fmtMoney(m.maturityAmount, 0)}
— FD Manager`;
  try {
    if (navigator.share) { await navigator.share({ title: "FD " + d.holder, text: txt }); return; }
    await navigator.clipboard.writeText(txt);
    toast(t("copied"), { type: "success" });
  } catch (e) { toast("Share failed", { type: "error" }); }
}

function exportSelection() {
  const list = enriched().filter(d => S.sel.has(d.id));
  Modal.open(`<div class="menu-grid">
    <button class="menu-item" data-m="xlsx"><span>▩</span>${t("excel")}</button>
    <button class="menu-item" data-m="csv"><span>▤</span>${t("csv")}</button>
    <button class="menu-item" data-m="pdf"><span>⎙</span>${t("pdf")}</button>
    <button class="menu-item" data-m="json"><span>{ }</span>JSON</button>
  </div>`, {
    title: `${t("export")} (${list.length})`, size: "sm", sheet: true,
    onMount(w) {
      $$("[data-m]", w).forEach(b => b.onclick = () => {
        Modal.close();
        setTimeout(() => {
          if (b.dataset.m === "xlsx") exportExcel(list);
          if (b.dataset.m === "csv") exportCsv(list);
          if (b.dataset.m === "pdf") exportPdfList(list);
          if (b.dataset.m === "json") downloadText(JSON.stringify({ app: "FD Manager", deposits: list }, null, 2), `fd-selection-${stamp()}.json`, "application/json");
        }, 120);
      });
    }
  });
}

/* ---------------- audit ---------------- */
async function logAudit(type, detail, diff) {
  const e = { ts: new Date().toISOString(), bs: bsKey(todayBs().y, todayBs().m, todayBs().d), type, detail };
  if (diff && diff.length) e.diff = diff;
  try { await Store.auditAdd(e); S.audit.unshift({ ...e, id: Date.now() }); if (S.audit.length > 200) S.audit.pop(); } catch (err) { }
}
/* ===========================================================
   Settings + PIN lock
   =========================================================== */
let DesktopBackupBridge = null;
let AUTO_BACKUP_CTRL = null;

function formatAutoBackupBytes(bytes) {
  const n = Number(bytes) || 0;
  if (n >= 1024 * 1024) return (n / (1024 * 1024)).toFixed(1) + " MB";
  return Math.max(0.1, n / 1024).toFixed(1) + " KB";
}

function formatAutoBackupTime(iso) {
  if (!iso) return "";
  try {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    return d.toLocaleString();
  } catch (_err) {
    return "";
  }
}

function formatAutoBackupStatus(st) {
  const cfg = st.config;
  if (st.running) {
    return { cls: "muted", title: L3("ब्याकअप हुँदैछ…", "Backing up…"), detail: L3("कृपया पर्खनुहोस्", "Please wait") };
  }
  const lastAt = formatAutoBackupTime(cfg.lastBackupAt);
  const checkedAt = formatAutoBackupTime(cfg.lastCheckedAt);
  const loc = cfg.destination === "folder"
    ? (st.dir || cfg.lastLocation || L3("सिंक फोल्डर", "Sync folder"))
    : (cfg.destination === "android" ? st.androidLocation : L3("डाउनलोड", "Downloads"));

  if (cfg.lastStatus === "error") {
    return {
      cls: "err",
      title: L3("पछिल्लो स्वतः ब्याकअप असफल भयो", "Last automatic backup failed"),
      detail: (cfg.lastError || L3("अज्ञात त्रुटि", "Unknown error")) + (lastAt ? " · " + L3("अघिल्लो सफल", "Last saved") + ": " + lastAt : "")
    };
  }
  if (cfg.lastStatus === "needs_folder" || (cfg.enabled && cfg.destination === "folder" && st.dirLoaded && !st.dir)) {
    return {
      cls: "warn",
      title: L3("ब्याकअप फोल्डर छानिएको छैन", "No backup folder chosen"),
      detail: L3("तल \"फोल्डर छान्नुहोस्\" थिचेर Dropbox वा Google Drive सिंक फोल्डर छान्नुहोस्।", "Click \"Choose folder\" below to pick a Dropbox or Google Drive sync folder.")
    };
  }
  if (cfg.lastStatus === "ok" && lastAt) {
    const parts = [];
    if (cfg.lastFilename) parts.push(cfg.lastFilename);
    if (cfg.lastBytes) parts.push(formatAutoBackupBytes(cfg.lastBytes));
    parts.push(loc);
    if (cfg.lastOmittedBlobs) {
      parts.push(cfg.lastOmittedCount
        ? L3(`${fmtNum(cfg.lastOmittedCount)} संलग्न फाइल बिना (>32 MB)`, `without ${cfg.lastOmittedCount} attachments (>32 MB)`)
        : L3("संलग्न फाइल बिना (>32 MB)", "without attachments (>32 MB)"));
    }
    if (cfg.lastPruned > 0) {
      parts.push(L3(`${fmtNum(cfg.lastPruned)} पुरानो हटाइयो`, `pruned ${cfg.lastPruned} old`));
    }
    return {
      cls: cfg.lastOmittedBlobs ? "warn" : "",
      title: L3("पछिल्लो स्वतः ब्याकअप", "Last auto-backup") + ": " + lastAt,
      detail: parts.join(" · ")
    };
  }
  if (cfg.lastStatus === "unchanged") {
    return {
      cls: "",
      title: L3("डाटा परिवर्तन भएको छैन — छोडियो", "Up to date — no changes since last backup"),
      detail: (lastAt ? L3("पछिल्लो बचत", "Last saved") + ": " + lastAt : "") + (checkedAt ? (lastAt ? " · " : "") + L3("जाँच", "Checked") + ": " + checkedAt : "")
    };
  }
  if (cfg.lastStatus === "skipped_empty") {
    return {
      cls: "muted",
      title: L3("ब्याकअप गर्न डाटा छैन", "No data to back up yet"),
      detail: L3("कम्तीमा एउटा निक्षेप वा परिदृश्य थपेपछि स्वतः ब्याकअप हुनेछ।", "Automatic backups will run once you add a deposit or scenario.")
    };
  }
  return {
    cls: "muted",
    title: cfg.enabled
      ? L3("स्वतः ब्याकअप सक्रिय छ", "Automatic backup enabled")
      : L3("स्वतः ब्याकअप बन्द छ", "Automatic backup is off"),
    detail: cfg.enabled
      ? L3(`लक्ष्य: ${loc} · पछिल्ला ${fmtNum(cfg.keep)} प्रति राखिन्छ`, `Destination: ${loc} · keeps last ${cfg.keep} auto-backups`)
      : L3("तपाईंको डाटा आवधिक रूपमा JSON फाइलमा स्वतः बचत गर्न खोल्नुहोस्।", "Turn on to periodically save a timestamped JSON snapshot of all app data.")
  };
}

function renderAutoBackupCard() {
  const ctrl = AUTO_BACKUP_CTRL;
  if (!ctrl) return "";
  const st = ctrl.getState();
  const cfg = st.config;
  const info = formatAutoBackupStatus(st);
  const isDesktop = st.platform === "tauri";
  const isAndroid = st.platform === "android";
  const showFolder = isDesktop || cfg.destination === "folder";
  const folderText = st.dir
    ? esc(st.dir)
    : (isDesktop && !st.dirLoaded ? L3("लोड हुँदैछ…", "Loading…") : L3("कुनै फोल्डर छानिएको छैन", "No folder selected"));
  const intervals = [
    [30, L3("हरेक ३० मिनेट", "Every 30 min")],
    [60, L3("हरेक घण्टा", "Hourly")],
    [360, L3("हरेक ६ घण्टा", "Every 6 hours")],
    [1440, L3("दैनिक (२४ घण्टा)", "Daily")]
  ];
  const destOptions = [];
  if (isDesktop) {
    destOptions.push(`<option value="folder" ${cfg.destination === "folder" ? "selected" : ""}>${L3("सिंक फोल्डर (डेस्कटप)", "Sync folder (desktop)")}</option>`);
  }
  if (isAndroid) {
    destOptions.push(`<option value="android" ${cfg.destination === "android" ? "selected" : ""}>${esc(st.androidLocation)}</option>`);
  }
  destOptions.push(`<option value="download" ${cfg.destination === "download" ? "selected" : ""}>${L3("ब्राउजर डाउनलोड", "Browser download")}</option>`);
  if (!isDesktop) {
    destOptions.push(`<option value="folder" disabled>${L3("सिंक फोल्डर (डेस्कटप एप मात्र)", "Sync folder (desktop app only)")}</option>`);
  }
  const destHint = isDesktop
    ? L3("Dropbox वा Google Drive for desktop को सिंक फोल्डर छान्दा क्लाउडमा आफैं अपलोड हुन्छ — लगइन वा API key चाहिँदैन।", "Point to a Dropbox or Google Drive for desktop sync folder so it uploads automatically — no sign-in or API keys.")
    : (isAndroid
      ? L3(`फाइलहरू सिधै ${st.androidLocation} मा स्वतः बचत हुन्छन्।`, `Files are saved silently to ${st.androidLocation}.`)
      : L3("साधारण ब्राउजरमा डाउनलोड फोल्डरमा फाइल झर्छ; पुराना फाइल स्वतः हटाउन मिल्दैन।", "In a plain browser, files save via download; older downloads are not auto-deleted."));

  return `
  <section class="card" id="autoBackupCard">
    <div class="card-head">
      <h3>⟳ ${L3("स्वतः ब्याकअप", "Automatic backup")}</h3>
      <span class="chip ${cfg.enabled ? "active" : "closed"}" id="abChip">${cfg.enabled ? "ON" : "OFF"}</span>
    </div>
    <div class="backup-info ${info.cls}" id="abStatus">
      <b>${esc(info.title)}</b>
      <span>${esc(info.detail)}</span>
    </div>
    <div class="set-row">
      <div>
        <b>${L3("स्वतः ब्याकअप खोल्नुहोस्", "Enable automatic backup")}</b>
        <small>${L3(`पछिल्ला ${fmtNum(cfg.keep)} स्वतः ब्याकअप राखिन्छ; म्यानुअल ब्याकअप कहिल्यै मेटिँदैन।`, `Keeps the last ${cfg.keep} auto-backups; manual backups are never deleted.`)}</small>
      </div>
      <label class="switch-field ab-toggle">
        <input type="checkbox" id="abEnabled" ${cfg.enabled ? "checked" : ""}>
        <span id="abEnabledLbl">${cfg.enabled ? L3("खुला", "On") : L3("बन्द", "Off")}</span>
      </label>
    </div>
    <div class="set-row">
      <div>
        <b>${L3("अन्तराल", "Interval")}</b>
        <small>${L3("डाटा नबदलिएमा लेखिँदैन", "Skips writing when data is unchanged")}</small>
      </div>
      <select class="select sm" id="abInterval">
        ${intervals.map(([v, label]) => `<option value="${v}" ${cfg.intervalMin === v ? "selected" : ""}>${label}</option>`).join("")}
      </select>
    </div>
    <div class="set-row">
      <div>
        <b>${L3("गन्तव्य", "Destination")}</b>
        <small>${esc(destHint)}</small>
      </div>
      <select class="select sm" id="abDest">
        ${destOptions.join("")}
      </select>
    </div>
    ${showFolder ? `
    <div class="set-row" id="abFolderRow" ${cfg.destination === "folder" ? "" : "hidden"}>
      <div>
        <b>${L3("सिंक फोल्डर", "Sync folder")}</b>
        <small><code class="ab-path" id="abFolderPath">${folderText}</code></small>
      </div>
    </div>` : ""}
    <div class="ab-actions">
      ${isDesktop ? `
      <button class="btn ghost sm" id="abPickDir" type="button" ${cfg.destination === "folder" ? "" : "hidden"}>📁 ${L3("फोल्डर छान्नुहोस्", "Choose folder")}</button>
      <button class="btn ghost sm" id="abClearDir" type="button" ${cfg.destination === "folder" ? "" : "hidden"} ${st.dir ? "" : "disabled"}>✕ ${L3("फोल्डर हटाउनुहोस्", "Clear folder")}</button>` : ""}
      <button class="btn primary sm" id="abRunNow" type="button" ${st.running ? "disabled" : ""}>⟳ ${L3("अहिले ब्याकअप गर्नुहोस्", "Back up now")}</button>
    </div>
    <p class="hint">${L3("स्वतः ब्याकअप इन्क्रिप्ट नभएको v3 JSON फाइल हो (पिन ह्यास समावेश हुँदैन)। ३२ MB भन्दा ठूलो भएमा संलग्न फाइल बिना पुनः प्रयास गरिन्छ।", "Auto-backups are plain v3 JSON snapshots (PIN hashes excluded). Snapshots over 32 MB retry without heavy attachments.")}</p>
  </section>`;
}

function updateAutoBackupUi(root) {
  const ctrl = AUTO_BACKUP_CTRL;
  if (!ctrl) return;
  const scope = root || (typeof document !== "undefined" ? document : null);
  const card = scope ? $("#autoBackupCard", scope) : null;
  if (!card) return;
  const st = ctrl.getState();
  const cfg = st.config;
  const info = formatAutoBackupStatus(st);
  const chip = $("#abChip", card);
  if (chip) {
    chip.className = "chip " + (cfg.enabled ? "active" : "closed");
    chip.textContent = cfg.enabled ? "ON" : "OFF";
  }
  const statusEl = $("#abStatus", card);
  if (statusEl) {
    statusEl.className = "backup-info" + (info.cls ? " " + info.cls : "");
    statusEl.innerHTML = `<b>${esc(info.title)}</b><span>${esc(info.detail)}</span>`;
  }
  const enabledEl = $("#abEnabled", card);
  if (enabledEl) enabledEl.checked = cfg.enabled;
  const enabledLbl = $("#abEnabledLbl", card);
  if (enabledLbl) enabledLbl.textContent = cfg.enabled ? L3("खुला", "On") : L3("बन्द", "Off");
  const intervalEl = $("#abInterval", card);
  if (intervalEl) intervalEl.value = String(cfg.intervalMin);
  const destEl = $("#abDest", card);
  if (destEl) destEl.value = cfg.destination;
  const isFolder = cfg.destination === "folder";
  const folderRow = $("#abFolderRow", card);
  if (folderRow) folderRow.hidden = !isFolder;
  const folderPath = $("#abFolderPath", card);
  if (folderPath) {
    folderPath.textContent = st.dir || (st.platform === "tauri" && !st.dirLoaded
      ? L3("लोड हुँदैछ…", "Loading…")
      : L3("कुनै फोल्डर छानिएको छैन", "No folder selected"));
  }
  const pickBtn = $("#abPickDir", card);
  if (pickBtn) pickBtn.hidden = !isFolder;
  const clearBtn = $("#abClearDir", card);
  if (clearBtn) {
    clearBtn.hidden = !isFolder;
    clearBtn.disabled = !st.dir || st.running;
  }
  const runBtn = $("#abRunNow", card);
  if (runBtn) runBtn.disabled = st.running;
}

function wireAutoBackupCard(view) {
  const ctrl = AUTO_BACKUP_CTRL;
  if (!ctrl) return;
  const enabledEl = $("#abEnabled", view);
  if (enabledEl) enabledEl.onchange = e => {
    ctrl.setEnabled(Boolean(e.target.checked));
    updateAutoBackupUi(view);
  };
  const intervalEl = $("#abInterval", view);
  if (intervalEl) intervalEl.onchange = e => {
    ctrl.setIntervalMin(Number(e.target.value));
    updateAutoBackupUi(view);
  };
  const destEl = $("#abDest", view);
  if (destEl) destEl.onchange = e => {
    ctrl.setDestination(e.target.value);
    updateAutoBackupUi(view);
  };
  const pickBtn = $("#abPickDir", view);
  if (pickBtn) pickBtn.onclick = async () => {
    try {
      const picked = await ctrl.pickDir();
      if (picked) toast(L3("ब्याकअप फोल्डर सुरक्षित गरियो", "Backup folder saved"), { type: "success" });
    } catch (err) {
      toast((err && err.message) ? err.message : String(err), { type: "error" });
    }
    updateAutoBackupUi(view);
  };
  const clearBtn = $("#abClearDir", view);
  if (clearBtn) clearBtn.onclick = async () => {
    try {
      await ctrl.clearDir();
      toast(L3("ब्याकअप फोल्डर हटाइयो", "Backup folder cleared"), { type: "info" });
    } catch (err) {
      toast((err && err.message) ? err.message : String(err), { type: "error" });
    }
    updateAutoBackupUi(view);
  };
  const runBtn = $("#abRunNow", view);
  if (runBtn) runBtn.onclick = async () => {
    updateAutoBackupUi(view);
    const res = await ctrl.run({ manual: true });
    updateAutoBackupUi(view);
    if (res && res.ok && !res.skipped) {
      toast(
        L3("स्वतः ब्याकअप सुरक्षित भयो", "Backup saved") + " · " + res.filename
          + (res.omittedBlobs ? " (" + L3("संलग्न फाइल बिना", "without attachments") + ")" : ""),
        { type: res.omittedBlobs ? "info" : "success" }
      );
    } else if (res && res.reason === "needs_folder") {
      toast(L3("पहिले ब्याकअप फोल्डर छान्नुहोस्", "Choose a backup folder first"), { type: "error" });
    } else if (res && !res.ok) {
      toast(L3("ब्याकअप असफल भयो: ", "Backup failed: ") + (res.error || "error"), { type: "error" });
    }
  };
  const st = ctrl.getState();
  if (st.platform === "tauri" && !st.dirLoaded) {
    ctrl.refreshDir().then(() => updateAutoBackupUi(view)).catch(() => {});
  }
}

function renderSettings(view) {
  const lastExp = S.lastExport ? new Date(S.lastExport) : null;
  const daysSince = lastExp ? Math.floor((Date.now() - lastExp.getTime()) / 86400000) : null;
  const dataSize = new Blob([JSON.stringify(S.deps)]).size;
  view.innerHTML = `
  <div class="card profile-card">
    <div class="pc-grad"></div>
    <div class="pc-body">
      <div class="pc-logo">FD</div>
      <div class="pc-txt"><b>${t("app")}</b><span>${t("tagline")}</span>
        <small>${t("developedBy")} <b>Santosh Phuyal</b></small></div>
      <div class="pc-badge">v${esc(APP_VERSION)}</div>
    </div>
  </div>

  <section class="card">
    <div class="card-head"><h3>⚙ ${t("settings")}</h3></div>
    <div class="set-row">
      <div><b>${t("language")}</b><small>${LANG === "ne" ? "नेपाली / English" : "English / नेपाली"}</small></div>
      <div class="seg">
        <button class="seg-btn ${S.lang === "ne" ? "on" : ""}" data-lang="ne">नेपाली</button>
        <button class="seg-btn ${S.lang === "en" ? "on" : ""}" data-lang="en">English</button>
      </div>
    </div>
    <div class="set-row">
      <div><b>${t("numerals")}</b><small>${LANG === "ne" ? "देवनागरी अंक ०१२३" : "Devanagari numerals"}</small></div>
      <div class="seg">
        <button class="seg-btn ${S.num === "ne" ? "on" : ""}" data-num="ne">०१२</button>
        <button class="seg-btn ${S.num === "en" ? "on" : ""}" data-num="en">012</button>
      </div>
    </div>
    <div class="set-row">
      <div><b>${t("theme")}</b><small>${LANG === "ne" ? "रङ योजना" : "Colour scheme"}</small></div>
      <div class="swatches">
        ${Object.keys(ACCENTS).map(k => `<button class="sw ${S.accent === k ? "on" : ""}" data-accent="${k}" style="background:${ACCENTS[k].grad}" aria-label="${k}"></button>`).join("")}
      </div>
    </div>
  </section>

  <section class="card">
    <div class="card-head"><h3>🔒 ${t("pinLock")}</h3><span class="chip ${S.pinEnabled ? "active" : "closed"}">${S.pinEnabled ? "ON" : "OFF"}</span></div>
    <div class="set-row">
      <div><b>${t("pinLock")}</b><small>${S.pinEnabled ? (LANG === "ne" ? "एप खोल्दा पिन सोधिन्छ" : "PIN required on open") : (LANG === "ne" ? "स्क्रिन लक मात्र — डाटा इन्क्रिप्ट गर्दैन" : "Screen lock only — does not encrypt stored data")}</small></div>
      <button class="btn ${S.pinEnabled ? "ghost" : "primary"} sm" id="pinToggle">${S.pinEnabled ? t("changePin") : t("setPin")}</button>
    </div>
    ${S.pinEnabled ? `
    <div class="set-row">
      <div><b>${LANG === "ne" ? "स्वतः लक" : "Auto-lock"}</b><small>${LANG === "ne" ? "निष्क्रियता पछि लक" : "Lock after inactivity"}</small></div>
      <select class="select sm" id="autoLock">
        ${[[0, "Off"], [1, "1 min"], [5, "5 min"], [15, "15 min"], [30, "30 min"]].map(([v, l]) => `<option value="${v}" ${S.autoLockMin == v ? "selected" : ""}>${l}</option>`).join("")}
      </select>
    </div>
    <div class="set-row">
      <div><b>${t("unlock")}</b><small>${LANG === "ne" ? "अहिले लक गर्नुहोस्" : "Lock right now"}</small></div>
      <button class="btn ghost sm" id="lockNow">🔒 ${t("pinLock")}</button>
    </div>
    <div class="set-row">
      <div><b>${t("removePin")}</b><small>${LANG === "ne" ? "पिन हटाउनुहोस्" : "Disable PIN"}</small></div>
      <button class="btn danger sm" id="pinRemove">${t("removePin")}</button>
    </div>` : ""}
  </section>

  <section class="card">
    <div class="card-head"><h3>⤓ ${t("backup")} / ${t("restore")}</h3></div>
    <div class="backup-info ${daysSince == null || daysSince > 7 ? "warn" : ""}">
      <b>${lastExp ? (LANG === "ne" ? "पछिल्लो ब्याकअप" : "Last backup") + ": " + lastExp.toLocaleDateString() : (LANG === "ne" ? "अझै ब्याकअप गरिएको छैन" : "No backup yet")}</b>
      <span>${lastExp ? (daysSince === 0 ? t("today") : daysSince + " " + (LANG === "ne" ? "दिन अघि" : "days ago")) : (LANG === "ne" ? "JSON ब्याकअप सुरक्षित राख्नुहोस्" : "Keep a JSON backup safe")}</span>
    </div>
    <div class="btn-grid">
      <button class="btn primary" id="bBackup">⤓ ${t("backup")}</button>
      <button class="btn ghost" id="bEncBackup">🔐 ${L3("इन्क्रिप्टेड ब्याकअप", "Encrypted backup")}</button>
      <button class="btn ghost" id="bRestore">⤒ ${t("restore")}</button>
      <button class="btn ghost" id="bImport">⤒ ${t("importBackup")}</button>
      <button class="btn ghost" id="bRun">∑ ${t("interestRun")}</button>
      <button class="btn ghost" id="bMat">⚑ ${t("maturity")}</button>
      <button class="btn ghost" id="bAI">✨ ${t("insights")}</button>
      <button class="btn ghost" id="bRec">₨ ${L3("ब्याज मिलान", "Reconciliation")}</button>
      <button class="btn ghost" id="bVar">≠ ${L3("फरक जाँच", "Variance")}</button>
      <button class="btn ghost" id="bAud">🕘 ${L3("लेखापरीक्षण लग", "Audit trail")}</button>
      <button class="btn ghost" id="bBin">🗑 ${L3("रद्दी टोकरी", "Recycle bin")}</button>
      <button class="btn ghost" id="bRen">🏦 ${L3("बैंक नाम", "Rename bank")}</button>
      <button class="btn ghost" id="bCert">📄 ${L3("प्रमाणपत्र अवस्था", "Certificate register")}</button>
      <button class="btn ghost" id="bXls">▩ ${t("excel")}</button>
      <button class="btn ghost" id="bCsv">▤ ${t("csv")}</button>
      <button class="btn ghost" id="bPdf">⎙ ${t("pdf")}</button>
    </div>
    <p class="hint">${LANG === "ne" ? "ब्याकअप फाइलमा सबै निक्षेप रहन्छ — यसलाई इमेल, गुगल ड्राइभ वा मेमोरी कार्डमा राख्नुहोस्।" : "The backup file contains every deposit — keep it in email, Drive or an SD card."}</p>
  </section>

  ${renderAutoBackupCard()}

  <section class="card">
    <div class="card-head"><h3>▤ ${LANG === "ne" ? "डाटा" : "Data"}</h3></div>
    <div class="set-row">
      <div><b>${fmtNum(S.deps.length)} ${t("fdCount")}</b><small>${LANG === "ne" ? "आकार" : "Size"}: ${(dataSize / 1024).toFixed(1)} KB · ${t("offlineReady")}</small></div>
    </div>
    <div class="btn-grid">
      <button class="btn ghost" id="dSample">${LANG === "ne" ? "नमुना डाटा हाल्ने" : "Load sample data"}</button>
      <button class="btn danger" id="dClear">🗑 ${t("clearAll")}</button>
    </div>
  </section>

  ${renderBrandCard()}

  <section class="card">
    <div class="card-head"><h3>% ${LANG === "ne" ? "कर (टीडीएस) दर" : "Tax (TDS) rates"}</h3>
      <span class="chip soft">${LANG === "ne" ? "नयाँ निक्षेपमा लागू" : "applies to new FDs"}</span></div>
    <p class="hint pad-x">${LANG === "ne"
      ? `आयकर ऐन अनुसार बैंकले ब्याजमा व्यक्तिको ${fmtPct(taxRates().individual, 2)}% र संस्थाको ${fmtPct(taxRates().organization, 2)}% टीडीएस कट्टा गर्छ (आ.व. २०८०/८१ देखि)। निक्षेप प्रविष्टिमा व्यक्ति वा संस्था छान्दा यही दर स्वतः भरिन्छ; कुनै निक्षेपमा फरक दर छ भने फारममै परिवर्तन गर्न सकिन्छ।`
      : `Under the Income Tax Act banks withhold ${fmtPct(taxRates().individual, 2)}% for resident individuals and ${fmtPct(taxRates().organization, 2)}% for companies (from FY 2080/81). Picking individual or organisation in the entry form prefills this rate; any single FD can still override it.`}</p>
    <div class="set-row">
      <div><b>${LANG === "ne" ? "व्यक्ति" : "Individual"}</b><small>${LANG === "ne" ? "ब्याज आयमा कट्टा हुने दर" : "on interest income"}</small></div>
      <div class="bench-inputs"><input class="input" id="taxInd" inputmode="decimal" value="${fmtNum(taxRates().individual, 2)}"><span>%</span></div>
    </div>
    <div class="set-row">
      <div><b>${LANG === "ne" ? "संस्था" : "Organisation"}</b><small>${LANG === "ne" ? "कम्पनी / संस्थाको दर" : "company / institution rate"}</small></div>
      <div class="bench-inputs"><input class="input" id="taxOrg" inputmode="decimal" value="${fmtNum(taxRates().organization, 2)}"><span>%</span></div>
    </div>
    <div class="btn-grid">
      <button class="btn primary" id="taxSave">✓ ${t("save")}</button>
      <button class="btn ghost" id="taxReset">↺ ${t("reset")}</button>
      <button class="btn ghost" id="taxApply">⟳ ${LANG === "ne" ? "सबै निक्षेपमा लागू" : "Apply to all FDs"}</button>
    </div>
  </section>

  <section class="card">
    <div class="card-head"><h3>✨ ${t("insights")} — ${LANG === "ne" ? "दर सन्दर्भ" : "rate benchmark"}</h3>
      <span class="chip soft">AI</span></div>
    <p class="hint" style="padding:0 18px 10px">${LANG === "ne"
      ? "विश्लेषणले यही दायरालाई सन्दर्भ मान्छ। बजार दर परिवर्तन भएमा यहाँ अद्यावधिक गर्नुहोस्।"
      : "The analysis compares your rates against these ranges. Update them as market rates move."}</p>
    ${[["short", LANG === "ne" ? "छोटो (६ महिनासम्म)" : "Short (≤6 months)"], ["mid", LANG === "ne" ? "मध्यम (६–१५ महिना)" : "Mid (6–15 months)"], ["long", LANG === "ne" ? "लामो (१५+ महिना)" : "Long (15+ months)"]].map(([k, l]) => `
      <div class="set-row bench-row">
        <div><b>${l}</b><small>${LANG === "ne" ? "न्यूनतम – अधिकतम दर (%)" : "min – max rate (%)"}</small></div>
        <div class="bench-inputs">
          <input class="input" id="bm_${k}_min" inputmode="decimal" value="${AI_BENCHMARK[k].min}">
          <span>–</span>
          <input class="input" id="bm_${k}_max" inputmode="decimal" value="${AI_BENCHMARK[k].max}">
        </div>
      </div>`).join("")}
    <div class="btn-grid">
      <button class="btn primary" id="bmSave">✓ ${t("save")}</button>
      <button class="btn ghost" id="bmReset">↺ ${t("reset")}</button>
      <button class="btn ghost" id="bmRun">✨ ${LANG === "ne" ? "अहिले विश्लेषण" : "Analyse now"}</button>
      <button class="btn ghost" id="bmFromQuotes">⚑ ${LANG === "ne" ? "दर ट्र्याकरबाट" : "From rate quotes"}</button>
    </div>
  </section>

  <section class="card">
    <div class="card-head"><h3>ℹ ${LANG === "ne" ? "जानकारी" : "About"}</h3></div>
    <div class="kv-table">
      <div class="kv"><span>${t("developedBy")}</span><div><b>Santosh Phuyal</b></div></div>
      <div class="kv"><span>${LANG === "ne" ? "संस्करण" : "Version"}</span><div>${esc(APP_VERSION)} (${(S.storageMode || STORAGE_MODE) === "api" ? "single-file, FastAPI-connected" : "single-file, offline"})</div></div>
      <div class="kv"><span>BS ${LANG === "ne" ? "दायरा" : "range"}</span><div>2000 – 2199 BS</div></div>
      <div class="kv"><span>${LANG === "ne" ? "भण्डारण" : "Storage"}</span><div>${(S.storageMode || STORAGE_MODE) === "api" ? (LANG === "ne" ? "FastAPI सर्भर (SQLite)" : "FastAPI backend (SQLite)") : (S.storageMode || STORAGE_MODE) === "indexeddb" ? "IndexedDB" : (S.storageMode || STORAGE_MODE) === "localStorage" ? "localStorage fallback" : "unavailable (read-only)"}${(S.storageMode || STORAGE_MODE) === "api" ? (getApiToken() ? ` · <button class="btn ghost sm" id="apiSignOut" type="button">${LANG === "ne" ? "टोकन हटाउनुहोस्" : "Clear token"}</button>` : "") : ` (${LANG === "ne" ? "यही डिभाइस" : "this device"})${STORAGE_SHADOW_WARNING ? " · ⚠ " + (LANG === "ne" ? "छायाँ प्रतिलिपि अपडेट भएन" : "shadow copy not updated") : ""}`}</div></div>
      <div class="kv"><span>${LANG === "ne" ? "ब्याकअप ढाँचा" : "Backup formats"}</span><div>FD Manager v3 (plain &amp; encrypted) · v2 · fd-manager-nepal v2</div></div>
      <div class="kv"><span>${LANG === "ne" ? "मिति" : "Today"}</span><div>${formatBs(todayBs().y, todayBs().m, todayBs().d, "ne-long")}</div></div>
    </div>
    <p class="hint">${LANG === "ne" ? "बैंकको ब्याज गणना विधि फरक हुन सक्छ — यो एपले वास्तविक दिन ÷ ३६५ प्रयोग गर्छ (नेपाली बैंकको आधार)। महत्वपूर्ण निर्णयका लागि बैंकसँग पुष्टि गर्नुहोस्।" : "Banks may use different day-count conventions — this app uses actual days ÷ 365 (the basis Nepali banks use). Confirm with your bank for decisions."}</p>
  </section>`;

  $$("[data-lang]", view).forEach(b => b.onclick = () => {
    S.lang = b.dataset.lang; S.num = S.lang === "ne" ? "ne" : "en";
    applyLang(); persistPrefs(); renderShell(); render();
  });
  $$("[data-num]", view).forEach(b => b.onclick = () => {
    S.num = b.dataset.num; applyLang(); persistPrefs(); render();
  });
  $$("[data-accent]", view).forEach(b => b.onclick = () => { S.accent = b.dataset.accent; persistPrefs(); renderShell(); render(); });
  $("#pinToggle").onclick = async () => {
    if (S.pinEnabled && !(await verifyCurrentPinPrompt())) return;
    setupPin();
  };
  const apiSignOutBtn = $("#apiSignOut", view);
  if (apiSignOutBtn) apiSignOutBtn.onclick = () => {
    setApiToken("");
    if (typeof location !== "undefined" && typeof location.reload === "function") location.reload();
  };
  if ($("#pinRemove")) $("#pinRemove").onclick = async () => {
    if (!(await verifyCurrentPinPrompt())) return;
    const ok = await confirmDialog({ title: t("removePin"), danger: true, message: LANG === "ne" ? "पिन लक हटाउने हो?" : "Turn off PIN lock?", confirmText: t("removePin") });
    if (!ok) return;
    await Store.commit([
      { type: "kv.set", key: "pinEnabled", value: false },
      { type: "kv.set", key: "pinAuth", value: null },
      { type: "kv.set", key: "pinHash", value: null },
      { type: "kv.set", key: "pinSalt", value: null },
      { type: "kv.set", key: "pinLen", value: 0 }
    ]);
    S.pinEnabled = false; S.pinHash = null; S.pinSalt = null; S.pinLen = 0; S.pinAuth = null; S.pinKdf = "legacy";
    logAudit("pin", "removed"); render(); toast("🔓 PIN removed");
  };
  if ($("#autoLock")) $("#autoLock").onchange = async e => {
    const v = +e.target.value;
    await Store.kvSet("autoLockMin", v);
    S.autoLockMin = v;
    resetIdle();
  };
  if ($("#lockNow")) $("#lockNow").onclick = () => lockApp();
  $("#bBackup").onclick = backupJson;
  $("#bEncBackup").onclick = encryptedBackup;
  $("#bRestore").onclick = restoreJson;
  $("#bImport").onclick = importBackupFlow;
  $("#bRun").onclick = () => go("interestrun");
  $("#bMat").onclick = () => go("maturity");
  $("#bAI").onclick = () => openInsightSheet();
  $("#bRec").onclick = () => go("reconcile");
  $("#bVar").onclick = () => go("variance");
  $("#bAud").onclick = () => go("auditlog");
  $("#bBin").onclick = () => go("trash");
  $("#bRen").onclick = () => openBankRename();
  $("#bCert").onclick = () => go("certs");
  $("#bXls").onclick = () => exportExcel();
  $("#bCsv").onclick = () => exportCsv();
  $("#bPdf").onclick = () => exportPdfList();
  wireAutoBackupCard(view);
  const bmGet = k => ({
    min: parseFloat(toEnDigits($(`#bm_${k}_min`, view).value)),
    max: parseFloat(toEnDigits($(`#bm_${k}_max`, view).value))
  });
  wireBrandCard(view);
  $("#taxSave").onclick = async () => {
    const ind = parseFloat(toEnDigits($("#taxInd", view).value));
    const org = parseFloat(toEnDigits($("#taxOrg", view).value));
    if (!isFinite(ind) || !isFinite(org) || ind < 0 || org < 0 || ind > 100 || org > 100) {
      toast(LANG === "ne" ? "०–१०० बीचको दर हाल्नुहोस्" : "Enter a rate between 0 and 100", { type: "error" }); return;
    }
    const next = { individual: ind, organization: org };
    await Store.kvSet("taxRates", next);
    S.taxRates = next;
    await logAudit("tax_rates", `${ind}% / ${org}%`);
    toast("✓ " + t("saved"), { type: "success" }); render();
  };
  $("#taxReset").onclick = async () => {
    const next = { ...TAX_DEFAULTS };
    await Store.kvSet("taxRates", next);
    S.taxRates = next;
    render();
  };
  $("#taxApply").onclick = () => applyTaxRatesDialog();
  if ($("#bmFromQuotes")) $("#bmFromQuotes").onclick = applyQuotesToBenchmark;
  $("#bmSave").onclick = async () => {
    const cfg = sanitizeBenchmark({ short: bmGet("short"), mid: bmGet("mid"), long: bmGet("long") });
    if (!cfg) {
      toast(LANG === "ne" ? "दर ०–५०% बीच र न्यूनतम ≤ अधिकतम हुनुपर्छ" : "Enter valid rates (0–50%) with min ≤ max", { type: "error" });
      return;
    }
    await Store.kvSet("aiBench", cfg);
    S.aiBench = cfg;
    aiApplyBenchmark(cfg);
    logAudit("ai_benchmark", JSON.stringify(cfg));
    toast("✓ " + t("saved"), { type: "success" });
  };
  $("#bmReset").onclick = async () => {
    await Store.kvSet("aiBench", null);
    S.aiBench = null;
    AI_BENCHMARK = JSON.parse(JSON.stringify(AI_BENCHMARK_DEFAULT));
    render();
  };
  $("#bmRun").onclick = () => openInsightSheet();
  $("#dSample").onclick = async () => {
    const ok = await confirmDialog({ title: LANG === "ne" ? "नमुना डाटा" : "Sample data", message: LANG === "ne" ? "६ वटा नमुना निक्षेप थप्ने हो?" : "Add 6 sample deposits?", confirmText: t("save") });
    if (!ok) return;
    const list = sampleDeposits();
    await Store.putMany(list);
    S.deps.push(...list);
    render(); toast("✓ " + fmtNum(list.length));
  };
  $("#dClear").onclick = async () => {
    const ok = await confirmDialog({ title: t("clearAll"), danger: true, confirmText: t("delete"), message: LANG === "ne" ? "सबै निक्षेप, प्रमाणपत्र, प्राप्ति, ऋण, दर उद्धरण, सुरक्षित रन र क्याल्कुलेटर परिदृश्य सधैंका लागि मेटिनेछ। पहिले ब्याकअप लिनुहोस्।" : "All deposits, certificates, receipts, loans, rate quotes, saved runs and calculator scenarios will be erased permanently. Take a backup first." });
    if (!ok) return;
    await Store.commit([
      { type: "deposits.clear" },
      { type: "attachments.clear" },
      { type: "kv.set", key: "lastExport", value: null },
      { type: "kv.set", key: "memory", value: null },
      { type: "kv.set", key: "receipts", value: [] },
      { type: "kv.set", key: "loans", value: [] },
      { type: "kv.set", key: "rateQuotes", value: [] },
      { type: "kv.set", key: "tdsCerts", value: [] },
      { type: "kv.set", key: "trash", value: [] },
      { type: "kv.set", key: "interestRuns", value: [] },
      { type: "kv.set", key: "calcScenarios", value: [] }
    ]);
    S.deps = []; S.lastExport = null; S.memory = null;
    S.receipts = []; S.loans = []; S.rateQuotes = [];
    S.tdsCerts = []; S.trash = []; S.interestRuns = []; S.calcScenarios = [];
    S.sel.clear();
    S.calcHub.selectedScenarioId = null;
    logAudit("clear_all", "all deposits, attachments and records"); render(); toast(t("deleted"));
  };
}

function sampleDeposits() {
  const tb = todayBs();
  const mk = (holder, bank, branch, P, rate, monthsAgo, durMo, payout) => {
    const s = addMonthsBs(tb, -monthsAgo);
    const m = addMonthsBs(s, durMo);
    return normalizeDep({ holder, bank, branch, principal: P, rate, startDate: bsKey(s.y, s.m, s.d), maturityDate: bsKey(m.y, m.m, m.d), durationValue: durMo, durationUnit: "months", payout: payout || "onMaturity", compounding: "quarterly", fdNo: "FD" + Math.floor(Math.random() * 9000 + 1000) });
  };
  return [
    mk("राम बहादुर श्रेष्ठ", "Nabil Bank", "Lazimpat", 1500000, 10.5, 14, 24, "onMaturity"),
    mk("सीता कुमारी थापा", "Everest Bank", "Pulchowk", 800000, 9.75, 8, 12, "quarterly"),
    mk("Hari Prasad Adhikari", "Rastriya Banijya Bank", "Bhaktapur", 500000, 11, 20, 24, "onMaturity"),
    mk("Anita Gurung", "Nepal Investment Mega Bank", "Baneshwor", 250000, 10, 2, 6, "monthly"),
    mk("Krishna Bahadur Karki", "Citizen Investment Trust", "Head Office", 3000000, 8.5, 30, 36, "yearly"),
    mk("Sunita Maharjan", "Kamana Sewa Bikas Bank", "Patan", 1200000, 9.9, 10, 12, "onMaturity")
  ];
}

/* ---------------- PIN (screen lock, not data encryption) ---------------- */
/* The PIN only hides the UI. Stored records are NOT encrypted by it; use an
   encrypted JSON backup for confidentiality. New PINs use PBKDF2-SHA256 with
   a random 128-bit salt and a persisted, escalating lockout. Legacy fast
   SHA-256 records are upgraded on the first successful unlock. */
const PIN_KDF_ITERATIONS = 210000;
const PIN_MAX_ATTEMPTS = 5;
const PIN_LOCK_BASE_MS = 30000;
const PIN_LOCK_MAX_MS = 15 * 60 * 1000;

function pinSaltB64() {
  const bytes = new Uint8Array(16);
  requireSubtleCrypto().getRandomValues(bytes);
  return b64(bytes.buffer);
}
async function pinKdfHex(pin, saltB64, iterations = PIN_KDF_ITERATIONS) {
  const c = requireSubtleCrypto();
  const salt = Uint8Array.from(atob(saltB64), ch => ch.charCodeAt(0));
  const base = await c.subtle.importKey("raw", new TextEncoder().encode(pin), "PBKDF2", false, ["deriveBits"]);
  const bits = await c.subtle.deriveBits({ name: "PBKDF2", salt, iterations, hash: "SHA-256" }, base, 256);
  return Array.from(new Uint8Array(bits)).map(b => b.toString(16).padStart(2, "0")).join("");
}
async function createPinRecord(pin, len) {
  const salt = pinSaltB64();
  return {
    v: 2, kdf: "PBKDF2-SHA256", iterations: PIN_KDF_ITERATIONS, salt,
    hash: await pinKdfHex(pin, salt), len: len || pin.length,
    attempts: 0, lockedUntil: 0
  };
}
function isPinAuth(x) {
  return x && x.v === 2 && (x.kdf === "PBKDF2-SHA256" || x.kdf === "legacy") &&
    typeof x.hash === "string" && Number.isFinite(+x.attempts);
}
function pinLockRemaining(auth) {
  return auth && auth.lockedUntil ? Math.max(0, Math.ceil((auth.lockedUntil - Date.now()) / 1000)) : 0;
}
async function recordPinFailure(auth) {
  auth.attempts = (+auth.attempts || 0) + 1;
  if (auth.attempts >= PIN_MAX_ATTEMPTS) {
    const step = Math.min(PIN_LOCK_MAX_MS, PIN_LOCK_BASE_MS * Math.pow(2, auth.attempts - PIN_MAX_ATTEMPTS));
    auth.lockedUntil = Date.now() + step;
  }
  S.pinAuth = auth;
  await Store.kvSet("pinAuth", auth);
  return auth;
}
async function clearPinFailures(auth) {
  if (!auth) return;
  auth.attempts = 0; auth.lockedUntil = 0;
  S.pinAuth = auth;
  await Store.kvSet("pinAuth", auth);
}
async function verifyPin(pin) {
  let auth = isPinAuth(S.pinAuth) ? S.pinAuth : null;
  if (!auth && S.pinEnabled && S.pinHash) {
    auth = {
      v: 2, kdf: "legacy", hash: S.pinHash, salt: S.pinSalt || "",
      legacyLen: S.pinLen || 0, len: S.pinLen || 0,
      attempts: 0, lockedUntil: 0
    };
    S.pinAuth = auth;
    await Store.kvSet("pinAuth", auth);
  }
  if (!auth) return { ok: false, reason: "disabled" };
  const wait = pinLockRemaining(auth);
  if (wait) return { ok: false, locked: true, remaining: wait };
  let ok = false;
  if (auth.kdf === "legacy") {
    ok = await sha256Hex((auth.salt || "") + "::" + pin + "::fdm") === auth.hash;
    if (ok) {
      const upgraded = await createPinRecord(pin, auth.legacyLen || pin.length);
      await Store.commit([
        { type: "kv.set", key: "pinAuth", value: upgraded },
        { type: "kv.set", key: "pinHash", value: null },
        { type: "kv.set", key: "pinSalt", value: null },
        { type: "kv.set", key: "pinLen", value: 0 }
      ]);
      S.pinAuth = upgraded;
      S.pinHash = null; S.pinSalt = null; S.pinLen = 0; S.pinKdf = upgraded.kdf;
      return { ok: true, upgraded: true };
    }
  } else {
    ok = await pinKdfHex(pin, auth.salt, auth.iterations) === auth.hash;
    if (ok) { await clearPinFailures(auth); return { ok: true }; }
  }
  const updated = await recordPinFailure(auth);
  return { ok: false, locked: !!pinLockRemaining(updated), remaining: pinLockRemaining(updated) };
}

async function verifyCurrentPinPrompt() {
  if (!S.pinEnabled || (!S.pinAuth && !S.pinHash)) return true;
  const entered = await promptDialog({
    title: "🔒 " + t("pinLock"),
    label: LANG === "ne" ? "हालको पिन हाल्नुहोस्" : "Enter current PIN",
    type: "password",
    confirmText: t("unlock")
  });
  if (!entered) return false;
  const res = await verifyPin(toEnDigits(entered).trim());
  if (res.ok) return true;
  toast(res.locked
    ? (LANG === "ne" ? `धेरै गलत प्रयास — ${toNeDigits(res.remaining)} सेकेन्ड पर्खनुहोस्` : `Too many attempts — wait ${res.remaining}s`)
    : ("❌ " + t("pinWrong")), { type: "error" });
  return false;
}

function setupPin() {
  try { requireSubtleCrypto(); }
  catch (e) { toast(e.message, { type: "error", duration: 6000 }); return; }
  const w = Modal.open(`
    <div class="pin-setup">
      <div class="pin-dots" id="pinDots"></div>
      <p class="muted sm center" id="pinMsg">${t("pinSetup")}</p>
      <div class="pad pin-pad" id="pinPad">
        ${["1","2","3","4","5","6","7","8","9","","0","⌫"].map(k => k ? `<button class="pad-key ${k === "⌫" ? "fn" : ""}" data-k="${k}">${k}</button>` : "<span></span>").join("")}
      </div>
    </div>`, { title: "🔒 " + (S.pinEnabled ? t("changePin") : t("setPin")), size: "xs", sheet: true });
  let first = "", stage = "new", pin = "";
  const renderDots = () => $('#pinDots', w).innerHTML = Array.from({ length: 6 }, (_, i) => `<span class="${i < pin.length ? "on" : ""}"></span>`).join("");
  renderDots();
  const msg = s => $("#pinMsg", w).textContent = s;
  $$('[data-k]', w).forEach(b => b.onclick = async () => {
    const k = b.dataset.k;
    if (k === "⌫") pin = pin.slice(0, -1);
    else if (pin.length < 6) pin += k;
    renderDots();
    if (navigator.vibrate) navigator.vibrate(8);
    if (stage === "confirm" && pin.length > first.length) { pin = ""; renderDots(); msg(LANG === "ne" ? "पिन मिलेन — फेरि हाल्नुहोस्" : "PINs differ — re-enter"); return; }
    if (pin.length === 6 && stage === "confirm" && pin.length === first.length) {
      if (pin === first) {
        try {
          const auth = await createPinRecord(pin, 6);
          await Store.commit([
            { type: "kv.set", key: "pinEnabled", value: true },
            { type: "kv.set", key: "pinAuth", value: auth },
            { type: "kv.set", key: "pinHash", value: null },
            { type: "kv.set", key: "pinSalt", value: null },
            { type: "kv.set", key: "pinLen", value: 6 }
          ]);
          S.pinEnabled = true; S.pinAuth = auth; S.pinHash = null; S.pinSalt = null; S.pinLen = 6; S.pinKdf = auth.kdf;
          logAudit("pin", "set (PBKDF2)");
          Modal.close(); render(); toast("🔒 " + t("pinLock") + " ON", { type: "success" });
        } catch (err) {
          toast("Could not save PIN: " + err.message, { type: "error" });
        }
      } else { msg(t("pinWrong")); pin = ""; first = ""; stage = "new"; renderDots(); }
    }
  });
  const continueBtn = document.createElement("button");
  continueBtn.className = "btn primary"; continueBtn.textContent = "→";
  continueBtn.style.marginTop = "10px";
  $(".modal-body", w).appendChild(continueBtn);
  continueBtn.onclick = () => {
    if (pin.length < 6) { msg(LANG === "ne" ? "६ अंकको पिन हाल्नुहोस्" : "Use a 6-digit PIN"); return; }
    if (stage === "new") { first = pin; pin = ""; stage = "confirm"; msg(LANG === "ne" ? "पिन पुनः हाल्नुहोस्" : "Re-enter the PIN"); renderDots(); continueBtn.textContent = "✓"; }
  };
}

function setAppInert(locked) {
  const appEl = $("#app");
  if (!appEl) return;
  appEl.inert = !!locked;
  if (typeof appEl.setAttribute === "function") {
    if (locked) { appEl.setAttribute("inert", ""); appEl.setAttribute("aria-hidden", "true"); }
    else if (typeof appEl.removeAttribute === "function") { appEl.removeAttribute("inert"); appEl.removeAttribute("aria-hidden"); }
  }
}

function lockApp(immediate) {
  if (!S.pinEnabled) { setupPin(); return; }
  if (document.querySelector(".lock-screen")) return;
  const w = document.createElement("div");
  w.className = "lock-screen" + (immediate ? " in" : "");
  w.setAttribute("role", "dialog");
  w.setAttribute("aria-modal", "true");
  w.innerHTML = `
    <div class="lock-bg"></div>
    <div class="lock-inner">
      <div class="lock-logo">FD</div>
      <h2>${t("app")}</h2>
      <p id="lockMsg">${t("pinEnter")}</p>
      <div class="pin-dots" id="lockDots"></div>
      <div class="pad pin-pad lock-pad">
        ${["1","2","3","4","5","6","7","8","9","","0","⌫"].map(k => k ? `<button class="pad-key ${k === "⌫" ? "fn" : ""}" data-k="${k}">${k}</button>` : "<span></span>").join("")}
      </div>
      <div class="lock-foot">${LANG === "ne" ? "स्क्रिन लक मात्र — डाटा इन्क्रिप्ट गर्दैन" : "Screen lock only — data is not encrypted"}</div>
      <div class="lock-foot">${t("developedBy")} <b>Santosh Phuyal</b></div>
    </div>`;
  setAppInert(true);
  document.body.appendChild(w);
  if (!immediate) requestAnimationFrame(() => w.classList.add("in"));
  let pin = "", busy = false, lockTimer = null;
  const need = (S.pinAuth && S.pinAuth.len) || S.pinLen || 0;
  const ready = () => need ? pin.length === need : pin.length >= 4;
  const dots = () => {
    const el = $("#lockDots", w);
    const want = Math.max(need || 4, pin.length);
    if (el.childElementCount !== want) el.innerHTML = Array.from({ length: want }, () => "<span></span>").join("");
    el.querySelectorAll("span").forEach((s, i) => s.classList.toggle("on", i < pin.length));
  };
  dots();
  const msg = s => $("#lockMsg", w).textContent = s;
  const showCountdown = seconds => {
    clearInterval(lockTimer);
    const tick = () => {
      const left = pinLockRemaining(S.pinAuth);
      if (left <= 0) { clearInterval(lockTimer); msg(t("pinEnter")); return; }
      msg("🔒 " + (LANG === "ne" ? `${toNeDigits(left)} सेकेन्ड पर्खनुहोस्` : `Wait ${left} seconds`));
    };
    tick(); lockTimer = setInterval(tick, 1000);
  };
  const tryUnlock = async () => {
    if (busy) return;
    busy = true;
    try {
      const result = await verifyPin(pin);
      if (result.ok) {
        clearInterval(lockTimer);
        setAppInert(false);
        w.classList.remove("in");
        setTimeout(() => w.remove(), 300);
        resetIdle();
        if (result.upgraded) toast("🔒 PIN upgraded to PBKDF2", { type: "success" });
      } else if (result.locked) {
        msg("🔒 " + (LANG === "ne" ? "धेरै गलत प्रयास" : "Too many attempts"));
        pin = ""; dots(); showCountdown(result.remaining);
      } else {
        msg("❌ " + t("pinWrong"));
        if (need || (S.pinAuth && S.pinAuth.kdf !== "legacy")) { pin = ""; dots(); }
        w.classList.remove("shake"); void w.offsetWidth; w.classList.add("shake");
        if (navigator.vibrate) navigator.vibrate([20, 60, 20]);
      }
    } catch (err) {
      msg("⚠ " + err.message);
    } finally { busy = false; }
  };
  const maxLen = () => need || 6;
  $$('[data-k]', w).forEach(b => b.onclick = () => {
    if (pinLockRemaining(S.pinAuth)) return;
    const k = b.dataset.k;
    if (k === "⌫") pin = pin.slice(0, -1);
    else if (pin.length < maxLen()) pin += k;
    dots();
    if (ready()) {
      const snapshot = pin;
      setTimeout(async () => { if (pin === snapshot) await tryUnlock(); }, 260);
    }
  });
  const onKey = e => {
    if (document.body.contains(w) && !pinLockRemaining(S.pinAuth)) {
      if (/^\d$/.test(e.key)) { if (pin.length < maxLen()) pin += e.key; dots(); if (ready()) { const snap = pin; setTimeout(async () => { if (pin === snap) await tryUnlock(); }, 260); } }
      if (e.key === "Backspace") { pin = pin.slice(0, -1); dots(); }
    }
  };
  window.addEventListener("keydown", onKey);
  const obs = new MutationObserver(() => {
    if (!document.body.contains(w)) {
      clearInterval(lockTimer);
      setAppInert(false);
      window.removeEventListener("keydown", onKey); obs.disconnect();
    }
  });
  obs.observe(document.body, { childList: true });
}

let IDLE_TIMER = null;
function resetIdle() {
  clearTimeout(IDLE_TIMER);
  if (!S.pinEnabled || !S.autoLockMin) return;
  IDLE_TIMER = setTimeout(() => { if (!document.querySelector(".lock-screen")) lockApp(); }, S.autoLockMin * 60000);
}

function persistPrefs() {
  Store.kvSet("prefs", { lang: S.lang, num: S.num, accent: S.accent }).catch(() => {});
}

/* ===========================================================
   Boot
   =========================================================== */
async function boot() {
  const bootEl = $("#bootScreen");
  const hideBoot = () => {
    if (!bootEl) return;
    bootEl.classList.add("hide");
    if (bootEl.style) bootEl.style.pointerEvents = "none";
    setTimeout(() => { if (typeof bootEl.remove === "function") bootEl.remove(); }, 500);
  };
  let bootSnap = null;
  const apiBase = getApiBase();
  if (apiBase && typeof fetch === "function") {
    try {
      bootSnap = await apiStore.bootstrap();
    } catch (apiErr) {
      if (apiErr && apiErr.status === 401) {
        if (bootEl) bootEl.classList.add("hide");
        const authed = await promptApiToken();
        if (bootEl && authed) bootEl.classList.remove("hide");
        if (authed) {
          try { bootSnap = await apiStore.bootstrap(); }
          catch (retryErr) { console.warn("FastAPI bootstrap failed after auth", retryErr); }
        }
      } else {
        console.warn("FastAPI backend unavailable; falling back to local storage", apiErr);
        setTimeout(() => toast(
          LANG === "ne"
            ? "सर्भर जडान हुन सकेन — स्थानीय भण्डारण प्रयोग हुँदैछ।"
            : "Backend server unreachable — using local browser storage.",
          { type: "error", duration: 7000 }
        ), 600);
      }
    }
    if (bootSnap && bootSnap.status === "ok") {
      STORAGE_MODE = "api";
      S.storageMode = "api";
    } else {
      bootSnap = null;
    }
  }
  if (STORAGE_MODE !== "api") {
    try {
      await openDb();
      try { await recoverFallbackIntoIDB(); }
      catch (recErr) { console.warn("Could not recover offline fallback edits into IndexedDB", recErr); }
    } catch (e) {
      console.warn("IndexedDB could not be opened", e);
      activateFallback(e);
    }
  }
  const bootKv = bootSnap && bootSnap.kv && typeof bootSnap.kv === "object" ? bootSnap.kv : null;
  const kvBoot = (k, dflt) => (bootKv
    ? (Object.prototype.hasOwnProperty.call(bootKv, k) ? bootKv[k] : dflt)
    : Store.kvGet(k, dflt));
  try {
    const prefs = await kvBoot("prefs", null);
    if (prefs) { S.lang = prefs.lang || "ne"; S.num = prefs.num || "ne"; S.accent = prefs.accent || "indigo"; }
    if (!ACCENTS[S.accent]) S.accent = "indigo";
    S.memory = await kvBoot("memory", null);
    S.lastExport = await kvBoot("lastExport", null);
    S.pinEnabled = !!(await kvBoot("pinEnabled", false));
    S.pinHash = await kvBoot("pinHash", null);
    S.pinSalt = await kvBoot("pinSalt", null);
    S.pinLen = (await kvBoot("pinLen", 0)) || 0;
    S.pinAuth = await kvBoot("pinAuth", null);
    if (!isPinAuth(S.pinAuth) && S.pinEnabled && S.pinHash) {
      S.pinAuth = {
        v: 2, kdf: "legacy", hash: S.pinHash, salt: S.pinSalt || "",
        legacyLen: S.pinLen || 0, len: S.pinLen || 0, attempts: 0, lockedUntil: 0
      };
      await Store.kvSet("pinAuth", S.pinAuth);
    }
    S.pinKdf = S.pinAuth && S.pinAuth.kdf ? S.pinAuth.kdf : "legacy";
    S.autoLockMin = (await kvBoot("autoLockMin", 0)) || 0;
    S.deps = (bootSnap && Array.isArray(bootSnap.deposits) ? bootSnap.deposits : await Store.all()).map(d => d);
    S.audit = (bootSnap && Array.isArray(bootSnap.audit) ? bootSnap.audit : await Store.auditAll()).slice(-50).reverse();
    const bench = await kvBoot("aiBench", null);
    aiApplyBenchmark(bench);
    S.aiBench = bench;
    S.receipts = sanitizeAuxRecords(await kvBoot("receipts", []) || []);
    S.loans = sanitizeAuxRecords(await kvBoot("loans", []) || []);
    S.rateQuotes = sanitizeAuxRecords(await kvBoot("rateQuotes", []) || []);
    S.tdsCerts = sanitizeAuxRecords(await kvBoot("tdsCerts", []) || []);
    S.trash = sanitizeAuxRecords(await kvBoot("trash", []) || []);
    S.interestRuns = sanitizeAuxRecords(await kvBoot("interestRuns", []) || [], 40);
    S.calcScenarios = sanitizeCalcScenarios(await kvBoot("calcScenarios", []) || []);
    S.brand = sanitizeBrand(await kvBoot("brand", {}) || {});
    S.taxRates = sanitizeTaxRates(await kvBoot("taxRates", null)) || { ...TAX_DEFAULTS };
    S.storageMode = STORAGE_MODE;
    if (STORAGE_MODE === "indexeddb") {
      try { await syncFallbackFromIDB(); }
      catch (err) { STORAGE_SHADOW_WARNING = true; console.warn("Initial shadow sync failed", err); }
    }
  } catch (e) {
    console.warn("Could not load application state", e);
    setTimeout(() => toast("Could not load saved data: " + e.message, { type: "error", duration: 9000 }), 900);
  }
  S.ready = true;
  try {
    applyLang();
    renderShell();
    render();
    if (S.pinEnabled && (S.pinAuth || S.pinHash)) lockApp(true);
  } catch (renderErr) {
    console.error("Initial render failed", renderErr);
    setTimeout(() => toast("Render error: " + (renderErr && renderErr.message ? renderErr.message : renderErr), { type: "error", duration: 9000 }), 200);
  } finally {
    hideBoot();
  }
  resetIdle();
  ["click", "keydown", "touchstart"].forEach(ev => document.addEventListener(ev, resetIdle, { passive: true }));
  // maturity / renewal reminder (top priority nag on open)
  setTimeout(() => {
    const pend = maturityRegister().filter(d => d._pending);
    const soon = alertList().filter(x => x._alert.level === "blink" || x._alert.level === "red");
    if (pend.length) {
      toast(LANG === "ne"
        ? `${toNeDigits(pend.length)} निक्षेप परिपक्व भइसके — नवीकरण वा भुक्तानी अभिलेख गर्नुहोस्।`
        : `${pend.length} matured FDs need a renewed / settled decision.`, {
        type: "error", duration: 7000, icon: "⚑",
        action: LANG === "ne" ? "निर्णय" : "Resolve",
        onAction: () => { go("maturity"); MAT.filter = "pending"; render(); }
      });
    } else if (soon.length) {
      toast(LANG === "ne"
        ? `${toNeDigits(soon.length)} निक्षेप १५ दिनभित्र परिपक्व हुँदैछ।`
        : `${soon.length} FDs mature within 15 days.`, {
        type: "info", duration: 6000, icon: "⏳",
        action: LANG === "ne" ? "हेर्नुहोस्" : "View",
        onAction: () => go("deposits")
      });
    }
  }, 1400);
  // backup reminder
  const since = S.lastExport ? (Date.now() - new Date(S.lastExport).getTime()) / 86400000 : Infinity;
  if (S.deps.length >= 3 && since > 10) {
    setTimeout(() => toast(LANG === "ne" ? "१० दिनभन्दा बढी ब्याकअप भएको छैन — JSON ब्याकअप लिनुहोस्।" : "No backup in 10+ days — save a JSON backup.", {
      type: "info", duration: 6500, action: t("backup"), onAction: backupJson
    }), 2200);
  }
  // keyboard shortcuts (desktop)
  window.addEventListener("keydown", e => {
    if (document.querySelector(".lock-screen")) return;
    if (e.key === "Escape") {
      if (Modal.isOpen()) { e.preventDefault(); Modal.close(); }
      else { const side = $("#side"); if (side && side.classList.contains("open")) { e.preventDefault(); closeSide(); } }
      return;
    }
    if (Modal.isOpen()) return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); go("deposits"); setTimeout(() => { const q = $("#qInput"); if (q) q.focus(); }, 60); }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "b") { e.preventDefault(); openQuickEntry(); }
  });
  if (AUTO_BACKUP_CTRL) AUTO_BACKUP_CTRL.start();
}
if (typeof document !== "undefined" && document.readyState && document.readyState !== "loading") {
  boot();
} else if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", boot);
}

/* ===========================================================
   Android bridge (only active inside the APK WebView shell).
   The page runs at https://fd-manager.local/ inside a WebView, so
   IndexedDB / WebCrypto behave exactly like the browser build; the
   only things a WebView cannot do are blob downloads and window.print,
   so those two are routed to native code when the host exposes them.
   =========================================================== */
(function () {
  const isAndroid = typeof window.AndroidHost !== "undefined";
  if (!isAndroid) return;

  const saveBlobNative = (blob, filename) => {
    const rd = new FileReader();
    rd.onload = () => {
      try {
        AndroidHost.saveBase64(filename, blob.type || "application/octet-stream", rd.result);
      } catch (e) {
        toast("Save failed: " + e.message, { type: "error" });
      }
    };
    rd.onerror = () => toast("Could not read the file to save", { type: "error" });
    rd.readAsDataURL(blob);
  };

  // JSON / CSV / XLSX / ICS downloads → Android Downloads folder
  downloadBlob = function (blob, filename) { saveBlobNative(blob, filename); };
  downloadText = function (text, filename, mime) {
    saveBlobNative(new Blob([text], { type: mime || "text/plain;charset=utf-8" }), filename);
  };
  downloadCsvText = function (text, filename) {
    saveBlobNative(new Blob(["\ufeff" + text], { type: "text/csv;charset=utf-8" }), filename);
  };

  // window.print() does nothing in a WebView — hand the job to Android's print service
  const nativePrint = window.print;
  window.print = function () {
    try {
      if (typeof AndroidHost.printPage === "function") { AndroidHost.printPage(); return; }
    } catch (e) { /* fall through */ }
    nativePrint && nativePrint.call(window);
  };

  // hardware back button → unified popstate handler closes modals & drawer
  document.documentElement.classList.add("on-android");
})();

/* ===========================================================
   Tauri desktop backup bridge (gated to non-mobile desktop builds).
   Uses Tauri's IPC invoke helper without enabling withGlobalTauri or
   accepting filesystem paths from page code.
   =========================================================== */
(function () {
  function getTauriInvoke() {
    if (typeof window === "undefined") return null;
    if (typeof window.AndroidHost !== "undefined") return null;
    const ua = (typeof navigator !== "undefined" && navigator.userAgent) ? navigator.userAgent : "";
    if (/Android|iPhone|iPad|iPod/i.test(ua)) return null;
    if (window.__TAURI__ && window.__TAURI__.core && typeof window.__TAURI__.core.invoke === "function") {
      return window.__TAURI__.core.invoke;
    }
    if (window.__TAURI_INTERNALS__ && typeof window.__TAURI_INTERNALS__.invoke === "function") {
      return window.__TAURI_INTERNALS__.invoke;
    }
    return null;
  }

  DesktopBackupBridge = Object.freeze({
    isAvailable: () => getTauriInvoke() !== null,
    backupDir: () => {
      const invoke = getTauriInvoke();
      if (!invoke) return Promise.resolve(null);
      return invoke("backup_dir");
    },
    pickBackupDir: () => {
      const invoke = getTauriInvoke();
      if (!invoke) return Promise.reject(new Error("Desktop folder picker unavailable"));
      return invoke("pick_backup_dir");
    },
    clearBackupDir: () => {
      const invoke = getTauriInvoke();
      if (!invoke) return Promise.resolve();
      return invoke("clear_backup_dir");
    },
    writeBackup: (filename, content, keep) => {
      const invoke = getTauriInvoke();
      if (!invoke) return Promise.reject(new Error("Desktop backup bridge unavailable"));
      return invoke("write_backup", { filename, content, keep });
    }
  });

  if (typeof AUTO_BACKUP !== "undefined" && AUTO_BACKUP && typeof AUTO_BACKUP.createController === "function") {
    AUTO_BACKUP_CTRL = AUTO_BACKUP.createController({
      getStorage: () => LS,
      getTauri: () => (DesktopBackupBridge.isAvailable() ? DesktopBackupBridge : null),
      getAndroid: () => (typeof window !== "undefined" && window.AndroidHost ? window.AndroidHost : null),
      buildData: opts => buildBackupData(opts),
      getExportedBs: () => bsKey(todayBs().y, todayBs().m, todayBs().d),
      isReady: () => Boolean(S && S.ready),
      download: (text, filename, mime) => downloadText(text, filename, mime),
      onSuccess: res => {
        S.lastExport = res.exportedAt;
        Store.kvSet("lastExport", S.lastExport).catch(() => {});
        logAudit("auto_backup", `${res.filename}${res.omittedBlobs ? " (no blobs)" : ""}`).catch(() => {});
      },
      onChange: () => {
        if (typeof document !== "undefined" && $("#autoBackupCard")) {
          updateAutoBackupUi();
        }
      }
    });
    if (S && S.ready) AUTO_BACKUP_CTRL.start();
  }
})();
