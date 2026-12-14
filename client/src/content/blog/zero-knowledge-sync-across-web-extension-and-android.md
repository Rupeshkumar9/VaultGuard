---
slug: zero-knowledge-sync-across-web-extension-and-android
title: Zero-knowledge sync across web, extension, and Android
summary: How VaultGuard shares encrypted vault state consistently across three distinct client runtimes.
topicId: architecture
badge: ARCHITECTURE
category: Architecture
readTime: 5 min read
iconKey: iconCodeCover
publishedAt: 2026-12-12
featured: false
---

Supporting a web dashboard, a Manifest V3 browser extension, and a Capacitor-wrapped Android app means running the same cryptographic rules across three very different environments.

## Shared core, platform-aware adapters

VaultGuard organizes client capabilities so core cryptography and API logic stay shared while storage and UI bridges adapt cleanly per target:

```text
client/src/
├── services/crypto.js        # Shared client encryption & key derivation
├── services/opaqueAuth.js    # Shared OPAQUE auth protocol flow
├── services/android/         # Native SQLite/localDb & biometric bridge
└── entry-app.jsx / main.jsx  # Separate app-target vs. web-SSG entrypoints
```

## Keeping app targets lean

Using dedicated Vite build modes (`vite build`, `vite build --mode extension`, `vite build --mode android`), the marketing site and static blog stay completely separated from the extension popup and Android APK bundles.
