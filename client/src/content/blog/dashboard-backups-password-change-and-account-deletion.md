---
slug: dashboard-backups-password-change-and-account-deletion
title: Inside the VaultGuard dashboard, backups, and account controls
summary: A practical tour of vault organization, CSV/JSON import and export, master password changes, and safe account deletion.
topicId: dashboard-account
badge: DASHBOARD & ACCOUNT
category: Dashboard & Account
readTime: 5 min read
iconKey: iconDatabaseFeature
publishedAt: 2026-12-14
featured: false
---

Beyond storing passwords, a dependable password manager should make daily organization effortless and give you full control over your data—including how you bring credentials in, back them up, rotate your master password, or leave cleanly.

## Navigating the VaultGuard dashboard

The main dashboard brings four focused workspaces together in one layout:

- **Vault:** Browse logins, cards, and notes by category, pin favorites, search instantly, filter by recent or unused dates, sort entries, or select multiple items for bulk actions.
- **Trash & recovery:** Deleted items move to Trash first so you can restore mistakes before permanently removing them.
- **AutoSave Inbox & Password Generator:** Review newly captured browser sign-ins before saving them, or generate strong random passwords directly inside the workspace.

## Importing, exporting, and cleaning duplicates

Inside **Settings**, you stay in complete control of your credential portability:

1. **Import from `.csv` or `.json`:** Upload exports from browsers or other managers (supporting comma, semicolon, or tab-separated CSVs) as well as encrypted VaultGuard backups encrypted with your current master password. Duplicate entries are automatically skipped during import.
2. **Duplicate scanner:** Run the built-in duplicate cleanup tool anytime to scan for matching titles, usernames, and websites and remove extras cleanly.
3. **Two export formats:**
   - **Encrypted backup (`.json`):** Downloads your entries in encrypted form so your backup stays protected at rest.
   - **Decrypted export (`.json`):** Downloads readable credentials when you specifically need a portable plaintext copy—handle and remove temporary plaintext files carefully once migrated.

## Changing your master password safely

When you update your master password in **Settings**, VaultGuard validates your current master password, requires a new password of at least 8 characters with confirmation, and re-encrypts your vault entries locally before applying the update to your account. On Android, stored biometric unlock credentials are refreshed automatically to match.

## Permanent account deletion with safeguards

If you ever choose to close your account, **Settings** provides permanent account deletion protected by an explicit confirmation step where you must re-enter your account email address—preventing accidental clicks from erasing your encrypted vault.
