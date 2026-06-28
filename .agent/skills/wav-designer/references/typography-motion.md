# WAV Typography & Motion — Full Reference

## Typography System

### Type Stack
```
Display / Logo:  "Inter Variable"  900 (Black)
Headlines:       "Inter Variable"  800 (ExtraBold)
Subheaders:      "Inter Variable"  700 (Bold), UPPERCASE, tracking-widest
Body / UI:       "Inter Variable"  500 (Medium) / 400 (Normal)
Data / Mono:     "JetBrains Mono"  500 (Medium), font-variant-numeric: tabular-nums
Caption / Label: "Inter Variable"  700 (Bold), 10px, --muted-foreground
```

Import (in `layout.tsx` or `global.css`):
```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500&display=swap');

body {
  font-family: "Inter Variable", "Inter", sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
```

---

### Type Scale Reference

| Role | Size | Weight | Case | Tracking | Line Height | Context |
|:---|:---|:---|:---|:---|:---|:---|
| **Display** | 40px / 2.5rem | 900 | UPPER | -0.04em | 1.0 | Hero lockup, splash screens |
| **H1 — Page Title** | 28px / 1.75rem | 800 | Sentence | -0.03em | 1.15 | Page-level title |
| **H2 — Section** | 20px / 1.25rem | 800 | Sentence | -0.025em | 1.2 | Section or panel header |
| **H3 — Card** | 16px / 1rem | 700 | Sentence | -0.01em | 1.3 | Card, drawer, modal header |
| **Eyebrow Label** | 10px / 0.625rem | 700 | UPPERCASE | +0.12em | — | Section labels, category tags |
| **Body** | 14px / 0.875rem | 500 | Sentence | 0 | 1.6 | Paragraphs, descriptions |
| **UI / Button** | 12px / 0.75rem | 600 | Sentence | 0 | — | Buttons, form labels, tabs |
| **Caption** | 10px / 0.625rem | 700 | Mixed | +0.06em | — | Timestamps, meta info |
| **KPI Stat** | 24px / 1.5rem | 800 | — | -0.03em | — | Dashboard numbers |
| **Micro Label** | 9px / 0.5625rem | 700 | UPPER | +0.08em | — | Chart axes, badge text |
| **Mono Data** | 13px / 0.8125rem | 500 | — | 0 | 1.5 | Code, IDs, technical values |

---

### Tailwind Typography Classes by Role

```tsx
// Display — hero/logo
<h1 className="text-[40px] font-black tracking-[-0.04em] leading-none uppercase">

// Page title
<h1 className="text-[28px] font-extrabold tracking-tight leading-snug">

// Section title
<h2 className="text-xl font-extrabold tracking-tight">

// Card header
<h3 className="text-base font-bold tracking-[-0.01em]">

// Eyebrow label (most common pattern in WAV)
<p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">

// Body
<p className="text-sm font-medium leading-relaxed text-foreground">

// UI / Button label
<span className="text-xs font-semibold">

// KPI stat
<h3 className="text-2xl font-extrabold tracking-tight tabular-nums">

// Micro / chart label
<span className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
```

---

### Critical Typography Rules

1. **Eyebrow labels always**: `text-[10px] font-bold uppercase tracking-widest text-muted-foreground`  
   Never use normal case, never use `--foreground` color, never use ≥11px.

2. **KPI numbers**: always `tabular-nums` (`font-variant-numeric: tabular-nums`) so columns don't shift as data updates.

3. **`--secondary` (#525866) is NOT a body text color.** Only use on decorative secondary text ≥18px, or ≥14px bold. For labels, use `--muted-foreground` (#8a93a8) instead.

4. **Product name format**: `WAV:` in `color: #a6ff00`, rest in `color: #f0f2f7`, both Inter Black 900.

---

## Motion System

### Timing Scale

| Name | Duration | Easing | Apply To |
|:---|:---|:---|:---|
| **Micro** | 100ms | `ease` | Button press (`scale(0.98)`), icon nudge |
| **Fast** | 150ms | `ease` | Color transitions (hover bg, text, border) |
| **Standard** | 200ms | `ease-in-out` | Sidebar item state, card outline |
| **Expand** | 250ms | `cubic-bezier(0.4,0,0.2,1)` | Dropdown open, tooltip appear, accordion |
| **Page** | 300ms | `ease-in-out` | Route fade, panel slide-in, modal open |

**Hard limit**: No transition exceeds 300ms in the WAV UI.

---

### Composited Properties Only

Only animate GPU-composited properties. Animating layout properties causes reflow jank:

```
✅ ALLOWED:   transform, opacity, filter, backdrop-filter
❌ FORBIDDEN: width, height, top, left, right, bottom, margin, padding, border-width
```

---

### Standard Interactive Transition Mixin

```css
/* Apply to any interactive WAV element */
.wav-interactive {
  transition:
    background-color 150ms ease,
    color 150ms ease,
    border-color 150ms ease,
    opacity 150ms ease,
    box-shadow 150ms ease,
    transform 100ms ease;
}
```

Tailwind equivalent:
```tsx
className="transition-[background-color,color,border-color,opacity,transform] duration-150 ease-out"
```

---

### Reduced Motion

Always include this — it's an accessibility requirement:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

### Signature Animations

#### WAV Loading Spinner
```css
.wav-spinner {
  width: 32px;
  height: 32px;
  border: 3px solid rgba(166, 255, 0, 0.15);
  border-top-color: #a6ff00;
  border-radius: 50%;
  animation: wav-spin 700ms linear infinite;
}
@keyframes wav-spin { to { transform: rotate(360deg); } }
```

#### Neon Lime Pulse (live status indicator)
```css
.wav-live-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #a6ff00;
  animation: wav-pulse 2s ease-in-out infinite;
}
@keyframes wav-pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50%       { opacity: 0.4; transform: scale(0.9); }
}
```

#### Skeleton Shimmer
```css
.wav-skeleton {
  background: linear-gradient(
    90deg,
    #1c202b 25%,
    #22263a 50%,
    #1c202b 75%
  );
  background-size: 200% 100%;
  animation: wav-shimmer 1.5s ease-in-out infinite;
  border-radius: 0;   /* zero-radius policy */
}
@keyframes wav-shimmer {
  from { background-position: 200% 0; }
  to   { background-position: -200% 0; }
}
```

#### Page/Panel Fade In
```css
.wav-fade-in {
  animation: wav-fade 300ms ease-in-out forwards;
}
@keyframes wav-fade {
  from { opacity: 0; transform: translateY(4px); }
  to   { opacity: 1; transform: translateY(0); }
}
```

---

## Responsive Breakpoints

| Tailwind | Width | WAV Layout Behavior |
|:---|:---|:---|
| `sm` | 640px | KPI cards → 2-col, secondary chart panels hidden |
| `md` | 768px | KPI cards → 2-col, all charts visible |
| `lg` | 1024px | KPI → 4-col, sidebar expanded (240px), side-by-side charts |
| `xl` | 1280px | Full layout, sidebar permanently expanded |
| `2xl` | 1536px | Content capped at 1440px max-width |

**Sidebar behavior:**
- `≥lg`: 240px expanded sidebar
- `sm–lg`: 56px icon-only collapsed rail
- `<sm`: hidden, accessible via hamburger drawer (full 240px overlay)
