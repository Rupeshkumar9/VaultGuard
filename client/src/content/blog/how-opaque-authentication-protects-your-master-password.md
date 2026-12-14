---
slug: how-opaque-authentication-protects-your-master-password
title: How OPAQUE authentication protects your master password
summary: Why VaultGuard verifies your identity without ever sending your master password to the server.
topicId: cryptography
badge: CRYPTOGRAPHY
category: Cryptography
readTime: 5 min read
iconKey: iconLockLayer
publishedAt: 2026-12-10
featured: false
---

Traditional login forms send your password over HTTPS so the server can hash and compare it. Even with TLS in transit, the server temporarily sees the plaintext secret during every sign-in request.

VaultGuard avoids that trade-off by using **OPAQUE** (via `@serenity-kit/opaque`), an asymmetric password-authenticated key exchange protocol.

## What happens during registration and sign-in

Instead of transmitting your master password, your client and the backend complete a two-step cryptographic exchange:

1. **Client blinding:** Your browser, extension, or Android client blinds your master password locally before any network call leaves your device.
2. **Server evaluation:** The server evaluates the blinded value against your stored registration record without ever learning the original password.
3. **Mutual verification:** Both sides prove possession of the matching keys and derive an authenticated session.

| Property | Traditional Password Hash | VaultGuard OPAQUE Flow |
|---|---|---|
| Plaintext password sent over network | Yes (inside TLS) | **Never** |
| Server sees password in memory | Yes, during login | **No** |
| Resistant to pre-computation | Depends on salt/KDF | **Yes (OPRF + salt)** |

## Why it matters in practice

Keeping your master password strictly on your own device means server logs, proxies, and request inspectors never handle the secret that protects your vault. You can inspect the implementation directly in `opaqueAuth.js` and the server's `opaque.service.js`.
