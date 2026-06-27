# BUILD — Kalkulator PPh 21 TER + Slip Gaji

Built 2026-06-27 from RECOMMENDED idea `ideas/2026-06-27.md` #1.

## Done (works now)
- Single `index.html`, vanilla JS, zero deps, zero backend. Opens via `file://`.
- TER A/B/C tables hardcoded from Lampiran PMK 168/2023 (44 brackets each, 0%–34%).
- PTKP → TER category mapping (8 statuses).
- Monthly calc: bruto × TER → PPh 21; optional BPJS Kesehatan 1% / JHT 2% / JP 1%; take-home.
- Step-by-step breakdown UI (educational, not a black box).
- Slip gaji A5 print layout via `window.print()` + `@media print`. No PDF lib.
- localStorage single-slot autosave of last entry; reset button.
- Freemium "Premium" upsell — localStorage stub, no real payment.
- `test.mjs`: extracts TER tables + pure functions from the HTML and asserts table
  integrity (monotonic brackets, top rate 34%, last=Infinity), category mapping,
  boundary lookups, and 4 worked calc examples. **All checks pass** (`node test.mjs`).

## Stubbed / not finished
- **Desember (Masa Pajak terakhir):** out of scope. Dec requires Pasal-17 annual
  recompute (PPh setahun − Jan–Nov withheld). Documented as a limitation, not built.
- **Payment:** "Beli Premium" only flips a localStorage flag. No gateway.
- **Multi-karyawan:** one slot only; premium multi-employee + bulk print not built.
- **Company name on slip:** reads `localStorage.pph21_co` if set, else placeholder
  "Nama Usaha Anda" — no UI field to set it yet (minor).

## Verification done
- `node test.mjs` → "All checks passed."
- Manually re-checked early TER A brackets vs PMK 168/2023 (≤5.4jt=0%, →5.65jt=0.25%,
  →5.95jt=0.5%, →6.3jt=0.75%, →6.75jt=1%): match.
- Worked example: TK/0, bruto 10jt → TER A 2% → PPh 200.000 (matches DJP examples).

## Next steps (if promoted)
1. Add a "Nama Usaha" input that saves to `localStorage.pph21_co` for the slip header.
2. Add Desember recompute mode (annual Pasal 17) — the one real accuracy gap.
3. Real payment for premium (Lynk.id / Mayar) before charging.
4. QA print: open in Chrome, verify A5 slip renders clean, margins off.
5. Cross-check full TER tables against the official PMK 168/2023 PDF one more time
   before any paid listing — high brackets weren't all manually re-verified.
