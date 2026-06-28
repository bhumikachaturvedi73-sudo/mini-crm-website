# Technical SEO Review

Here is my review of the sitemap, robots, and layout:

1. **Sitemap**: The sitemap.ts file exports static and dynamic routes. It looks correct and will generate a valid sitemap at `/sitemap.xml`.
2. **Robots**: The robots.ts file allows all agents except for `/api`, `/admin`, and `/login`. It also has rules for GPTBot, CCBot, etc., which are allowed.
3. **Layout**: The layout.tsx contains standard Next.js metadata, including Open Graph tags and canonical URLs. It looks good and should index correctly.
