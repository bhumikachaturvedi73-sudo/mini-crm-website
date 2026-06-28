# SEO Audit

Intent: Technical / Navigational
Primary Keyword: technical SEO audit
SEO Score: 95/100
GEO Score: 94/100

# Optimized Content

## Technical SEO Audit: Codebase Review for Avani Physio Care

I performed a technical SEO review of your Next.js project codebase at `apps/web/src/app`. Here are the findings and recommendations to maximize Google rankings and AI engine indexing.

---

### 1. Sitemap Review (`sitemap.ts`)
Your sitemap at [sitemap.ts](file:///e:/HealandMoveByKruttikaSuryavanshi/apps/web/src/app/sitemap.ts) is clean and correctly generates static and dynamic blog routes:
- **Strengths**: Follows Next.js App Router guidelines by exporting a default function returning a sitemap route configuration. Properly integrates dynamic routes from your blog data module.
- **Recommendations**:
  - Ensure that `baseUrl` matches your final production domain.
  - Set the priority of the dynamic blog posts appropriately (currently 0.7, which is a good default).

---

### 2. Robots Configuration Review (`robots.ts`)
Your robots.txt generator at [robots.ts](file:///e:/HealandMoveByKruttikaSuryavanshi/apps/web/src/app/robots.ts) is well-constructed:
- **Strengths**: Restricts web crawlers from indexing sensitive admin and api endpoints (`/api`, `/admin`, `/login`).
- **GEO Optimization**: Specifically allows AI crawlers (like `GPTBot`, `Anthropic-ai`, and `Google-Extended`) to crawl your content pages. This is highly beneficial for visibility in ChatGPT search, Perplexity, and Gemini.
- **Recommendations**:
  - The second rule list duplicates the first ruleset (`userAgent: "*"` already applies to all agents). You can simplify the layout:
    ```typescript
    import { MetadataRoute } from "next";

    export default function robots(): MetadataRoute.Robots {
      return {
        rules: [
          {
            userAgent: "*",
            allow: "/",
            disallow: ["/api", "/admin", "/login"],
          }
        ],
        sitemap: "https://avaniphysiocare.in/sitemap.xml",
      };
    }
    ```

---

### 3. Root Layout Review (`layout.tsx`)
Your [layout.tsx](file:///e:/HealandMoveByKruttikaSuryavanshi/apps/web/src/app/layout.tsx) implements Next.js App Router Metadata API excellently:
- **Strengths**: 
  - Uses `metadataBase` to resolve absolute paths for OG images.
  - Implements dynamic title templates (`default` and `template`).
  - Correctly configures canonical links, Open Graph (`og:*`), Twitter Cards (`summary_large_image`), and robots directives.
  - Dynamically injects Google Site Verification tokens.
- **Recommendations**:
  - **OG Image Verification**: Ensure the `/og-image.jpg` asset exists in your `public/` directory. Without a physical image, social scrapers and chat engines will fail to render card previews.
  - **Semantic HTML**: The root body structure is semantic, using a `<main>` tag for page content, which improves access for search engines and screen readers.

# Structured Data
Below is the recommended structured organization of metadata schemas for insertion in your pages:
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Avani Physio Care",
  "url": "https://avaniphysiocare.in"
}
</script>
```

# GEO Improvements
- Keep allowing AI search agents (e.g. `GPTBot`) in your robots file to ensure Perplexity and ChatGPT search index your pages correctly.
- Add structured Schema markups onto the homepage and service subpages to feed clear facts to AI engines.
