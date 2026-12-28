# AI Credits & Provenance Ledger (OSS-AI-CREDITS)

## 1. Metadata Strip

| Field | Value |
| :--- | :--- |
| **Repository** | `https://github.com/RogueTKSystems/OpenFit` |
| **Maintainer / Studio** | RogueTK Systems (Independent, Unofficial Interoperability Project) |
| **Project Tier** | `TIER_2_STANDARD` (`OpenFit v0.1.0`) |
| **Primary Stack** | React 19, TypeScript, Tailwind CSS v4, HTML5 Canvas 2D, Vite |
| **Last Audited / Synced** | `2026-12-27` |
| **Runtime AI Usage** | Zero runtime LLM calls (all computation, biomechanics math, and 50Hz simulation run locally in the browser) |

---

## 2. Tool & Model Registry

| Assistant / Tooling | Role in Development | Active Scope |
| :--- | :--- | :--- |
| **Google AI Studio Build (`gemini-4-hydrogen`)** | Implementation engine, architecture modularization, compliance auditing, and unit test authoring | Scaffolded web companion, WebHID/BLE handlers, Health Connect queue, backup system, docs, and test suite |
| **TypeScript (`tsc --noEmit`) & Vite** | Static type verification and production bundler | Verified type safety and relative asset output (`VITE_BASE_PATH`) |
| **Bun Test Runner (`bun test`)** | Deterministic unit test execution | Verified biomechanics math, Health Connect boundary guards, and Universal Backup round-trips |

---

## 3. Human Direction Ledger

All product goals, hardware prioritization, architectural contracts, and compliance standards were directed by the human project lead across iterative prompts:

1. **Architecture & Feasibility Scope:** Defined the core objective to port/clone *Wii Fit*, *Wii Fit+*, and *Wii Fit U* tracking styles for Linux and Android while targeting Wii Balance Board (`RVL-WBC-01`), EA Sports Active straps, Amazfit Balance 2, and Renpho MorphoScan Nova.
2. **Feature & Transport Decisions:** Selected Daily Body Test, Center-of-Pressure postural sway, and Wii Fit Balance Age as primary focus, backed by live WebHID / Web Bluetooth with a realistic 50Hz simulation fallback.
3. **Mandatory Project Charter:** Authored and enforced `public/assets/aistudio/code_af14a5f8.md` locking stack invariants, calibration constants, honest telemetry badging, and known hardware gaps.
4. **Health Connect Integration:** Requested Android Health Connect `WeightRecord` sync (`window.OpenFitAndroidBridge` + Web Companion JSON/CSV export queue + simulated-data safeguards).
5. **Tier 2 Compliance & Quality Hardening:** Directed full compliance audits (`audit now`, `Check Compliance!`) enforcing PII/secret hygiene, `< 500` line modularization, 3-level `[L1]/[L2]/[L3]` comments, Universal Backup with `_preserved_future_data`, deterministic unit tests, `VITE_BASE_PATH`/`VITE_BRANDING_MODE` portability, and zero em dashes.

---

## 4. Module Provenance Map

| Module / Directory | Responsibility | Origin & Verification Notes |
| :--- | :--- | :--- |
| `src/lib/balanceBoardMath.ts` | Nintendo 3-point EEPROM piecewise calibration, CoP offsets, 95% confidence ellipse sway area, and Wii Fit Age curve | Human-directed spec, AI-implemented, verified via `balanceBoardMath.test.ts` |
| `src/lib/hardwareSimulator.ts` | Synchronized 50Hz sway synthesis, inverse mass-to-ADC ticks, Report `0x32` frames, Amazfit/Renpho/EA Active sims | Extracted from `hardwareManager.ts`; verified via round-trip ADC tests |
| `src/lib/hardwareManager.ts` | WebHID & Web Bluetooth device pairing, secure-context & `Permissions-Policy` fallback guards, event dispatch | AI-assisted implementation; hardware paths require physical Linux/Android devices for live E2E checks |
| `src/lib/healthConnectSync.ts`, `healthConnectExport.ts` | `WeightRecord` construction, Android WebView bridge dispatch, simulated-record blocking, strict runtime validation, JSON/CSV exports | AI-assisted implementation; verified via `healthConnectSync.test.ts` |
| `src/lib/universalBackup.ts` | Versioned full-state backup export/import, `_preserved_future_data` retention, silent corrupt-entry purge, downgrade detection | AI-assisted implementation; verified via `universalBackup.test.ts` |
| `src/components/*` & `src/data/nativeSnippets.ts` | 5-tab UI (`DailyBodyTest`, `Minigames`, `DeviceHub`, `NativeRoadmap`, `ProtocolLab`) and `AboutSupportModal` | Modularized under 460 lines/file; compiled via `tsc --noEmit` and `vite build` |
| `src/config/studio.ts`, `vite.config.ts` | Studio branding constants, `https://github.com/RogueTKSystems/OpenFit`, `VITE_BRANDING_MODE`, relative `VITE_BASE_PATH` | AI-assisted implementation per RogueTK Systems build hygiene policy |

---

## 5. Commit Trailer Policy

Commits incorporating AI-assisted edits in `https://github.com/RogueTKSystems/OpenFit` should use Conventional Commits with explicit attribution and DCO sign-off trailers:

```text
Assisted-By: Gemini (Google AI Studio Build)
Signed-off-by: <Human Maintainer Name> <noreply@github.com>
```

Note: Keep personal or private emails out of committed source files and use your chosen Git identity or GitHub noreply address in `Signed-off-by:` trailers.
