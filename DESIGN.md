# RadRef — Design System (`DESIGN.md`)

## 1. Brand Identity & Surface Philosophy
- **Brand:** **RadRef — Referência em Radiologia** (independent clinical identity; standalone geometric emblem at [`assets/radref-logo.svg`](assets/radref-logo.svg)).
- **Logo Anatomy:**
  - **Frame:** Anodized carbon squircle (`#131c21 → #090d10`) with a subtle Surgical Teal hairline border.
  - **Aperture Ring & Caliper Ticks:** Segmented gantry/crosshair ring referencing CT/MRI bore geometry and radiological caliper precision.
  - **Monogram:** Architectural titanium-white `R` stem & bowl with a **Surgical Teal** diagonal reference leg and focal measurement dot.
- **Wordmark:** `Rad` (`--text-main`) + `Ref` (`--accent`) set in **Plus Jakarta Sans** (`800`, `-0.03em` tracking).
- **Primary Mode:** **Operate** (radiology reading-room and on-call clinical workstation).
- **Physical Use Scene:** Low-ambient-light PACS reading rooms (default **Carbono Fosco** dark theme) and daytime clinics/wards (**Papel Clínico** light theme), across desktop workstations, tablets, and mobile phones.

---

## 2. Color & Surface Tokens ("Carbono Fosco & Teal Cirúrgico")

### Dark Mode — Carbono Fosco (Default — `data-theme="dark"`, `color-scheme: dark`)
| Token | Value | Role |
| :--- | :--- | :--- |
| `--bg-app` | `#0b0e11` | Main calibrated low-glare reading-room canvas |
| `--bg-sidebar` | `#0f1318` | Navigation rail & sticky bars |
| `--bg-card` | `#141920` | Primary card & panel surface |
| `--bg-card-hover` | `#192029` | Interactive card/row hover |
| `--bg-input` | `#0c1014` | Form inputs, report text boxes |
| `--bg-subtle` | `#1a212b` | Secondary controls, table headers, pills |
| `--border` | `#222b36` | Default hairline divider |
| `--border-strong` | `#334152` | Emphasized control & hover border |
| `--text-main` | `#eef2f6` | Primary text & headings |
| `--text-muted` | `#9aa7b8` | Secondary descriptions & labels (≥ 7:1) |
| `--text-dim` | `#7d8c9f` | Tertiary metadata, hints, counters (≥ 5.2:1 on card) |
| `--accent` | `#2dd4bf` | Surgical Teal — active selection, primary actions, links |
| `--on-accent` | `#041a18` | High-contrast ink on solid `--accent` |
| `--emerald` | `#34d399` | Normal / benign / synced status |
| `--amber` | `#fbbf24` | Borderline / caution / follow-up status |
| `--red` | `#f87171` | Critical / urgent / high-risk status |

### Light Mode — Papel Clínico (`data-theme="light"`, `color-scheme: light`)
| Token | Value | Role |
| :--- | :--- | :--- |
| `--bg-app` | `#f5f7f8` | Archival cool-neutral canvas |
| `--bg-sidebar` | `#ffffff` | Navigation rail & sticky bars |
| `--bg-card` | `#ffffff` | Primary card surface |
| `--bg-input` | `#f8fafb` | Inputs & report boxes |
| `--bg-subtle` | `#edf1f4` | Secondary controls & table headers |
| `--border` | `#dce3e9` | Default hairline divider |
| `--border-strong` | `#becad4` | Emphasized border |
| `--text-main` | `#0f1720` | Primary text |
| `--text-muted` | `#3b4958` | Secondary descriptions |
| `--text-dim` | `#546476` | Tertiary metadata (≥ 5.3:1 on subtle) |
| `--accent` | `#0d9488` | Deep Surgical Teal — primary action & active state |
| `--on-accent` | `#ffffff` | Text on solid `--accent` |
| `--emerald` | `#047857` | Normal / synced status |
| `--amber` | `#b45309` | Caution / follow-up status |
| `--red` | `#dc2626` | Urgent / critical status |

---

## 3. Typography & Numerals
- **Display & Headings (`--font-display`):** `'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif` (weights `600`, `700`, `800`) — used for the RadRef wordmark, Home hero title, section headers, and card titles.
- **UI Sans (`--font-sans`):** `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, system-ui, sans-serif` (weights `400`, `500`, `600`, `700`) — used for body copy, clinical forms, pills, and reference tables.
- **Clinical Monospace (`--font-mono`):** `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace` — used strictly for measurements, scores, HU values, cutoffs, dates, and keyboard shortcuts (`Ctrl+K`).
- **Tabular Numerals:** `font-variant-numeric: tabular-nums` enforced on all calculator outputs (`.metric-main`), reference tables (`.val-mono`, `table.ref-table`), numeric inputs, and counters so numbers never shift horizontally during input.
- **Scale & Measure:** Fixed `px`/`rem` scale (1.15–1.2 ratio), heading tracking `-0.025em` to `-0.03em`, descriptive prose constrained to `65–75ch`.

---

## 4. Surfaces, Elevation & Layout Rules
- **Single Elevation Declaration:**
  - Resting cards use `1px solid var(--border)` with flat `var(--bg-card)` surface (no resting drop shadow, no loud gradient washes).
  - Soft offset shadows (`--shadow`, `--shadow-elevated`) are reserved exclusively for expanded/active cards, dropdowns, sticky headers, modals, PACS lightboxes, and toasts.
- **Semantic Boxes:**
  - `.result-box`, `.gloss-report-box`, and `.plantao-tile` use a **full semantic border** + subtle semantic surface tint + leading status pill/tag.
- **Radii:** Cards `12px` (`--radius`), controls/inputs `8px` (`--radius-sm`), small badges/pills `6px` or `999px`.
- **No Kicker Eyebrows / No Gradient Text:** Titles use clear weight and solid semantic color (`--text-main` + `--accent`).

---

## 5. Iconography & Browser Surfaces
- **Unified SVG Icon Family:** All navigation, topbar, section header, home action, and mobile bottom-bar icons use `1.75–2px` stroke Lucide-style inline SVGs (`fill="none"`, `stroke="currentColor"`, `stroke-linecap="round"`, `stroke-linejoin="round"`).
- **Native Browser Polish:**
  - Explicit `color-scheme: dark` / `light` so native `<select>` popups and `<input type="date">` pickers match the active theme.
  - Themed `::selection`, `caret-color: var(--accent)`, thin dark/light scrollbars, and universal `:focus-visible` focus rings (`2px solid var(--accent)`, `2px` offset).

---

## 6. Motion & Responsive Behavior
- **Purposeful Motion Only:** `150–200ms` exponential ease-out (`cubic-bezier(0.22, 1, 0.36, 1)`) for state transitions, accordion reveals, and copy confirmations.
- **Reduced Motion:** Full `@media (prefers-reduced-motion: reduce)` override.
- **Responsive Breakpoints:**
  - `≤ 1120px`: Single-column card grid.
  - `≤ 900px`: Off-canvas sidebar drawer + fixed 5-item mobile bottom navigation bar (`Início`, `Plantão`, `Buscar`, `Favoritos`, `Menu`) with `≥ 48px` touch targets and safe-area padding.
  - `≤ 640px`: Single-column form grids, compact topbar, horizontally scrollable clinical sub-tabs.
