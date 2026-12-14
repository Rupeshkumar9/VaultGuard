---
slug: understanding-client-side-vault-encryption
title: Understanding client-side vault encryption
summary: A clear look at how vault entries are encrypted locally before they are stored or synced.
topicId: cryptography
badge: CRYPTOGRAPHY
category: Cryptography
readTime: 4 min read
iconKey: iconShieldCover
publishedAt: 2026-12-06
featured: false
---

Authentication is only half of a zero-knowledge password manager. Once you sign in, the credentials you save—usernames, passwords, cards, and secure notes—still need to remain unreadable to anyone without your vault key.

## Encrypt before leaving the device

In VaultGuard, encryption and decryption happen inside the client (`crypto.js`) rather than on the backend API:

- **Before upload:** New or edited entries are serialized and encrypted locally before hitting the vault endpoints.
- **At rest on the server:** The database stores encrypted vault payloads, not plaintext passwords or card numbers.
- **After fetch:** When you open your dashboard, extension popup, or Android vault, payloads are decrypted locally in memory.

## Separation between session and vault keys

Keeping cryptographic keys scoped to the active unlocked session ensures that closing or locking the vault clears decrypted material from view until you unlock again.

> Good cryptography works quietly in the background—you should feel the speed of your vault while knowing plaintext credentials never leave your device.
