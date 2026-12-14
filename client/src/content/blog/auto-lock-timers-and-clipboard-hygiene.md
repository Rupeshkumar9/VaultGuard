---
slug: auto-lock-timers-and-clipboard-hygiene
title: Auto-lock timers and clipboard hygiene
summary: Reducing local exposure on shared or unattended devices with automatic vault locking and clipboard clearing.
topicId: privacy-controls
badge: PRIVACY & CONTROLS
category: Privacy & Controls
readTime: 3 min read
iconKey: iconShieldLayer
publishedAt: 2026-11-28
featured: false
---

Even strong server encryption cannot help if an unlocked vault is left sitting open on an unattended laptop—or if a copied password lingers in your system clipboard for hours.

## Defense-in-depth on your local device

VaultGuard pairs two practical client controls (`useAutoLock.js` and `useClipboard.js`):

- **Configurable auto-lock timeout:** Automatically locks your web dashboard or browser extension after a period of inactivity, requiring re-authentication or biometric unlock before viewing secrets again.
- **Timed clipboard clearing:** When you copy a password or username manually, VaultGuard tracks the copy and clears it automatically after a short window so another app cannot read it later.

Prefer browser or Android **autofill** whenever available—it avoids touching the system clipboard altogether.
