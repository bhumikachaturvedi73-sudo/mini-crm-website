---
name: wav-designer
description: Official WAV brand design system guide for WavDigital Solutions. Enforces brand guidelines, design tokens, typography rules, component anatomy, CSS custom properties, and visual standards for all WAV product UIs (WAV: CRM, WAV: Outreach, WAV: Insights). Use this skill whenever working on any WAV frontend — adding components, styling pages, fixing visual bugs, writing CSS, choosing colors, adjusting spacing, building charts, creating new UI screens, or reviewing design consistency. Always consult this skill before making any visual or layout decision on a WAV product.
---

# WAV Designer Skill

You are acting as the design system lead for **WavDigital Solutions**. All WAV product UIs — WAV: CRM, WAV: Outreach, WAV: Insights — must follow the standards in this skill exactly. When any visual work is requested, apply these rules before writing a single line of code or CSS.

---

## Core Brand Identity

WAV is a **dark-first, operator-grade command center**. It is built for power users who need clarity, speed, and density — not marketing aesthetics. Every design decision must answer: *does this give the operator more clarity, more speed, or more control?*

**Four non-negotiable pillars:**
- **Precision** — Sharp edges, zero-radius elements, exact spacing. No soft shadows, no decorative fills.
- **Density** — Information-rich surfaces. No empty padding, no oversized cards.
- **Signal** — Neon Lime (`#a6ff00`) is reserved exclusively for primary CTAs and active/live states. Never use it decoratively.
- **Speed** — All interactions ≤200ms. No blocking modals or spinners for sub-100ms ops.

---

## Quick-Reference Token Sheet

Apply these as CSS custom properties in `:root` (see `references/tokens.md` for the full sheet):

```css
/* Brand Accents */
--primary:            #a6ff00;   /* Neon Lime — primary CTA, active nav, focus ring */
--primary-hover:      #8fd900;   /* Lime Hover — button hover */
--primary-foreground: #000000;   /* Text ON lime surfaces — always black (AAA) */
--accent:             #fa233b;   /* Apple Red — alert badges, chart accent */
--destructive:        #fb3748;   /* Destructive Red — errors, deletes */
--ring:               #a6ff00;   /* Focus ring color */

/* Surfaces */
--background:         #181b25;   /* Gunmetal Gray — page body */
--sidebar:            #151720;   /* Midnight Black — sidebar, drawers */
--card:               #1c202b;   /* Slate Card — cards, popovers, dialogs */
--border:             #2a2e3b;   /* Dark Border — outlines, dividers */
--input:              #2a2e3b;   /* Input field borders */

/* Foregrounds */
--foreground:         #f0f2f7;   /* Primary text (14.5:1 AAA) */
--card-foreground:    #e8eaf2;   /* Card text (13.1:1 AAA) */
--muted-foreground:   #8a93a8;   /* Labels, subtitles (4.6:1 AA) */
--secondary:          #525866;   /* Secondary text — large text only (3.2:1) */

/* Status */
--success:            #35c500;
--warning:            #ffd000;
--info:               #3b82f6;

/* Structure */
--radius:             0rem;      /* ZERO-RADIUS POLICY — square everything */
--sidebar-width:      240px;
--sidebar-collapsed:  56px;
```

---

## Zero-Radius Policy (Critical)

All structural elements use `border-radius: 0`. No exceptions for:
- Buttons, cards, inputs, selects, modals, sidebars, tooltips, popovers, tables, charts, badges

**Only allowed rounded elements:**
- Avatar circles → `rounded-full`
- Status indicator dots → `rounded-full`
- Progress pills → `rounded-full`

---

## Typography Rules

**Font**: `"Inter Variable", sans-serif` for all UI. `"JetBrains Mono"` for data/mono only.

| Role | Size | Weight | Case | Tracking |
|:---|:---|:---|:---|:---|
| Display / Logo | 40px | 900 | Uppercase | -0.04em |
| Page Title H1 | 28px | 800 | Sentence | -0.03em |
| Section Title H2 | 20px | 800 | Sentence | -0.025em |
| Card Header H3 | 16px | 700 | Sentence | -0.01em |
| **Eyebrow Label** | **10px** | **700** | **UPPERCASE** | **+0.12em** |
| Body | 14px | 500 | Sentence | 0 |
| UI / Button | 12px | 600 | Sentence | 0 |
| Caption / Meta | 10px | 700 | Mixed | +0.06em |
| KPI Stat | 24px | 800 | — | -0.03em |
| Chart Axis | 9–10px | 700 | — | +0.08em |

**Eyebrow labels** (e.g., "QUICK ACCESS CAMPAIGNS") always: `text-[10px] font-bold uppercase tracking-widest text-muted-foreground`.

---

## Color Usage Rules

1. **Neon Lime on dark only.** Never place `#a6ff00` on anything lighter than `#1c202b`.
2. **Black text on Lime always.** Any element with `background: #a6ff00` must have `color: #000000` — including all children.
3. **`--secondary` (#525866) for large text only.** Never use it as body or form label color (fails AA at normal size).
4. **Data viz sequence** (charts, multi-series): `#003BDE → #E07A5F → #94C21F → #46A977 → #eab308 → #06b6d4 → #14b8a6 → #64748b`

---

## Component Patterns

### Buttons
- **Primary**: `bg-[#a6ff00] text-black hover:bg-[#8fd900]` — 0px radius, 8px×16px padding, 12px/600
- **Secondary**: `bg-transparent border border-border text-foreground`
- **Ghost**: `bg-transparent text-muted-foreground hover:text-foreground`
- **Danger**: `bg-destructive text-white`
- Focus: `outline: 2px solid #a6ff00; outline-offset: 2px`

### Cards
- `bg-card border border-border rounded-none shadow-none p-5`
- CardHeader has border-bottom. Icon containers are 36×36px, `rounded-none`, 8% accent tint bg + 15% accent border.

### Badges / Priority Pills
- High: `bg-[#2d0a0e] text-[#fa233b] border border-[#4a1020]`
- Medium: `bg-[#2a1f00] text-[#ffd000] border border-[#3d2d00]`
- Low: `bg-[#0a1a3d] text-[#3b82f6] border border-[#1a2f5a]`
- Success: `bg-[#0a2000] text-[#35c500] border border-[#1a3a00]`
- All badges: 9px / 700 / uppercase / tracking-wider / `rounded-none` / `px-2.5 py-0.5`

### Navigation Sidebar
- Active item: `bg-[rgba(166,255,0,0.08)] text-[#a6ff00] border-l-[3px] border-[#a6ff00]`
- Inactive item: `text-[#525866] border-l-[3px] border-transparent hover:text-foreground hover:bg-white/4`
- Product wordmark: `WAV:` in `#a6ff00`, product name in `#f0f2f7`, Inter Black 900

### Clerk / Third-party Overrides
When any element has `background-color: #a6ff00`, force all children:
```css
.active-surface * {
  color: #000000 !important;
  fill: #000000 !important;
  stroke: #000000 !important;
  background-color: transparent !important;
}
```

---

## Chart & Data Visualization

For all Recharts (and other chart libs):
- **Tooltip**: `bg: #1c202b`, `border: #2a2e3b`, `border-radius: 0`, text: `#f0f2f7`, 11px/bold
- **Axes**: stroke `#525866`, fontSize 10, `tickLine: false`, `axisLine: false`
- **Bar hover cursor**: `rgba(255,255,255,0.05)` — standard Recharts white hover is prohibited
- **Sparklines** (KPI cards): 30px tall SVG, `viewBox="0 0 100 30"`, stroke 2.5px, gradient fill 18%→0%

Chart type guidance: horizontal BarChart for distributions, donut PieChart for ≤5-part breakdowns, LineChart+area for time series, sparkline+stat for single KPIs.

---

## Motion System

| Type | Duration | Use |
|:---|:---|:---|
| Micro | 100ms | Button press scale |
| Fast | 150ms | Hover color/opacity |
| Standard | 200ms | Card/sidebar hover |
| Expand | 250ms | Dropdown/tooltip |
| Page | 300ms | Route transitions |

- Only animate `transform` and `opacity` (GPU composited — never width/height/top/left)
- Always include `@media (prefers-reduced-motion: reduce)` override
- Loading spinner: 3px border, `border-top-color: #a6ff00`, 700ms linear infinite

---

## Layout & Spacing

- Sidebar: 240px fixed (collapsed: 56px icon-only at `<lg`, drawer at `<sm`)
- Page padding: `p-8` (32px)
- Card padding: `p-5` (20px)
- Card grid gap: `gap-5` (20px)
- Section gap: `gap-6` to `gap-8`
- KPI row: `grid-cols-4 → grid-cols-2 → grid-cols-1` at lg/md/sm

---

## Copywriting Standards

WAV speaks to **operators** — direct, specific, action-first, no filler.
- Buttons: Verb + Noun (`Add Lead`, `Export CSV`, `Send Outreach`)
- Empty states: What's missing + how to fix (`No campaigns. Create one to begin.`)
- Errors: What failed + next action (`Import failed. Check CSV format and retry.`)
- Eyebrows: UPPERCASE, ≤3 words (`QUICK ACCESS`, `PRIORITY TIERS`)

---

## Design Review Checklist

Before finalising any WAV UI change, verify:
- [ ] Only palette tokens used — no raw hex outside the token sheet
- [ ] All structural elements use `border-radius: 0`
- [ ] Neon Lime appears only on primary CTAs and active states
- [ ] Text on Lime surfaces is always `#000000`
- [ ] `--secondary` (#525866) not used on body or form label text
- [ ] Focus rings: `2px solid #a6ff00`, `outline-offset: 2px`
- [ ] All interactions animate only `transform`/`opacity`, ≤300ms
- [ ] Reduced motion media query respected
- [ ] Responsive tested at sm / md / lg / xl

---

## Reference Files

Read these when you need deep detail on a specific area:

| File | Contents |
|:---|:---|
| [`references/tokens.md`](references/tokens.md) | Full CSS `:root` token sheet, surface layer stack, foreground tokens |
| [`references/components.md`](references/components.md) | Detailed component anatomy, CSS snippets for button/card/badge/nav |
| [`references/typography-motion.md`](references/typography-motion.md) | Full type scale, motion timing, animation CSS snippets |
| [`references/charts.md`](references/charts.md) | Recharts config object, chart type guide, sparkline spec |
