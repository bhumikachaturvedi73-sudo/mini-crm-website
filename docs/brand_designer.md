# ⚡ WAV Brand Designer
#### WavDigital Solutions — Complete Visual Identity & Design System

> **Document Type**: Living Brand Designer Reference
> **Version**: 1.0
> **Product Line**: WAV (WAV: CRM, WAV: Outreach, WAV: Insights)
> **Maintainer**: WavDigital Solutions Design Team

---

## 0. ⚙️ Frontend Tech Stack

> [!IMPORTANT]
> All UI work must be done within this technology stack. Do not introduce new frameworks or libraries without updating this document.

### Framework & Runtime
| Technology | Role |
|:---|:---|
| **Next.js** | App framework — App Router, RSC, file-based routing |
| **React** | UI component runtime |
| **TypeScript** | Static typing across the entire codebase |

### Styling Pipeline
| Technology | Role |
|:---|:---|
| **Tailwind CSS v4** | Utility-first CSS (CSS-native, no `tailwind.config.js`) |
| **PostCSS** | Tailwind compilation pipeline |
| **tw-animate-css** | Pre-built animation utilities |
| **tailwind-merge** | Conflict-safe Tailwind class merging |

> [!NOTE]
> Tailwind v4 uses CSS-native configuration. **All design tokens are defined as CSS custom properties** in `src/app/globals.css` — not in a `tailwind.config.js` file. See Section 14 for the full token reference.

### Component Layer
| Technology | Role |
|:---|:---|
| **shadcn/ui** | Copy-paste component library (fully WAV-customized) |
| **@base-ui/react** | Unstyled accessible primitives powering shadcn components |
| **class-variance-authority (CVA)** | Type-safe component variant definitions |
| **clsx** | Conditional className builder |

**shadcn/ui config** (`components.json`):
```json
{
  "style": "base-nova",
  "rsc": true,
  "tsx": true,
  "iconLibrary": "lucide",
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui"
  }
}
```

### Icons & Data Visualization
| Technology | Role |
|:---|:---|
| **Lucide React** | Stroke-based icon library (1.5px default stroke weight) |
| **Recharts** | React chart library (BarChart, LineChart, PieChart, etc.) |

### The WAV Component Utility Triple
Every WAV component uses this exact import pattern:

```typescript
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"  // wraps clsx + tailwind-merge
import { clsx, type ClassValue } from "clsx"
```

```typescript
// lib/utils.ts
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

### Directory Structure
```
frontend/
├── src/
│   ├── app/              # Next.js App Router — pages, layouts, globals.css
│   ├── components/
│   │   └── ui/           # shadcn/ui component instances (WAV-customized)
│   └── lib/
│       └── utils.ts      # cn() utility
├── components.json       # shadcn/ui configuration
├── next.config.ts        # Next.js configuration
├── postcss.config.mjs    # PostCSS / Tailwind build pipeline
└── tsconfig.json         # TypeScript configuration
```

> For the full-stack architecture (backend, database, DevOps), see [tech-stack.md](./tech-stack.md).

---

## 1. 🧭 Brand Philosophy

WAV is built for operators — not tourists. The aesthetic is a **command center**, not a landing page. Every design decision should answer one question: *does this give the operator more clarity, more speed, or more control?*

### Design Pillars

| Pillar | Principle | Anti-pattern |
|:---|:---|:---|
| **Precision** | Sharp edges, exact spacing, zero ambiguity | Rounded blobs, soft shadows, decorative fills |
| **Density** | Information-rich surfaces with intentional whitespace | Empty padding, oversized cards, filler copy |
| **Signal** | Neon Lime reserved for primary action and live state only | Lime used as decoration or passive color |
| **Speed** | Micro-interactions under 200ms, no blocking modals | Loading spinners for sub-100ms operations |

---

## 2. 🎨 Color System

### 2.1 Brand Accent Tokens

The main company brand color (Neon Lime) serves as a universal signature accent color across all systems, whereas each application uses its own distinctive primary brand color.

| Token | Name | Hex | HSL | Usage |
|:---|:---|:---|:---|:---|
| `--ring` / `--accent-brand` | Neon Lime | `#a6ff00` | `hsl(79 100% 50%)` | Universal brand signature, highlight active rings, focus outline |
| `--destructive` | Destructive Red | `#fb3748` | `hsl(350 96% 58%)` | Error states, delete actions, danger zones |

### 2.2 Product-Specific Brand Colors

To establish distinct identities, each WAV product has a dedicated primary color system.

| Product | Primary Token | Hex Code | HSL | Hover Hex | HSL Hover | Usage |
|:---|:---|:---|:---|:---|:---|:---|
| **WAV CRM** | `--primary` | `#ffd000` | `hsl(49 100% 50%)` | `#d9b000` | `hsl(49 100% 43%)` | Sales & client pipeline, lead cards, CRM buttons |
| **WAV School ERP** | `--primary` | `#3b82f6` | `hsl(217 91% 60%)` | `#2563eb` | `hsl(221 83% 53%)` | School admin buttons, scheduling cards, student portal |
| **WAV Kirana ERP** | `--primary` | `#f97316` | `hsl(24 95% 53%)` | `#ea580c` | `hsl(24 95% 48%)` | Retail & billing buttons, inventory alerts |

### 2.2 Surface Layer Stack

```
┌─────────────────────────────────────────────┐
│  SIDEBAR / DRAWER          #151720  (Midnight Black)   z-layer: Nav  │
├─────────────────────────────────────────────┤
│  PAGE BACKGROUND           #181b25  (Gunmetal Gray)    z-layer: Base │
├─────────────────────────────────────────────┤
│  CARD / POPOVER / DIALOG   #1c202b  (Slate Card)       z-layer: +1   │
├─────────────────────────────────────────────┤
│  BORDER / INPUT OUTLINE    #2a2e3b  (Dark Border)      z-layer: Edge │
└─────────────────────────────────────────────┘
```

| Token | Name | Hex | Usage |
|:---|:---|:---|:---|
| `--sidebar` | Midnight Black | `#151720` | Sidebar, navigation rail, drawer sheets |
| `--background` | Gunmetal Gray | `#181b25` | Main body background |
| `--card` / `--popover` | Slate Card | `#1c202b` | Cards, dropdowns, dialog bodies |
| `--border` / `--input` | Dark Border | `#2a2e3b` | Dividers, field outlines, disabled states |
| `--secondary` / `--muted` | Slate Gray | `#525866` | Secondary text, inactive labels, placeholders |

### 2.3 Foreground Tokens

| Token | Hex | Contrast vs. Background | Usage |
|:---|:---|:---|:---|
| `--foreground` | `#f0f2f7` | 14.5:1 ✅ AAA | Primary body text |
| `--muted-foreground` | `#8a93a8` | 4.6:1 ✅ AA | Labels, subtitles, timestamps |
| `--card-foreground` | `#e8eaf2` | 13.1:1 ✅ AAA | Text inside card surfaces |

### 2.4 Status & Signal Palette

```
● #35c500  SUCCESS    — Active, live, confirmed, healthy
● #ffd000  WARNING    — Pending, partial, needs attention  
● #3b82f6  INFO       — System messages, help, informational badges
● #fa233b  ALERT      — Failed, blocked, overdue
```

### 2.5 Data Visualization Sequence

For charts, use this ordered sequence. Never use two adjacent colors from the same hue family:

```
1. #003BDE  Deep Blue       (primary data series)
2. #E07A5F  Warm Terracotta (secondary series)
3. #94C21F  Lime Green      (tertiary / positive)
4. #46A977  Emerald         (quaternary / stable)
5. #eab308  Golden Yellow   (warning/pending series)
6. #06b6d4  Cyan            (informational)
7. #14b8a6  Teal            (additional)
8. #64748b  Slate           (neutral/inactive)
```

---

## 3. 📐 Typography System

### 3.1 Type Stack

```
Display / Logo:   "Inter Variable"  →  font-weight: 900 (Black)
Headlines:        "Inter Variable"  →  font-weight: 800 (ExtraBold)
Subheaders:       "Inter Variable"  →  font-weight: 700 (Bold), UPPERCASE, tracking-widest
Body / UI:        "Inter Variable"  →  font-weight: 500 (Medium) / 400 (Normal)
Data / Mono:      "JetBrains Mono" →  font-weight: 500, tabular-nums
Caption / Label:  "Inter Variable"  →  font-weight: 700 (Bold), 10px, text-muted-foreground
```

### 3.2 Type Scale

| Role | Size | Weight | Tracking | Line Height | Example Use |
|:---|:---|:---|:---|:---|:---|
| **Display** | `2.5rem` (40px) | 900 | `-0.04em` | 1.0 | Hero / Logo lockup |
| **H1** | `1.75rem` (28px) | 800 | `-0.03em` | 1.15 | Page title |
| **H2** | `1.25rem` (20px) | 800 | `-0.025em` | 1.2 | Section title |
| **H3** | `1rem` (16px) | 700 | `-0.01em` | 1.3 | Card header |
| **Subheader Label** | `0.625rem` (10px) | 700 | `+0.12em` | — | Section eyebrows, UPPERCASE |
| **Body** | `0.875rem` (14px) | 500 | `0` | 1.6 | Paragraph text, descriptions |
| **UI / Button** | `0.75rem` (12px) | 600 | `0` | — | Button labels, field labels |
| **Caption** | `0.625rem` (10px) | 700 | `+0.06em` | — | Timestamps, metadata |
| **Data / Stat** | `1.5rem` (24px) | 800 | `-0.03em` | — | KPI numbers, dashboard figures |
| **Micro Label** | `0.5625rem` (9px) | 700 | `+0.08em` | — | Chart axis labels, badge text |

### 3.3 Typography Rules

> [!IMPORTANT]
> **Eyebrow labels** (section headers like "QUICK ACCESS CAMPAIGNS") MUST be:
> - `font-size: 10px`
> - `font-weight: 700`
> - `text-transform: uppercase`
> - `letter-spacing: 0.12em`
> - `color: var(--muted-foreground)`

```css
/* WAV Eyebrow Label */
.wav-eyebrow {
  font-size: 0.625rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--muted-foreground); /* #525866 */
}

/* WAV KPI Figure */
.wav-stat-display {
  font-size: 1.5rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
  color: var(--foreground);
}
```

---

## 4. 📏 Spacing & Layout System

### 4.1 Base Grid

- **Base unit**: `4px` (Tailwind default)
- **Content max-width**: `1440px` (full-bleed dashboard)
- **Sidebar width**: `240px` (collapsed: `56px`)
- **Page padding**: `2rem` (32px) horizontal, `2rem` vertical

### 4.2 Spacing Scale in Use

| Token | px | Usage |
|:---|:---|:---|
| `gap-1` | 4px | Icon-to-label gaps |
| `gap-2` | 8px | Badge internals, tight row spacing |
| `gap-3` | 12px | Form field label to input |
| `gap-4` | 16px | Default card internal spacing |
| `gap-5` | 20px | Card-to-card gaps in grids |
| `gap-6` | 24px | Section-to-section gaps |
| `gap-8` | 32px | Page-level sections |
| `p-5` | 20px | Standard card padding |
| `p-8` | 32px | Page body padding |

### 4.3 Layout Grid Templates

```
┌─────────────────────────────────────────────────────────┐
│ SIDEBAR (240px fixed)  │  MAIN CONTENT AREA (flex-1)    │
│                        │  ┌─────────────────────────┐   │
│  WAV Logo              │  │ Page Header + Actions   │   │
│  ─────────────────     │  ├──────┬──────┬────────┤   │
│  Nav Items             │  │ KPI  │ KPI  │ KPI    │   │
│  (active = Lime)       │  ├──────┴──────┴────────┤   │
│                        │  │ Chart 2/3      │ 1/3  │   │
│  ─────────────────     │  ├──────────┬────────────┤   │
│  Bottom: User info     │  │ Table              │   │
│                        │  └──────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

**Standard grid patterns:**
- **KPI Row**: `grid-cols-4` (desktop) → `grid-cols-2` (tablet) → `grid-cols-1` (mobile)
- **Chart Split**: `lg:grid-cols-3` with `col-span-2` for main chart + `col-span-1` for pie
- **Content Split**: `lg:grid-cols-2` for equal analytical panels
- **Responsive Grid Constraint**: Avoid hardcoded, fixed-column layouts (like inline `gridTemplateColumns: "1fr 1fr"`). All column grids must use Tailwind breakpoint classes (e.g., `grid grid-cols-1 lg:grid-cols-2`) to stack gracefully on mobile and tablet screens. When columns stack, dividers must adapt (e.g., changing from `border-r` on desktop to `border-b` on mobile).

---

## 5. 🔲 Border Radius Policy

> [!IMPORTANT]
> **WAV enforces a Zero-Radius design policy** for all main structural elements.

| Element | Radius | Token |
|:---|:---|:---|
| Buttons | `0px` | `rounded-none` |
| Cards | `0px` | `rounded-none` / `rounded-sm` |
| Inputs / Selects | `0px` | `rounded-sm` |
| Sidebar | `0px` | — |
| Modals / Dialogs | `0px` | — |
| Tooltips / Popovers | `2px` | `rounded-sm` |
| **Exceptions**: | | |
| Avatar circles | `9999px` | `rounded-full` |
| Status indicator dots | `9999px` | `rounded-full` |
| Progress pills | `9999px` | `rounded-full` |

---

## 6. 🧩 Component Anatomy

### 6.1 WAV Button System

```
┌──────────────────────────────────┐
│  PRIMARY BUTTON (Neon Lime)      │
│  ┌──────────────────────────┐    │
│  │  [ Icon ]  Label Text    │    │
│  └──────────────────────────┘    │
│  bg: #a6ff00  |  text: #000000   │
│  hover: #8fd900 (200ms ease)     │
│  focus: 2px solid #a6ff00 + 2px  │
│         offset ring              │
│  radius: 0px                     │
│  padding: 8px 16px               │
│  font: 12px / 600 / tracking-0   │
└──────────────────────────────────┘

SECONDARY: bg: transparent | border: 1px #2a2e3b | text: #f0f2f7
GHOST:     bg: transparent | border: none | text: #8a93a8
DANGER:    bg: #fb3748 | text: #ffffff
```

```css
/* WAV Primary Button */
.btn-wav-primary {
  background-color: #a6ff00;
  color: #000000;
  border: none;
  border-radius: 0;
  padding: 8px 16px;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0;
  transition: background-color 150ms ease, transform 100ms ease;
  cursor: pointer;
}
.btn-wav-primary:hover  { background-color: #8fd900; }
.btn-wav-primary:active { transform: scale(0.98); }
.btn-wav-primary:focus-visible {
  outline: 2px solid #a6ff00;
  outline-offset: 2px;
}
```

### 6.2 WAV Card Component

```
┌─────────────────────────────────────────┐ ← border: 1px solid #2a2e3b
│                                         │   bg: #1c202b
│  [Icon 9×9]   EYEBROW LABEL        [⋯] │ ← CardHeader (p-5)
│  ─────────────────────────────────────  │ ← border-bottom: 1px #2a2e3b
│                                         │
│  Content Area                           │ ← CardContent (p-5)
│                                         │
└─────────────────────────────────────────┘
  border-radius: 0px | shadow: none
```

### 6.3 WAV Badge / Status Pill

```css
/* High Priority */
.badge-high    { background: #2d0a0e; color: #fa233b; border: 1px solid #4a1020; }
/* Medium Priority */
.badge-medium  { background: #2a1f00; color: #ffd000; border: 1px solid #3d2d00; }
/* Low Priority */
.badge-low     { background: #0a1a3d; color: #3b82f6; border: 1px solid #1a2f5a; }
/* Success */
.badge-success { background: #0a2000; color: #35c500; border: 1px solid #1a3a00; }

/* All badges */
[class^="badge-"] {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  font-size: 9px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  border-radius: 0px; /* WAV zero-radius policy */
}
```

### 6.4 WAV Navigation Sidebar

```
┌────────────────────────────┐
│  WAV                       │ ← Logo (font-black, #a6ff00 dot accent)
│  ─────────────────────     │
│                            │
│  ◉ Dashboard               │ ← Active: bg: rgba(166,255,0,0.1)
│    border-left: 3px #a6ff00│   text: #a6ff00
│                            │
│  ○ Leads                   │ ← Inactive: text: #525866
│  ○ Campaigns               │   hover: text: #f0f2f7, bg: rgba(255,255,255,0.04)
│  ○ Outreach                │
│  ○ Analytics               │
│  ─────────────────────     │
│  ○ Settings                │
│                            │
│  [ Avatar ]  User Name     │ ← Bottom section
│              user@wav.io   │
└────────────────────────────┘
```

```css
/* Active nav item */
.nav-item-active {
  background-color: rgba(166, 255, 0, 0.08);
  color: #a6ff00;
  border-left: 3px solid #a6ff00;
  padding-left: calc(1rem - 3px); /* compensate for border */
}
/* Inactive nav item */
.nav-item {
  color: #525866;
  border-left: 3px solid transparent;
  transition: all 150ms ease;
}
.nav-item:hover {
  color: #f0f2f7;
  background-color: rgba(255, 255, 255, 0.04);
}
```

---

## 7. ✨ Motion & Animation System

### 7.1 Timing Principles

| Type | Duration | Easing | Used For |
|:---|:---|:---|:---|
| **Micro** | `100ms` | `ease` | Button press scale, icon nudge |
| **Fast** | `150ms` | `ease` | Hover state transitions (color, opacity) |
| **Standard** | `200ms` | `ease-in-out` | Sidebar item hover, card border color |
| **Expand** | `250ms` | `cubic-bezier(0.4,0,0.2,1)` | Dropdown open, tooltip appear |
| **Page** | `300ms` | `ease-in-out` | Route transitions, panel slide-in |

> [!NOTE]
> Never animate `width`, `height`, or `top/left`. Animate `transform` and `opacity` exclusively for GPU-composited performance.

### 7.2 Motion Rules

```css
/* Respect reduced motion preference */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}

/* Standard hover transition (apply globally to interactive elements) */
.wav-interactive {
  transition: background-color 150ms ease,
              color 150ms ease,
              border-color 150ms ease,
              opacity 150ms ease,
              transform 100ms ease;
}
```

### 7.3 Signature Animations

```css
/* WAV Loading Spinner (dark theme) */
.wav-spinner {
  width: 32px;
  height: 32px;
  border: 3px solid rgba(166, 255, 0, 0.15);
  border-top-color: #a6ff00;
  border-radius: 50%;
  animation: wav-spin 700ms linear infinite;
}
@keyframes wav-spin { to { transform: rotate(360deg); } }

/* Neon Lime pulse (for live/active indicators) */
.wav-pulse-lime {
  animation: wav-pulse 2s ease-in-out infinite;
}
@keyframes wav-pulse {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.4; }
}

/* Shimmer skeleton (loading state) */
.wav-skeleton {
  background: linear-gradient(
    90deg,
    #1c202b 25%,
    #22263a 50%,
    #1c202b 75%
  );
  background-size: 200% 100%;
  animation: wav-shimmer 1.5s infinite;
}
@keyframes wav-shimmer {
  from { background-position: 200% 0; }
  to   { background-position: -200% 0; }
}
```

---

## 8. 🔤 Logo & Wordmark

### 8.1 WAV Wordmark Rules

```
 WAV
 ───
 Font:    Inter Black (900)
 Case:    ALL CAPS
 Color:   Primary = #f0f2f7 (on dark)  |  Inverted = #151720 (on light)
 Dot/Tag: "•" accent in #a6ff00 (Neon Lime) for the "WAV:" product prefix format
```

**Product prefix format:**
```
WAV: CRM       ← "WAV:" in #a6ff00, "CRM" in #f0f2f7
WAV: Outreach
WAV: Insights
```

### 8.2 Logo Clearspace

Minimum clearspace around the WAV wordmark = `1× the cap-height` of the logotype on all sides.

### 8.3 Logo Misuse

| ❌ Never | ✅ Always |
|:---|:---|
| Rotate the logotype | Keep horizontal orientation |
| Apply gradients to the text | Use flat, single-color fills |
| Place on low-contrast backgrounds | Ensure min 4.5:1 contrast |
| Use Neon Lime on Neon Lime | Only Lime on dark surfaces |
| Stretch or condense the letterforms | Use `font-stretch: normal` |

---

## 9. 🖼️ Iconography

### 9.1 Icon System

**Library**: [Lucide Icons](https://lucide.dev) (stroke-based, consistent weight)

| Rule | Spec |
|:---|:---|
| Stroke width | `1.5px` default, `2px` for emphasis |
| Size scale | `12px`, `14px`, `16px`, `20px`, `24px` |
| Color | Inherit from parent (`currentColor`) — never hardcoded |
| Containers | Square, `rounded-sm` (2px), with tinted bg matching icon accent |

### 9.2 Icon Container Spec

```
Icon Container Anatomy:
┌──────────┐
│          │  Size: 36×36px (default)
│  [Icon]  │  bg:  rgba(accent, 0.08) — 8% opacity tint of the accent
│          │  border: 1px solid rgba(accent, 0.15)
└──────────┘  radius: 0px (zero-radius policy)
              icon: 16px, currentColor = accent color
```

**Accent pairing per context:**
```
Leads / Users    → Blue accent    (#3b82f6) on bg rgba(59,130,246,0.08)
Alerts / Danger  → Red accent     (#fa233b) on bg rgba(250,35,59,0.08)
Growth / Score   → Lime accent    (#a6ff00) on bg rgba(166,255,0,0.08)
Contact / Comms  → Teal accent    (#14b8a6) on bg rgba(20,184,166,0.08)
Priority / Warn  → Amber accent   (#eab308) on bg rgba(234,179,8,0.08)
```

---

## 10. 📊 Data Visualization Standards

### 10.1 Chart Theming

All chart components (Recharts) must use:

```javascript
// Standard WAV chart style config
const chartConfig = {
  // Axis
  axisStroke: "#525866",     // --secondary
  axisFontSize: 10,
  axisTickLine: false,
  axisLine: false,

  // Grid
  gridStroke: "#2a2e3b",     // --border
  gridOpacity: 0.5,

  // Tooltip
  tooltipBg: "#1c202b",       // --card
  tooltipBorder: "#2a2e3b",   // --border
  tooltipRadius: "0px",       // zero-radius
  tooltipTextColor: "#f0f2f7",
  tooltipFontSize: "11px",
  tooltipFontWeight: "bold",

  // Legend
  legendFontSize: "10px",
  legendFontWeight: "bold",
  legendColor: "#525866",
};
```

### 10.2 Chart Type Selection Guide

| Data Type | Recommended Chart | Avoid |
|:---|:---|:---|
| Distribution / Breakdown | Horizontal `BarChart` | 3D pie, donut with labels cluttered |
| Parts of whole (≤5 items) | `PieChart` with inner radius (donut) | Exploded pie slices |
| Time series / Trend | `LineChart` with area fill | Bar chart for time series |
| Comparison (categories) | Vertical `BarChart` | Radar/spider charts |
| Single KPI | Sparkline SVG + stat number | Full chart for single value |

### 10.3 Sparkline Spec

```
Sparklines are 30px tall, full-width SVG mini-charts on KPI cards.
- Stroke: 2.5px, accent color, rounded linecap
- Fill: Linear gradient from accent @ 18% → accent @ 0% (bottom)
- viewBox: "0 0 100 30"
- preserveAspectRatio: "none"
- No axes, no labels, no grid
```

---

## 11. 📝 Copywriting Standards

### 11.1 Voice & Tone

WAV speaks to **operators**, not end-users. The voice is:

| Attribute | WAV Voice | Not WAV |
|:---|:---|:---|
| **Direct** | "Delete this lead" | "Are you sure you want to remove this record?" |
| **Specific** | "12 leads need outreach" | "Some leads are pending" |
| **Action-first** | "Export CSV", "Add to Campaign" | "Click here to export", "You can add to campaign" |
| **No filler** | "No leads yet. Import a CSV to start." | "It looks like there aren't any leads here yet!" |

### 11.2 Label Patterns

```
Page Titles:       Sentence case, max 3 words
Section Eyebrows:  UPPER CASE, abbreviated (e.g., "QUICK ACCESS")
Button Labels:     Verb + Noun (e.g., "Add Lead", "Export CSV", "Send Outreach")
Empty States:      What's missing + How to fix (e.g., "No campaigns. Create one to begin.")
Error Messages:    What failed + Next action (e.g., "Import failed. Check CSV format and retry.")
Tooltips:          Plain noun/verb, no period
Timestamps:        Relative first (e.g., "2 hours ago"), absolute on hover
```

---

## 12. ♿ Accessibility Standards

### 12.1 Contrast Requirements

| Pairing | Ratio | Standard |
|:---|:---|:---|
| `#f0f2f7` on `#181b25` | 14.5:1 | ✅ AAA |
| `#a6ff00` (Neon Lime) on `#181b25` | 11.8:1 | ✅ AAA |
| `#000000` on `#a6ff00` | 18.4:1 | ✅ AAA |
| `#525866` on `#181b25` | 3.2:1 | ⚠️ AA Large only |
| `#8a93a8` on `#181b25` | 4.6:1 | ✅ AA |

> [!WARNING]
> `--secondary` (`#525866`) only meets AA for large text (18px+ or 14px bold). **Never use this color for body text or form labels.**

### 12.2 Interactive Element Rules

```
Focus rings:   2px solid #a6ff00, outline-offset: 2px
               (Neon Lime provides instant visual clarity against dark surfaces)
Hit targets:   Minimum 36×36px for all clickable elements
ARIA:          All icon-only buttons MUST have aria-label
Keyboard:      Tab order must follow visual reading order (LTR, top-down)
```

---

## 13. 🌐 Responsive Breakpoints

| Breakpoint | Width | Layout Adaptation |
|:---|:---|:---|
| `sm` | `640px` | Stack KPI cards 2-col, hide secondary chart columns |
| `md` | `768px` | 2-col KPI grid, full chart visibility |
| `lg` | `1024px` | Full 4-col KPI grid, side-by-side charts |
| `xl` | `1280px` | Sidebar expanded by default |
| `2xl` | `1536px` | Max content width capped at `1440px` |

> [!NOTE]
> The sidebar collapses to icon-only (56px) below `lg` breakpoint. Below `sm`, the sidebar is hidden behind a hamburger menu drawer.

---

## 14. 🔧 CSS Custom Property Reference

```css
/* ──────────────────────────────────────────
   WAV Design Token Sheet — Full Reference
   Apply to :root in global.css
────────────────────────────────────────── */
:root {
  /* Brand Signature Accent */
  --accent-brand:       #a6ff00;
  --ring:               #a6ff00;
  --destructive:        #fb3748;

  /* Default Product Mappings (WAV Kirana ERP) */
  --primary:            #f97316;
  --primary-hover:      #ea580c;
  --primary-foreground: #ffffff;
  --accent:             #f97316;

  /* Surfaces */
  --background:         #181b25;
  --sidebar:            #151720;
  --card:               #1c202b;
  --popover:            #1c202b;

  /* Borders */
  --border:             #2a2e3b;
  --input:              #2a2e3b;

  /* Foregrounds */
  --foreground:         #f0f2f7;
  --card-foreground:    #e8eaf2;
  --muted-foreground:   #8a93a8;
  --secondary:          #525866;

  /* Status */
  --success:            #35c500;
  --warning:            #ffd000;
  --info:               #3b82f6;

  /* Structure */
  --radius:             0rem;
  --sidebar-width:      240px;
  --sidebar-collapsed:  56px;
}

/* Product Theme Overrides */
.theme-crm {
  --primary:            #ffd000;
  --primary-hover:      #d9b000;
  --primary-foreground: #000000;
}

.theme-school {
  --primary:            #3b82f6;
  --primary-hover:      #2563eb;
  --primary-foreground: #ffffff;
}

.theme-kirana {
  --primary:            #f97316;
  --primary-hover:      #ea580c;
  --primary-foreground: #ffffff;
}
```

---

## 15. ✅ Design Review Checklist

Before submitting any WAV UI for review, verify:

- [ ] **Colors**: Only tokens from this guide are used (no raw hex outside the palette)
- [ ] **Radius**: All structural elements use `border-radius: 0` (zero-radius policy)
- [ ] **Primary usage**: Neon Lime (`#a6ff00`) is ONLY on primary CTAs and active states
- [ ] **Contrast**: All foreground text meets minimum AA (4.5:1), body text meets AAA
- [ ] **Typography**: Inter Variable used, eyebrow labels are uppercase + 10px + 700 weight
- [ ] **Focus**: All interactive elements have visible focus rings (Neon Lime outline)
- [ ] **Motion**: All animations < 300ms, use `transform`/`opacity` only, respect `prefers-reduced-motion`
- [ ] **Responsive**: Tested at `sm`, `md`, `lg`, `xl` breakpoints
- [ ] **Empty states**: All empty states include a "what's missing" label AND an action
- [ ] **Error states**: All errors name what failed and provide a next step

---

*WAV Brand Designer v1.0 — WavDigital Solutions*  
*Last updated: June 2026*
