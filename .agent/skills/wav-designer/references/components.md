# WAV Component Anatomy — Full Reference

## 1. Button System

### Anatomy Diagram
```
PRIMARY BUTTON:
┌──────────────────────────────────┐
│  [ Icon? ]   Label Text          │
└──────────────────────────────────┘
bg: #a6ff00  |  text: #000000
hover: #8fd900 (150ms ease)
active: scale(0.98) (100ms)
focus: outline 2px solid #a6ff00, offset 2px
radius: 0px  |  padding: 8px 16px
font: 12px / weight 600 / tracking 0

SECONDARY:  bg: transparent | border: 1px solid #2a2e3b | text: #f0f2f7
GHOST:      bg: transparent | border: none | text: #8a93a8 | hover: text-foreground
DANGER:     bg: #fb3748 | text: #ffffff | hover: bg-[#e02035]
```

### CSS Implementation
```css
/* Primary */
.btn-wav-primary {
  background-color: #a6ff00;
  color: #000000;
  border: none;
  border-radius: 0;
  padding: 8px 16px;
  font-size: 0.75rem;     /* 12px */
  font-weight: 600;
  letter-spacing: 0;
  cursor: pointer;
  transition: background-color 150ms ease, transform 100ms ease;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.btn-wav-primary:hover        { background-color: #8fd900; }
.btn-wav-primary:active       { transform: scale(0.98); }
.btn-wav-primary:focus-visible {
  outline: 2px solid #a6ff00;
  outline-offset: 2px;
}
/* Ensure children on lime surface stay black */
.btn-wav-primary * { color: #000000 !important; }

/* Secondary */
.btn-wav-secondary {
  background: transparent;
  border: 1px solid #2a2e3b;
  color: #f0f2f7;
  border-radius: 0;
  padding: 8px 16px;
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 150ms ease, background-color 150ms ease;
}
.btn-wav-secondary:hover { border-color: #525866; background-color: rgba(255,255,255,0.04); }

/* Danger */
.btn-wav-danger {
  background-color: #fb3748;
  color: #ffffff;
  border: none;
  border-radius: 0;
  padding: 8px 16px;
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 150ms ease;
}
.btn-wav-danger:hover { background-color: #e02035; }
```

---

## 2. Card Component

### Anatomy Diagram
```
┌─────────────────────────────────────────────┐  ← border: 1px solid #2a2e3b
│                                             │    bg: #1c202b
│  CardHeader (p-5)                           │
│  ┌──────┐  EYEBROW LABEL             [ ⋯ ] │
│  │ icon │  Card Title                       │
│  └──────┘                                   │
│  ─────────────────────────────────────────  │  ← border-bottom: 1px solid #2a2e3b
│                                             │
│  CardContent (p-5)                          │
│                                             │
│  Optional: CardFooter (p-5 pt-0)           │
└─────────────────────────────────────────────┘
  border-radius: 0px (zero-radius policy)
  box-shadow: none
```

### Tailwind Classes
```tsx
// Card wrapper
<div className="bg-card border border-border rounded-none shadow-none overflow-hidden">
  // CardHeader
  <div className="p-5 pb-0 border-b border-border flex items-center gap-3">
    // Icon container (36×36)
    <div className="h-9 w-9 rounded-none border border-blue-500/15 bg-blue-500/8
                    flex items-center justify-center text-blue-500 shrink-0">
      <Icon className="h-4 w-4" />
    </div>
    <div>
      <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
        EYEBROW LABEL
      </p>
      <h3 className="text-sm font-bold text-foreground mt-0.5">Card Title</h3>
    </div>
  </div>
  // CardContent
  <div className="p-5">
    {/* content */}
  </div>
</div>
```

### KPI Card Variant
```tsx
// KPI stat card with sparkline
<div className="bg-card border border-border rounded-none overflow-hidden">
  <div className="p-5 space-y-4">
    <div className="flex justify-between items-center">
      <div>
        <p className="text-[10px] font-extrabold text-muted-foreground uppercase tracking-wider">
          METRIC LABEL
        </p>
        <h3 className="text-2xl font-extrabold text-foreground tracking-tight mt-1">
          {value}
        </h3>
      </div>
      // Icon container
      <div className="h-9 w-9 rounded-none border border-blue-500/15 bg-blue-500/8
                      flex items-center justify-center text-blue-500">
        <Icon className="h-4.5 w-4.5" />
      </div>
    </div>
    // Sparkline SVG (see charts.md)
    <div className="border-t border-border/50 pt-2 flex justify-between text-[9px]
                    text-muted-foreground font-bold">
      <span>Footer label</span>
    </div>
  </div>
</div>
```

---

## 3. Badge / Priority Pill System

### CSS Implementation
```css
/* Shared base */
.wav-badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 10px;
  font-size: 9px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  border-radius: 0;    /* zero-radius — no rounded badges */
  line-height: 1.4;
}

/* Priority variants */
.wav-badge-high    { background: #2d0a0e; color: #fa233b; border: 1px solid #4a1020; }
.wav-badge-medium  { background: #2a1f00; color: #ffd000; border: 1px solid #3d2d00; }
.wav-badge-low     { background: #0a1a3d; color: #3b82f6; border: 1px solid #1a2f5a; }
.wav-badge-success { background: #0a2000; color: #35c500; border: 1px solid #1a3a00; }
.wav-badge-neutral { background: #1c202b; color: #8a93a8; border: 1px solid #2a2e3b; }
```

### Tailwind Shorthand (JSX)
```tsx
const priorityClass = {
  High:   "bg-[#2d0a0e] text-[#fa233b] border border-[#4a1020]",
  Medium: "bg-[#2a1f00] text-[#ffd000] border border-[#3d2d00]",
  Low:    "bg-[#0a1a3d] text-[#3b82f6] border border-[#1a2f5a]",
};
<span className={`inline-block px-2.5 py-0.5 text-[9px] font-extrabold uppercase
                  tracking-wider rounded-none ${priorityClass[priority]}`}>
  {priority}
</span>
```

---

## 4. Navigation Sidebar

### Anatomy Diagram
```
┌──────────────────────────────────┐  bg: #151720
│                                  │
│  WAV: CRM                        │  Logo: "WAV:" in #a6ff00, "CRM" in #f0f2f7
│  WAVDIGITAL SOLUTIONS            │  Subtitle: 9px / uppercase / #525866
│  ────────────────────────────    │
│                                  │
│  ▌ Dashboard        (active)     │  ← bg: rgba(166,255,0,0.08)
│                                  │    text: #a6ff00
│                                  │    border-left: 3px solid #a6ff00
│                                  │
│    Leads Database   (inactive)   │  ← text: #525866
│    Campaigns                     │    border-left: 3px solid transparent
│    Outreach Center               │    hover: text-foreground, bg: rgba(255,255,255,0.04)
│    Analytics                     │
│    Templates                     │
│  ────────────────────────────    │
│    Settings & Senders            │
│                                  │
│  [ Avatar ]  User Name           │  ← Bottom pinned section
│              Role label          │
└──────────────────────────────────┘
```

### CSS Implementation
```css
.sidebar { background-color: #151720; width: 240px; }

.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 16px;
  color: #525866;
  border-left: 3px solid transparent;
  font-size: 0.8125rem;   /* 13px */
  font-weight: 500;
  text-decoration: none;
  transition: color 150ms ease, background-color 150ms ease, border-color 150ms ease;
  cursor: pointer;
}
.nav-item:hover {
  color: #f0f2f7;
  background-color: rgba(255, 255, 255, 0.04);
}
.nav-item-active {
  color: #a6ff00;
  background-color: rgba(166, 255, 0, 0.08);
  border-left-color: #a6ff00;
  padding-left: calc(16px - 3px);   /* compensate for 3px border */
  font-weight: 600;
}
```

---

## 5. Active / Selected Surface Contrast Override (Clerk & Third-party)

When any surface receives `background-color: #a6ff00` (e.g. Clerk selected state, active tab), force all text and icons to black to meet AAA contrast:

```css
/* Active surface with Neon Lime background */
.active-surface,
[data-active="true"],
[aria-selected="true"] {
  background-color: #a6ff00 !important;
  color: #000000 !important;
}

/* All children of an active Lime surface must be black */
.active-surface *,
[data-active="true"] *,
[aria-selected="true"] * {
  color: #000000 !important;
  fill: #000000 !important;
  stroke: #000000 !important;
  background-color: transparent !important;  /* prevent dark box artifacts */
}
```

---

## 6. Empty State Pattern

```tsx
<div className="border border-dashed border-border rounded-none p-8 md:p-12
                flex flex-col items-center justify-center gap-3 text-center">
  <Icon className="h-8 w-8 text-muted-foreground/40" />
  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
    No [items] yet
  </p>
  <p className="text-xs text-muted-foreground/70">
    [What's missing + how to fix it — specific and actionable]
  </p>
  <button className="btn-wav-secondary mt-2">Create [Item]</button>
</div>
```

---

## 7. Table Component

```tsx
<table className="w-full text-left text-xs border-collapse">
  <thead>
    <tr className="border-b border-border bg-card/70 text-muted-foreground
                   font-extrabold text-[10px] tracking-wider uppercase select-none">
      <th className="py-3.5 px-5">Column</th>
    </tr>
  </thead>
  <tbody className="divide-y divide-border/60 text-foreground font-medium">
    <tr className="hover:bg-white/[0.02] transition-colors">
      <td className="py-3.5 px-5">Cell</td>
    </tr>
  </tbody>
</table>
```

---

## 8. Loading States

### Spinner (WAV dark theme)
```css
.wav-spinner {
  width: 32px; height: 32px;
  border: 3px solid rgba(166, 255, 0, 0.15);
  border-top-color: #a6ff00;
  border-radius: 50%;
  animation: wav-spin 700ms linear infinite;
}
@keyframes wav-spin { to { transform: rotate(360deg); } }
```

### Skeleton shimmer
```css
.wav-skeleton {
  background: linear-gradient(90deg, #1c202b 25%, #22263a 50%, #1c202b 75%);
  background-size: 200% 100%;
  animation: wav-shimmer 1.5s infinite;
  border-radius: 0;
}
@keyframes wav-shimmer {
  from { background-position: 200% 0; }
  to   { background-position: -200% 0; }
}
```
