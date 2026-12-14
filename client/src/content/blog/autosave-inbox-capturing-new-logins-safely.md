---
slug: autosave-inbox-capturing-new-logins-safely
title: Capturing new logins with the AutoSave Inbox
summary: Review newly detected credentials before committing them to your permanent vault.
topicId: browser-extension
badge: BROWSER EXTENSION
category: Browser Extension
readTime: 3 min read
iconKey: iconBrowserPlatform
publishedAt: 2026-11-29
featured: false
---

Creating a new account or rotating a password on a busy website often happens fast—and losing a newly generated password before saving it is one of the most frustrating everyday errors.

## Why an inbox beats blind overwrites

Instead of silently overwriting an existing entry or cluttering your vault with half-submitted drafts, VaultGuard routes captured sign-ins into the **AutoSave Inbox** (`AutoSaveInbox.jsx`):

- **Inspect first:** Confirm the site name, username, and password before saving.
- **Avoid duplicates:** Decide whether a capture should create a new entry or update an existing credential.
- **Discard noise:** Dismiss one-time test logins or misdetected fields in a single click.

## Keeping your vault clean over time

Treating new captures like an inbox keeps your primary credential list accurate and ensures every entry in your vault was intentionally reviewed by you.
