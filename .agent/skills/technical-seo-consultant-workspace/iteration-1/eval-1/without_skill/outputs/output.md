# About Page Review

Here is my review of `apps/web/src/app/about/page.tsx`:

1. **Title and Meta**: Next.js uses the metadata API. Since this is a client component, you can't export metadata from here. You should make sure `about/layout.tsx` exports it, which it does.
2. **Headings**: The H1 is "Dedication to Healing, Committed to You." You could add Dr. Kruttika's name to it.
3. **Accessibility**: Make sure icons have aria-hidden.
4. **GSAP**: The GSAP animations look fine and do not impact SEO directly.
