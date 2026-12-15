---
slug: vaultguard-across-web-extension-and-android
title: One encrypted vault across web, browser extension, and Android
summary: How VaultGuard delivers a consistent password manager experience across the React web client, browser extensions, and Capacitor Android app.
topicId: platforms
badge: PLATFORMS
category: Platforms
readTime: 4 min read
iconKey: iconGlobePlatform
publishedAt: 2026-12-12
featured: false
---

Managing credentials only works if your passwords are available wherever you actually sign in—on your desktop browser, inside web apps, and on your phone. VaultGuard is built from a unified **React web client** foundation so all three platforms stay familiar while adapting to how each device works.

## Three platforms, one consistent workflow

| Platform | Built With | Best For |
|---|---|---|
| **Web app** | React web client | Full dashboard organization, bulk edits, imports, exports, and account settings |
| **Browser extension** | React popup + Chrome & Firefox MV3 | Instant site matching, quick autofill, and capturing new logins in the AutoSave Inbox |
| **Android app** | React web client packaged with **Capacitor** | On-the-go access, hardware biometric unlock, offline caching, and Android Autofill |

## Built on React and Capacitor for Android

Rather than maintaining completely separate interfaces with mismatched behavior, VaultGuard uses its React web client as the shared UI and encryption layer:

- **Web dashboard:** Runs directly in any modern browser for managing logins, cards, secure notes, favorites, and backups.
- **Browser extension:** Brings the same vault experience into a compact extension popup with domain-aware matching for the active tab.
- **Android with Capacitor:** Wraps the React client in a native Android container via **Capacitor**, connecting the vault to hardware-backed biometric prompts, local offline storage, and system-wide Android Autofill.

## Synced encrypted state everywhere

Whichever client you open, your vault entries are decrypted locally on your device and synced as encrypted payloads—giving you the same fast lookup and security controls whether you are at your desk or on your phone.
