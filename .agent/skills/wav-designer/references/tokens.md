# WAV Design Tokens — Full Reference

## CSS Custom Property Sheet (`:root`)

```css
/* ══════════════════════════════════════════════
   WAV Design Token Sheet — Full Reference
   Paste into global.css or tailwind.config.js
══════════════════════════════════════════════ */
:root {
  /* ── Brand Accents ── */
  --primary:            #a6ff00;   /* Neon Lime */
  --primary-hover:      #8fd900;   /* Lime Hover */
  --primary-foreground: #000000;   /* Text on Lime (AAA 18.4:1) */
  --accent:             #fa233b;   /* Apple Red */
  --destructive:        #fb3748;   /* Destructive Red */
  --ring:               #a6ff00;   /* Focus ring */

  /* ── Surfaces ── */
  --background:         #181b25;   /* Gunmetal Gray — page body */
  --sidebar:            #151720;   /* Midnight Black — sidebar/drawers */
  --card:               #1c202b;   /* Slate Card — cards/popovers/dialogs */
  --popover:            #1c202b;

  /* ── Borders ── */
  --border:             #2a2e3b;   /* Dark Border */
  --input:              #2a2e3b;   /* Input outlines */

  /* ── Foregrounds ── */
  --foreground:         #f0f2f7;   /* Primary text — 14.5:1 vs background (AAA) */
  --card-foreground:    #e8eaf2;   /* Card text — 13.1:1 (AAA) */
  --muted-foreground:   #8a93a8;   /* Labels/subtitles — 4.6:1 (AA) */
  --secondary:          #525866;   /* ⚠ 3.2:1 — large text only, never body/labels */

  /* ── Status ── */
  --success:            #35c500;
  --warning:            #ffd000;
  --info:               #3b82f6;

  /* ── Structure ── */
  --radius:             0rem;      /* Zero-radius policy */
  --sidebar-width:      240px;
  --sidebar-collapsed:  56px;
}
```

---

## Surface Layer Stack

```
z-layer (top → bottom):

┌────────────────────────────────────────────────┐
│  SIDEBAR / DRAWER     #151720  Midnight Black   │  z: Nav rail
├────────────────────────────────────────────────┤
│  PAGE BACKGROUND      #181b25  Gunmetal Gray    │  z: Base canvas
├────────────────────────────────────────────────┤
│  CARD / POPOVER       #1c202b  Slate Card       │  z: +1 elevated
├────────────────────────────────────────────────┤
│  BORDER / INPUT       #2a2e3b  Dark Border      │  z: Edge/outline
└────────────────────────────────────────────────┘
```

Never invert this stack. Cards must always be lighter than the page background, never darker.

---

## Brand Accent Tokens (with HSL)

| Token | Name | Hex | HSL | Min Contrast on `#181b25` |
|:---|:---|:---|:---|:---|
| `--primary` | Neon Lime | `#a6ff00` | `hsl(79 100% 50%)` | 11.8:1 ✅ AAA |
| `--primary-hover` | Lime Hover | `#8fd900` | `hsl(79 100% 43%)` | 9.7:1 ✅ AAA |
| `--primary-foreground` | Lime Text | `#000000` | — | 18.4:1 on `#a6ff00` ✅ AAA |
| `--accent` | Apple Red | `#fa233b` | `hsl(351 95% 56%)` | 4.8:1 ✅ AA |
| `--destructive` | Destructive Red | `#fb3748` | `hsl(350 96% 58%)` | 4.9:1 ✅ AA |

---

## Status & Signal Palette

```
● #35c500  SUCCESS    — Active connections, confirmed sends, healthy states
● #ffd000  WARNING    — Pending outreach, partial data, needs attention
● #3b82f6  INFO       — System messages, help tooltips, informational badges
● #fa233b  ALERT      — Failed imports, blocked campaigns, overdue follow-ups
```

---

## Data Visualization Color Sequence

For multi-series charts. Never place two adjacent colors from the same hue family.

```
Series 1: #003BDE  Deep Blue       — primary data series
Series 2: #E07A5F  Warm Terracotta — secondary series
Series 3: #94C21F  Lime Green      — tertiary / positive
Series 4: #46A977  Emerald         — quaternary / stable
Series 5: #eab308  Golden Yellow   — warning / pending series
Series 6: #06b6d4  Cyan            — informational series
Series 7: #14b8a6  Teal            — additional series
Series 8: #64748b  Slate           — neutral / inactive
```

---

## Contrast Compliance Table

| Pairing | Ratio | WCAG Level |
|:---|:---|:---|
| `#f0f2f7` on `#181b25` | 14.5:1 | ✅ AAA |
| `#a6ff00` on `#181b25` | 11.8:1 | ✅ AAA |
| `#000000` on `#a6ff00` | 18.4:1 | ✅ AAA |
| `#8a93a8` on `#181b25` | 4.6:1 | ✅ AA |
| `#525866` on `#181b25` | 3.2:1 | ⚠️ AA Large only |
| `#35c500` on `#181b25` | 6.8:1 | ✅ AA |
| `#ffd000` on `#181b25` | 10.2:1 | ✅ AAA |

> **Warning**: `--secondary` (`#525866`) must never be used for body text, form labels, or any text under 18px. It only passes AA for large text (18px+ or 14px bold+).

---

## Icon Accent-Color Pairing

Match icon container tint color to the semantic context:

```
Leads / Users    → Blue  #3b82f6   bg: rgba(59,130,246,0.08)   border: rgba(59,130,246,0.15)
Alerts / Danger  → Red   #fa233b   bg: rgba(250,35,59,0.08)    border: rgba(250,35,59,0.15)
Growth / Score   → Lime  #a6ff00   bg: rgba(166,255,0,0.08)    border: rgba(166,255,0,0.15)
Contact / Comms  → Teal  #14b8a6   bg: rgba(20,184,166,0.08)   border: rgba(20,184,166,0.15)
Priority / Warn  → Amber #eab308   bg: rgba(234,179,8,0.08)    border: rgba(234,179,8,0.15)
```
