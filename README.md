# OpenFit: Modern Wii Fit & Multi-Sensor Companion

**An independent, unofficial RogueTK Systems project** · Version `0.1.0` · Tier: `TIER_2_STANDARD` · Repo: `https://github.com/RogueTKSystems/OpenFit`

OpenFit is an interactive browser companion, protocol workbench, and Linux/Android engineering roadmap for reviving *Wii Fit*, *Wii Fit+*, and *Wii Fit U* biomechanics tracking with legacy peripherals and modern wearables.

---

## Table of Contents

1. [Overview & Supported Hardware](#1-overview--supported-hardware)
2. [Known Implementation Gaps](#2-known-implementation-gaps)
3. [User Guide](#3-user-guide)
   - [Daily Body Test & Wii Fit Age](#daily-body-test--wii-fit-age)
   - [Balance Minigames](#balance-minigames)
   - [Device Hub & 50Hz Simulator](#device-hub--50hz-simulator)
   - [Health Connect Weight Sync](#health-connect-weight-sync)
   - [Universal Backup, Export/Import & Downgrade Warning](#universal-backup-exportimport--downgrade-warning)
4. [Repository Directory Map](#4-repository-directory-map)
5. [Build Options, Development & Sequential Verification](#5-build-options-development--sequential-verification)
6. [Native Linux & Android Roadmap](#6-native-linux--android-roadmap)
7. [AI Credits, Support & Trademarks](#7-ai-credits-support--trademarks)

---

## 1. Overview & Supported Hardware

| Device | Web Companion Transport | Native Linux / Android Path | Status |
| :--- | :--- | :--- | :--- |
| **Nintendo Wii Balance Board (`RVL-WBC-01`)** | WebHID (`0x057e:0x0306`, Report `0x32`) | Linux `hid-wiimote` / `/dev/hidrawX`; Android L2CAP (`0x11`/`0x13`) | Live WebHID + 50Hz Simulator |
| **Amazfit Balance 2 (Zepp OS)** | Web Bluetooth (`0x180D` / `0x2A37` HR) | BlueZ BLE GATT; Android `BluetoothGatt` | Live BLE HR + Simulator |
| **Renpho MorphoScan Nova** | Web Bluetooth pairing (`0x181B`/`0x181D`/`0xFFF0`) | BlueZ / Android `BluetoothGatt` BIA decoder | Pairing + BIA Simulator |
| **EA Sports Active Straps / RF Dongle** | Planned WebUSB (`0x0e6f:0x0013`) | `libusb` / Android `UsbManager` OTG | 50Hz Squat Simulator |

Chromium-based browsers running over HTTPS or `localhost` (`isSecureContext`) are required for WebHID and Web Bluetooth. When embedded iframes restrict hardware permissions via `Permissions-Policy` or hardware is disconnected, OpenFit falls back cleanly without crashing to its synchronized **50Hz (20ms) biomechanical simulator**. Simulated data is always clearly badged and never misrepresented as live physical telemetry.

---

## 2. Known Implementation Gaps

OpenFit is transparent about what runs via live browser hardware APIs versus simulated pipelines:
- **Dynamic Physical EEPROM Reads:** Live WebHID currently applies authentic Nintendo 3-point piecewise calibration (`0 kg`, `17 kg`, `34 kg`) using `DEFAULT_CALIBRATION`; direct HID memory reads from EEPROM `0x0020` are documented on the Native Roadmap and pending live WebHID implementation.
- **Live Renpho BIA GATT Decoding:** `connectRenphoScale()` performs real Web Bluetooth device pairing and disconnect tracking; live `0x181B` / `0x181D` / `0xFFF0` characteristic parsing is pending while BIA simulation remains active.
- **EA Sports Active WebUSB Transport:** Browser WebUSB transport for `0x0e6f:0x0013` is planned alongside the existing 50Hz squat simulation stream.

---

## 3. User Guide

### Daily Body Test & Wii Fit Age
1. Set your **Age** (`10-99`) and **Height** (`100-250 cm`) in the header bar.
2. Click **Start Daily Body Test** to step through:
   - **Weigh-In (3s):** Gravitational mass summed across all 4 strain gauges using the 3-point piecewise linear calibration curve.
   - **Bilateral Balance Check (5s):** Live Left vs. Right foot weight distribution percentage.
   - **Postural Sway Test (10s):** 50Hz Center of Pressure `(CoP_x, CoP_y)` tracking and 95% confidence ellipse area (`mm²`) + path velocity (`mm/s`).
   - **Wii Fit Age Result:** Computes your Balance Age, posture assessment, and BMI, with optional one-click weight sync to Health Connect.

### Balance Minigames
- **Table Tilt:** Shift weight forward/back and left/right to tilt the tray, rolling marbles into green star goals while avoiding hazard pits.
- **Ski Slalom:** Carve laterally through red and blue gates; lean forward to tuck for higher downhill speed.

### Device Hub & 50Hz Simulator
- Pair live devices via **Pair Real WebHID Board**, **Pair BLE Heart Rate**, or **Pair BLE Scale** (disconnecting cleanly returns to the 50Hz simulator).
- Drag the **Interactive Balance Board** reticle or adjust **Simulated Body Weight**, **Physiological Sway Wobble**, and **Exercise Mode** sliders to test gameplay without physical hardware.

### Health Connect Weight Sync
- Inside an Android WebView host exposing `window.OpenFitAndroidBridge`, `WeightRecord` entries write directly to `androidx.health.connect.client` using `Mass.kilograms`, local `ZoneOffset`, `clientRecordVersion`, and `Device.TYPE_SCALE` metadata.
- In standard desktop/mobile browsers, records stage in a persistent local queue with **Export Health Connect JSON** and **Export CSV** actions.
- **Simulated Data Safeguard:** Simulated readings are blocked from Health Connect sync by default unless you explicitly opt in via **Allow Simulated Test Records** or queue a simulated test record manually.

### Universal Backup, Export/Import & Downgrade Warning
Open **Support & Backup** in the header or footer to export or restore a full OpenFit state JSON backup (`openfit-universal-backup-YYYY-MM-DD.json`) covering Body Test profile inputs, Health Connect settings, and queued weight records.
- **Unknown-Field Preservation:** Unrecognized keys from newer builds are retained inside `_preserved_future_data` across export/import round-trips; malformed entries are silently purged on import.
- **Downgrade Warning:** Importing a backup created by a newer OpenFit schema (`schemaVersion > 1`) preserves unknown fields under `_preserved_future_data` while alerting you that newer-version features are omitted until upgraded.

---

## 4. Repository Directory Map

```text
.
├── .env.example                 # Non-secret build flags (APP_URL, VITE_BASE_PATH, VITE_BRANDING_MODE)
├── .gitignore                   # Excludes node_modules, dist, .env*, .aistudio/, .claude/, *.local
├── AI_CREDITS.md                # Four-layer OSS AI provenance, tool registry, and direction ledger
├── README.md                    # Primary documentation, hardware matrix, and verification guide
├── TRADEMARKS.md                # Independent RogueTK Systems notice and third-party trademarks
├── index.html                   # HTML shell, fonts, and OpenGraph metadata
├── metadata.json                # Workspace manifest
├── package.json                 # Scripts (dev, build, lint, test) and React 19 / Vite dependencies
├── public/assets/aistudio/      # Project charter reference (code_af14a5f8.md)
├── src/
│   ├── App.tsx                  # Root 5-tab layout shell, telemetry wiring, and modal host
│   ├── config/studio.ts         # Centralized branding, repo URL, and unbranded build flag
│   ├── data/nativeSnippets.ts   # Linux Rust (hidapi) and Android Kotlin (L2CAP, Health Connect) snippets
│   ├── types/fitness.ts         # Shared telemetry, Body Test, and Health Connect TypeScript types
│   ├── components/              # Modular UI views (< 460 lines per file)
│   │   ├── AboutSupportModal.tsx
│   │   ├── BodyTestIntroCard.tsx
│   │   ├── BodyTestResultsCard.tsx
│   │   ├── BodyTestSwayCanvas.tsx
│   │   ├── DailyBodyTest.tsx
│   │   ├── DeviceHub.tsx
│   │   ├── HealthConnectPanel.tsx
│   │   ├── Minigames.tsx
│   │   ├── NativeRoadmap.tsx
│   │   ├── Navbar.tsx
│   │   ├── PostureSimulatorPad.tsx
│   │   ├── ProtocolLab.tsx
│   │   └── games/
│   │       ├── SkiSlalomGame.tsx
│   │       └── TableTiltGame.tsx
│   └── lib/
│       ├── balanceBoardMath.ts  # 3-point calibration, CoP math, sway ellipse, and Wii Fit Age
│       ├── hardwareManager.ts   # WebHID/BLE connections, secure-context & Permissions-Policy guards
│       ├── hardwareSimulator.ts # Synchronized 50Hz biomechanical simulator & Report 0x32 encoder
│       ├── healthConnectExport.ts # Strict WeightRecord runtime validation and JSON/CSV builders
│       ├── healthConnectSync.ts # Android bridge sync, local queue, and permission checks
│       ├── universalBackup.ts   # Full-state backup export/import + _preserved_future_data handling
│       └── __tests__/           # Deterministic Bun unit tests (math, Health Connect, backup)
├── tsconfig.json                # Strict TypeScript settings
└── vite.config.ts               # Vite configuration with portable VITE_BASE_PATH (default './')
```

---

## 5. Build Options, Development & Sequential Verification

OpenFit runs entirely client-side and requires **no runtime AI API keys**. Non-secret build flags in `.env.example`:
- `VITE_BASE_PATH` (default `./`): Enables portable relative asset paths for root or subpath static hosting.
- `VITE_BRANDING_MODE` (`branded` default, or `unbranded`): Hides studio-specific attribution links for clean unbranded builds while retaining hardware and non-affiliation disclaimers.

Run install and verification commands **sequentially**:

```bash
npm install
npm run dev      # Starts Vite on http://localhost:3000
npm run lint     # Runs TypeScript verification (tsc --noEmit)
npm run build    # Runs production Vite bundle (vite build)
npm test         # Runs deterministic unit tests via bun test
```

---

## 6. Native Linux & Android Roadmap

Open the **Native Roadmap** tab in the app for copyable Rust (`hidapi`/`hidraw`) Linux drivers, Kotlin Android L2CAP (`PSM 0x11` / `0x13`) drivers, `HealthConnectWeightBridge.kt`, and the cross-platform feasibility matrix.

---

## 7. AI Credits, Support & Trademarks

- **AI Provenance & Human Direction Ledger:** See [AI_CREDITS.md](./AI_CREDITS.md).
- **Project Source:** `https://github.com/RogueTKSystems/OpenFit`
- **In-App Support:** Open **Support & Backup** to copy prefilled system diagnostics or launch a support email (`support@roguetksystems.example`) with up to 5,000 characters of message context.
- **Trademarks:** OpenFit is an independent, unofficial RogueTK Systems interoperability project. See [TRADEMARKS.md](./TRADEMARKS.md).
