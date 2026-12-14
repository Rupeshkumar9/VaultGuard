---
slug: offline-vault-caching-on-mobile
title: Offline vault caching on mobile
summary: How local encrypted storage keeps your credentials accessible even when connectivity drops.
topicId: android-app
badge: ANDROID APP
category: Android App
readTime: 3 min read
iconKey: iconPhonePlatform
publishedAt: 2026-11-24
featured: false
---

You often need a login, Wi-Fi note, or backup card detail right when your mobile connection is weakest—in an airport terminal, basement garage, or while traveling.

## Encrypted local persistence on Android

VaultGuard's Android storage layer (`localDb.js` and `mobileAuth.js`) maintains an encrypted local cache of your synced vault so you can still look up credentials offline:

- **Read access anywhere:** Browse, search, and copy stored entries without waiting on a server round trip.
- **Sync when back online:** Reconnect seamlessly to pull updates made on the web app or browser extension.
- **Auto-lock protection:** Idle and background lock rules apply locally just as they do on desktop.

Reliable offline access ensures your password manager never becomes a single point of failure when you are away from strong signal.
