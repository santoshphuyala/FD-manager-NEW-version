# FD Manager — bug check & Android build

**File reviewed:** `FD-Manager (updated) (2).html` (v1.4, 641 KB, single-file app)
**Date:** 2026-12-10
**Deliverables:** `fd-manager/index.html` (fixed web app) · `fd-manager/android/FD-Manager.apk` (signed, installable) · `fd-manager/FD-Manager-Setup-1.4.0-win.exe` (Windows 7–11 installer, see `win/README-Windows.md`)

How it was checked: the app was loaded in a real Chromium engine and driven head­lessly —
every one of the 18 views was rendered and every visible button on every view was clicked
(≈ 300 interactions), with console errors and uncaught exceptions captured. In addition the
date engine, the interest maths, exports, PIN lock, trash/restore and the IndexedDB
persistence were tested directly. **No JavaScript exception was thrown anywhere** — the code is
in good shape. The findings below are logic/accuracy defects, not crashes.

---

## Bugs found and fixed

### 1. Missing interest on monthly-payout FDs — *real money figures were wrong* ⚠️ most important
`expectedInstallments()` (used by **ब्याज मिलान / reconcile**, **नगद प्रवाह / cash flow**,
**परिपक्वता / maturity** and every "expected interest" total) walked the installments month by
month and then threw away the last, partial period whenever the next installment landed *after*
the maturity date. The final stub was also worth a hard-coded **2 % of the whole term** instead
of the actual days.

| Example FD (10 % p.a., 10 lakh) | expected interest before | after fix |
|---|---|---|
| 2081-01-01 → 2082-01-16 (12½ months, monthly) | 1,00,000 | 1,04,110 |
| 2081-01-01 → 2082-02-05 (13 months, monthly) | 1,02,197 | 1,09,589 |

Effect before the fix: the reconcile screen showed a phantom "short / missing payment" of
₹4,000–7,600 on such deposits even when the bank had paid correctly. Fixed by keeping the real
stub (`stub()` now computes `days between the previous installment and maturity / 365`).
Quarterly, half-yearly and cumulative FDs were verified unchanged (difference 0.00).

### 2. Cloudflare beacon + challenge script inside the HTML
The file carried two injected scripts from the site it was downloaded from
(`static.cloudflareinsights.com/beacon.min.js` and a `/cdn-cgi/challenge-platform/…` injector).
Offline — and in an APK — they only produce failed requests and a CORS error in the console.
Removed. (This was the only "error" the app logged in testing.)

### 3. Nepali mode printed English month codes
Every subtitle built with `bsShort()` showed e.g. `किस्ता ३ · मिति 10 Ash 2083` — English
month code plus Latin digits inside a Nepali sentence. Same for the maturity date chips, the
ladder x-axis and the 12-month timeline. Now `१० साउन २०८३` in Nepali, unchanged in English.

### 4. Amount in words — English
`amountInWords(1)` → "One **rupees** only" (should be *rupee*). Fixed to singular.
Also amounts of 100 crore and above printed `undefined crore` (the tens-word lookup overflows);
they now read "One hundred fifty crore rupees only".

### 5. `depositMath(dep, ref)` silently returned 0 interest for a string ref
The function expects a `{y,m,d}` object; given `"2083-07-01"` it computed 0 elapsed days instead
of failing loudly (a latent trap for future call sites, e.g. restored/imported data). Now a
string key is parsed first.

---

## Checked and found correct (no change needed)

* **BS ↔ AD engine** — New Year anchors verified against the published calendar:
  2073→2016-04-13, 2077→2020-04-13, 2081→2024-04-13, 2082→2025-04-14, 2083→2026-04-14 ✓
  Year lengths 365/366 are consistent, week-long round-trip BS→AD→BS over 90 years is exact,
  month lengths and `addMonthsBs` anchoring (31st/30th) behave correctly.
* **Interest maths** — simple (`P·r·days/365`), quarterly/half-yearly compounding, TDS 6 % / 15 %,
  effective yield, maturity amount, per-day interest: all verified against hand calculations.
* **Exports** — the hand-rolled XLSX writer really produces a valid OOXML zip (checked with a zip
  reader: 7 parts, no CRC errors), CSV (with BOM for Excel + Devanagari), JSON backup.
* **Escaping** — names containing `" < > & '` and even `<img onerror>` are escaped everywhere
  (forms, lists, detail sheets): no XSS, no broken markup.
* **PIN lock** — set/confirm, wrong-PIN shake, lock on cold start, unlock: all work
  (`crypto.subtle` is available in the WebView's secure origin).
* **Persistence** — IndexedDB survives reload; in-memory fallback exists if IDB is blocked.
* **All 18 views** render and every button opens/closes without an exception.

## Minor, deliberately not changed (cosmetic / design decisions)

* Mixed Nepali/English in a few chart captions (`Q२ · 2083/84`, English month codes inside
  print/export tables that are English by design).
* Nepali amount-in-words falls back to digits above 20 (e.g. `बाह्र लाख ३४ हजार …`) — needs a full
  0–99 Nepali word table; left as is rather than risk wrong spellings.
* Monthly FDs credit `P·r/12` per month (bank convention) so a 366-day year differs from the
  day-based total by one day's interest (₹274 on 10 lakh). Intentional.

---

# Android build

`android/FD-Manager.apk` — signed, 181 KB, `com.fdmanager.app`, versionName 1.4 (code 14),
minSdk 23 (Android 6) · targetSdk 34 (Android 14).

It is a native WebView shell, **not** a Cordova/Capacitor wrapper — no extra libraries, no
network access, nothing to update.

* The single HTML file is served from `assets/` through `shouldInterceptRequest` under the origin
  **`https://fdmanager.local/`**, so IndexedDB, localStorage and Web Crypto behave exactly like in
  a browser and survive app restarts (a `file://` WebView would not guarantee that).
* **Saving exports works:** the shell exposes `AndroidHost` (the interface the HTML already
  expected) — xlsx / csv / json / pdf are written to **Downloads/FD Manager/** (MediaStore on
  Android 10+, legacy path below that) with a toast confirmation.
* **PDF / print** — `window.print()` is routed to Android's print framework, so "Save as PDF"
  produces a real PDF (A4 portrait/landscape detected from the report).
* **Restore backup** — the file chooser is implemented (`onShowFileChooser`).
* Back button closes an open sheet first, then leaves the app. Offline, no permissions except
  legacy storage write on Android ≤ 9.

## Install

```
adb install -r FD-Manager.apk
```
or copy the file to the phone and tap it (allow "install unknown apps" for your file manager).
First launch is offline-capable; data stays on the device.

## Rebuild

```bash
# needs JDK 17+ and Android SDK (build-tools;34.0.0 + platforms;android-34)
export ANDROID_SDK=/path/to/sdk
./android/build-apk.sh          # → android/FD-Manager.apk
```

The signing key is generated on first build into `android/keystore/fd-manager.jks`
(alias `fdmanager`, store/key password `fdmanager`). **Keep that file** — Android only allows
in-place updates of an app signed with the same key. For the Play Store, replace it with your
own keystore.
