---
slug: releasing-static-journal-and-faster-public-pages
title: Releasing the static journal and faster public pages
summary: Behind the scenes of VaultGuard's pre-rendered marketing site, dynamic categories, and Markdown pipeline.
topicId: engineering-notes
badge: ENGINEERING NOTES
category: Engineering Notes
readTime: 4 min read
iconKey: iconRefreshCover
publishedAt: 2026-12-14
featured: false
---

Public documentation and security guides should load instantaneously, work cleanly for search engines, and stay completely decoupled from the authenticated vault workspace.

## Pre-rendered HTML with React hydration

During `npm run build:web`, VaultGuard builds the client bundle and runs `prerender.js` to output pre-rendered HTML for `/`, `/blog`, and every article route `/blog/<slug>`.

- **Instant first paint:** Visitors receive full semantic HTML immediately without waiting for JavaScript to fetch article lists.
- **Dynamic category discovery:** Categories in the journal filter bar are extracted directly from each Markdown file's frontmatter at build time via `gray-matter`.
- **Rich Markdown rendering:** Articles render through `react-markdown`, `remark-gfm`, `rehype-slug`, and `rehype-highlight` for tables, checklists, images, and deep-linked headings.

Separating public static pages from `/dashboard` keeps both experiences fast, focused, and easy to maintain.
