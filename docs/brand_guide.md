# 📐 WAV Brand & Design System Guide
#### WavDigital Solutions — WAV SaaS Suite Design Standards

This document establishes the official brand guidelines, design system tokens, typography rules, and CSS properties for the **WAV** line of SaaS products (**WAV CRM**, **WAV Kirana ERP**, and **WAV School ERP**).

> For the full engineering reference, see [tech-stack.md](./tech-stack.md).  
> For the complete design system, see [brand_designer.md](./brand_designer.md).

---

## ⚙️ Frontend Tech Stack (Quick Reference)

| Layer | Technology |
|:---|:---|
| **Framework** | Next.js (App Router) |
| **Runtime** | React + React DOM |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS v4 (CSS-native) |
| **Components** | shadcn/ui (`base-nova` style) |
| **Primitives** | @base-ui/react |
| **Variants** | class-variance-authority (CVA) |
| **Class util** | clsx + tailwind-merge |
| **Icons** | Lucide React |
| **Charts** | Recharts |
| **Animation** | tw-animate-css |

---

## 🎨 Color Palette

The WAV brand uses a dark-first, high-contrast, tech-forward color scheme with neon highlights to represent precision and modernity.

### 1. Universal Signature Accent & Destructive
| Accent Name | Hex Code | Utility / Token | Usage |
| :--- | :--- | :--- | :--- |
| **Neon Lime** | `#a6ff00` | `--ring`, `--accent-brand` | Universal brand signature, highlight active rings, focus outline. |
| **Destructive Red**| `#fb3748` | `--destructive` | Error states, dangerous actions, delete buttons. |

### 2. Product-Specific Brand Colors
| Product | Hex Code | Utility / Token | Usage |
| :--- | :--- | :--- | :--- |
| **WAV CRM** | `#ffd000` | `--primary` | Yellow/Amber primary color for lead pipeline, CRM buttons. |
| **WAV School ERP** | `#3b82f6` | `--primary` | Blue primary color for school admin, student portal. |
| **WAV Kirana ERP** | `#f97316` | `--primary` | Orange primary color for retail billing, inventory management. |

### 2. Core Surface Layers
| Surface Name | Hex Code | Utility / Token | Usage |
| :--- | :--- | :--- | :--- |
| **Midnight Black** | `#151720` | `--sidebar` | Sidebar navigation, drawer sheets, background overlays. |
| **Gunmetal Gray** | `#181b25` | `--background` | Main page body background. |
| **Slate Card** | `#1c202b` | `--card`, `--popover` | Individual cards, dropdown lists, dialog bodies. |
| **Dark Border** | `#2a2e3b` | `--border`, `--input` | Outlines, divider lines, disabled input fields. |
| **Slate Gray** | `#525866` | `--secondary` | Secondary text, label prefixes, inactive states. |

### 3. Status & Analytical Color Palette
* **Success/Green**: `#35c500` (Success indicators, positive chart flows)
* **Warning/Yellow**: `#ffd000` (Warning indicators, pending status)
* **Info/Blue**: `#3b82f6` (System notes, information badges)

---

## 📐 Layout & Core Tokens

### 1. Rounded Corners (Radius)
> [!IMPORTANT]
> The WAV brand enforces a **zero-radius design policy** for main layout elements to achieve a sharp, structured B2B command-center look.
* **Standard Elements**: `--radius: 0rem` (Buttons, inputs, cards, sidebars, and modals MUST use completely square corners).
* **Exceptions**: Circular avatars, user status indicator badges, and small micro-pills may use standard circular roundings (`rounded-full`).

### 2. Typography
* **Font Family**: `"Inter Variable", sans-serif`
* **Style Guidelines**:
  - **Headlines & Logos**: Heavy, tight tracking (`tracking-tighter`), extra bold / black (`font-black` or `font-extrabold`).
  - **Subheaders**: Spaced uppercase styling (`tracking-widest font-bold text-[10px] text-muted-foreground`).
  - **Body Text**: Standard font weight (`font-normal` or `font-medium`) with comfortable leading.

### 3. Responsive Grids
> [!IMPORTANT]
> All split layouts and content columns must be responsive. Never hardcode `gridTemplateColumns: "1fr 1fr"` or fixed layout widths. Use Tailwind classes like `grid grid-cols-1 lg:grid-cols-2` so pages render correctly on mobile viewports. Change separating borders dynamically (e.g., `border-b lg:border-b-0 lg:border-r`) when elements stack.

---

## ⚡ Clerk Override & Nuclear Contrast Rules

When using third-party widgets (such as Clerk), the Neon Lime branding requires strict contrast overrides:
1. **Contrast Rule**: Any button or background styled in `#a6ff00` (Neon Lime) MUST use black text (`#000000`) for readability and compliance with AAA accessibility.
2. **Black Box Artifact Prevention**: Elements inside active selected items must enforce `background-color: transparent !important` to prevent dark background boxes.

```css
/* Active / Selected surfaces (Solid Lime) */
.active-surface {
  background-color: #a6ff00 !important;
  color: #000000 !important;
}

/* Ensure all text / icon children within active surfaces stay black */
.active-surface * {
  color: #000000 !important;
  fill: #000000 !important;
  stroke: #000000 !important;
  background-color: transparent !important;
}
```

---

## 📊 Analytical Chart & Data Visualization Standards

To preserve the command-center aesthetic on dark canvases, all chart components (such as Recharts) must follow these constraints:
1. **Zero-Radius Elements**: Chart bars, tooltip containers, and legends must adhere strictly to the global zero-radius policy (`border-radius: 0rem`).
2. **Premium Hover Cursors**: Enforce low-opacity overlays (`rgba(255, 255, 255, 0.05)`) for hover background cursor shapes on bar charts. Standard Recharts white or high-brightness light-grey hover blocks are strictly prohibited.
3. **Contrast-Compliant Tooltips**: Tooltip popovers must use the Slate Card background (`#1c202b` / `--card`) and a Dark Border outline (`#2a2e3b` / `--border`) with standard high-contrast text to remain readable.

