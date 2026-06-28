# Next.js About Page SEO & Code Review

## 1. Technical SEO Findings & Recommendations

### Next.js Metadata API
- **Current State**: The `about/page.tsx` file is a `"use client"` component. Next.js App Router does not allow exporting static metadata directly from client components.
- **Recommendation**: Ensure that the metadata is defined and exported from a parent server component layout (`about/layout.tsx`). The existing `about/layout.tsx` is already implementing this correctly:
  ```typescript
  import type { Metadata } from "next";
  export const metadata: Metadata = {
    title: "About Dr. Kruttika Suryavanshi | Avani Physio Care",
    description: "Learn about Dr. Kruttika Suryavanshi, a dedicated physiotherapist serving Thane and Mumbai...",
    // ...
  };
  ```

### Heading Hierarchy (H1 Optimization)
- **Current State**: The `<h1>` tag in `about/page.tsx` is:
  ```jsx
  <h1 className="headline-large text-foreground text-2xl md:text-3xl lg:text-[2.6rem] leading-tight">
    <span className="hero-word inline-block">Dedication</span> <span className="hero-word inline-block">to</span>
    <br />
    <span className="hero-word inline-block italic-accent text-accent">Healing</span>,
    <span className="hero-word inline-block"> Committed</span> <span className="hero-word inline-block">to</span> <span className="hero-word inline-block italic-accent text-accent">You.</span>
  </h1>
  ```
- **Optimization**: This heading is visually editorial but misses targeting the main entity search terms for Dr. Kruttika. We recommend changing it to include the target brand/practitioner name and category:
  ```jsx
  <h1 className="headline-large text-foreground text-2xl md:text-3xl lg:text-[2.6rem] leading-tight">
    Dr. Kruttika Suryavanshi: <span className="italic-accent text-accent">Dedication to Healing</span>, Committed to You.
  </h1>
  ```

### Accessibility (a11y) & Semantic Markup
- **Icons**: Icons like `<Heart>`, `<Award>`, and `<BookOpen>` are decorative. They should have `aria-hidden="true"` so screen readers bypass them.
- **Image alt text**: The main avatar image has `alt="Dr. Kruttika Suryavanshi - Physiotherapist"`. This is excellent and entity-rich.
- **Landmarks**: Wrap main layout sections with `<main>` instead of a generic `<div>` to improve accessibility tree hierarchy.

---

## 2. Optimized Code Changes (Difs & Snippets)

### H1 Tag Correction:
```diff
-              <h1 className="headline-large text-foreground text-2xl md:text-3xl lg:text-[2.6rem] leading-tight">
-                <span className="hero-word inline-block">Dedication</span>{" "}
-                <span className="hero-word inline-block">to</span>
-                <br />
-                <span className="hero-word inline-block italic-accent text-accent">
-                  Healing
-                </span>,
-                <span className="hero-word inline-block"> Committed</span>{" "}
-                <span className="hero-word inline-block">to</span>{" "}
-                <span className="hero-word inline-block italic-accent text-accent">
-                  You.
-                </span>
-              </h1>
+              <h1 className="headline-large text-foreground text-2xl md:text-3xl lg:text-[2.6rem] leading-tight">
+                Dr. Kruttika Suryavanshi:{" "}
+                <span className="hero-word inline-block italic-accent text-accent">
+                  Dedication to Healing
+                </span>,{" "}
+                <span className="hero-word inline-block">Committed to You.</span>
+              </h1>
```

### Accessibility Icon Fixes:
```diff
               <span className="hero-label inline-flex items-center gap-2 px-4 py-1 rounded-full bg-accent/20 text-foreground text-xs font-medium">
-                <Heart className="h-3.5 w-3.5 text-primary" />
+                <Heart className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                 About Dr. Kruttika
               </span>
```

---

## 3. Open Graph and Twitter Cards Verification
Verify that `apps/web/src/app/layout.tsx` (the root layout) defines fallback Open Graph images and metadata configurations so they inherit properly onto the about page:
```typescript
openGraph: {
  title: "About Dr. Kruttika Suryavanshi | Avani Physio Care",
  description: "Learn about Dr. Kruttika Suryavanshi, a dedicated physiotherapist...",
  images: [{ url: "https://avaniphysiocare.in/dr-kruttika.jpg" }],
}
```
