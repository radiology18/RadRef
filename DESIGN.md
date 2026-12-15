# LIFE PACS · RadRef — Design System (`DESIGN.md`)

## 1. Surface Mode & Philosophy
- **Primary Mode:** **Operate** (radiology reading-room and on-call clinical workstation).
- **Physical Use Scene:** Low-ambient-light PACS reading rooms (default **Dark PACS** theme) and daytime clinics/wards (**Light Daylight** theme), accessed on desktop workstations, tablets, and mobile phones during shifts.
- **Core Principles:**
  - Precision, scanability, and restraint over visual flair.
  - Every interactive element must look trustworthy at a glance — earned familiarity, zero decorative fluff.
  - Strict separation between chrome/navigation, active calculator/reference content, clinical status output, and copyable report text.

---

## 2. Color & Surface Tokens

### Dark PACS (Default — `data-theme="dark"`, `color-scheme: dark`)
| Token | Value | Role |
| :--- | :--- | :--- |
| `--bg-app` | `#0a0f1a` | Main reading-room canvas |
| `--bg-sidebar` | `#0d1320` | Navigation rail & sticky bars |
| `--bg-card` | `#121927` | Primary card & panel surface |
| `--bg-card-hover` | `#161f31` | Interactive card/row hover |
| `--bg-input` | `#0a0f1a` | Form inputs, report text boxes |
| `--bg-subtle` | `#172031` | Secondary controls, table headers, pills |
| `--border` | `#1e2a3d` | Default hairline divider |
| `--border-strong` | `#314158` | Emphasized control & hover border |
| `--text-main` | `#e6edf7` | Primary text & headings |
| `--text-muted` | `#9fb0c8` | Secondary descriptions & labels (≥ 7:1) |
| `--text-dim` | `#8b9bb4` | Tertiary metadata, hints, counters (≥ 5.5:1 on card) |
| `--accent` | `#38bdf8` | Active selection, primary actions, links |
| `--on-accent` | `#041320` | High-contrast text on solid `--accent` |
| `--emerald` | `#10b981` | Normal / benign / synced status |
| `--amber` | `#f59e0b` | Borderline / caution / follow-up status |
| `--red` | `#ef4444` | Critical / urgent / high-risk status |

### Light Daylight (`data-theme="light"`, `color-scheme: light`)
| Token | Value | Role |
| :--- | :--- | :--- |
| `--bg-app` | `#f1f5f9` | Main canvas |
| `--bg-sidebar` | `#ffffff` | Navigation rail & sticky bars |
| `--bg-card` | `#ffffff` | Primary card surface |
| `--bg-input` | `#f8fafc` | Inputs & report boxes |
| `--bg-subtle` | `#eef2f6` | Secondary controls & table headers |
| `--border` | `#dde5ef` | Default hairline divider |
| `--border-strong` | `#c2cedd` | Emphasized border |
| `--text-main` | `#0f172a` | Primary text |
| `--text-muted` | `#334155` | Secondary descriptions |
| `--text-dim` | `#475569` | Tertiary metadata (≥ 5.4:1 on subtle) |
| `--accent` | `#0284c7` | Primary action & active state |
| `--on-accent` | `#ffffff` | Text on solid `--accent` |
| `--emerald` | `#047857` | Normal / synced status |
| `--amber` | `#b45309` | Caution / follow-up status |
| `--red` | `#dc2626` | Urgent / critical status |

---

## 3. Typography & Numerals
- **UI Sans:** `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, system-ui, sans-serif` (weights `400`, `500`, `600`, `700` — avoid faux `800`).
- **Clinical Monospace:** `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace` — used strictly for measurements, scores, HU values, cutoffs, dates, and keyboard shortcuts.
- **Tabular Numerals:** `font-variant-numeric: tabular-nums` enforced on all calculator outputs (`.metric-main`), reference tables (`.val-mono`, `table.ref-table`), numeric inputs, and counters so numbers never shift horizontally during input.
- **Scale & Measure:** Fixed `px`/`rem` scale (1.15–1.2 ratio), heading tracking `-0.025em` max, descriptive prose constrained to `65–75ch`.

---

## 4. Surfaces, Elevation & Layout Rules
- **Single Elevation Declaration:**
  - Resting cards use `1px solid var(--border)` with flat `var(--bg-card)` surface (no resting drop shadow, no cyan gradient washes).
  - Soft offset shadows (`--shadow`, `--shadow-elevated`) are reserved exclusively for expanded/active cards, dropdowns, sticky headers, modals, PACS lightboxes, and toasts.
- **Semantic Boxes (No One-Sided Stripes):**
  - `.result-box`, `.gloss-report-box`, and `.plantao-tile` use a **full semantic border** + subtle semantic surface tint + leading status pill/tag rather than one-sided `border-left` bars.
- **Radii:** Cards `12px` (`--radius`), controls/inputs `8px` (`--radius-sm`), small badges/pills `6px` or `999px`.
- **No Kicker Eyebrows / No Gradient Text:** Titles use clear weight and solid semantic color (`--text-main` + `--accent`) without uppercase eyebrow labels above headings.

---

## 5. Iconography & Browser Surfaces
- **Unified SVG Icon Family:** All navigation, topbar, section header, home action, and mobile bottom-bar icons use `1.75–2px` stroke Lucide-style inline SVGs (`fill="none"`, `stroke="currentColor"`, `stroke-linecap="round"`, `stroke-linejoin="round"`). Do not use raw emojis or Unicode glyphs as UI chrome icons.
- **Native Browser Polish:**
  - Explicit `color-scheme: dark` / `light` so native `<select>` popups and `<input type="date">` pickers match the active theme.
  - Themed `::selection`, `caret-color: var(--accent)`, thin dark/light scrollbars, and universal `:focus-visible` focus rings (`2px solid var(--accent)`, `2px` offset).

---

## 6. Motion & Responsive Behavior
- **Purposeful Motion Only:** `150–200ms` exponential ease-out (`cubic-bezier(0.22, 1, 0.36, 1)`) for state transitions, accordion reveals, and copy confirmations. No infinite breathing pulses, no decorative scan sweeps, no horizontal hover jitter on navigation items.
- **Reduced Motion:** Full `@media (prefers-reduced-motion: reduce)` override.
- **Responsive Breakpoints:**
  - `≤ 1120px`: Single-column card grid.
  - `≤ 900px`: Off-canvas sidebar drawer + fixed 5-item mobile bottom navigation bar (`Início`, `Plantão`, `Buscar`, `Favoritos`, `Menu`) with `≥ 48px` touch targets and safe-area padding.
  - `≤ 640px`: Single-column form grids, compact topbar, horizontally scrollable clinical sub-tabs.
