---
slug: browser-extension-site-matching-explained
title: Browser extension site matching explained
summary: How VaultGuard matches active tab domains accurately so autofill surfaces the right credentials.
topicId: browser-extension
badge: BROWSER EXTENSION
category: Browser Extension
readTime: 4 min read
iconKey: iconBrowserFeature
publishedAt: 2026-12-08
featured: false
---

Autofill is only helpful when it suggests the exact login for the site in front of you—and stays quiet everywhere else. Loose substring matching can surface wrong accounts on unrelated subdomains, while overly strict host matching misses sign-in portals hosted on `accounts.` or `auth.` subdomains.

## Registrable domain matching

VaultGuard uses `tldts` and dedicated site-identity helpers (`siteIdentity.js`) to parse the active tab URL into its registrable domain and subdomain components:

- **Exact host matches** rank first when multiple credentials exist for the same company.
- **Shared registrable domains** (such as `app.example.com` and `login.example.com`) stay grouped cleanly when appropriate.
- **Unrelated origins** are excluded so credentials never leak across lookalike domains.

## Permission boundaries in MV3

The Chrome and Firefox MV3 extension requests site access explicitly where needed, keeping background service workers isolated from page scripts and only injecting autofill flows when you interact with a login form.
