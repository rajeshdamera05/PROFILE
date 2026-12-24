# Portfolio Security Specification

## 1. Data Invariants
- Only the single document `/portfolio/public` is readable by public visitors (`allow get`). Collection listing (`allow list`) is denied.
- Only the verified owner Google account (`rajeshdamera05@gmail.com` with `request.auth.token.email_verified == true`) can create, update, or delete `/portfolio/public`.
- `ownerUid` must equal `request.auth.uid` on create and is immutable on update.
- `createdAt` must equal `request.time` on create and is immutable on update.
- `updatedAt` must equal `request.time` on both create and update.
- Every string field has strict `.size()` bounds; every array has strict `.size()` bounds and first-element type checks where non-empty.
- Inline base64 data URLs (`data:...`) are rejected from Firestore string fields like `profilePhoto`.

## 2. Adversarial "Dirty Dozen" Payloads (All Must Fail with `PERMISSION_DENIED`)
1. **Unauthenticated write** to `/portfolio/public` (no auth token).
2. **Non-owner authenticated write** (`attacker@gmail.com`, `email_verified: true`).
3. **Spoofed email write** (`rajeshdamera05@gmail.com`, `email_verified: false`).
4. **Shadow field injection** on create/update (adding `isAdmin: true` or `ghost: 1`).
5. **Owner UID spoofing** (`ownerUid: "someone-else"` on create).
6. **Mutating immutable `ownerUid`** on update.
7. **Mutating immutable `createdAt`** on update.
8. **Forged client timestamp** (`updatedAt` != `request.time`).
9. **Oversized ID poisoning** writing to `/portfolio/` + 200-char string.
10. **Oversized field poisoning** (`name` > 120 chars or `careerObjective` > 2000 chars).
11. **Array flooding** (`softSkills` with > 40 entries or non-string first element).
12. **Blanket list scraping** (`getDocs(collection(db, 'portfolio'))`).
