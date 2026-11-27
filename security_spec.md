# Security Specification & Threat Model

## 1. Data Invariants
1. **Owner-Only Profile Isolation**: A `/users/{userId}` document can only be created, read, or updated by the authenticated, email-verified user whose `request.auth.uid == userId` (or verified admin).
2. **Prepaid Order Ownership & Price Integrity**: A `/orders/{orderId}` document can only be created by an authenticated, email-verified user with `userId == request.auth.uid`, `userEmail == request.auth.token.email`, `paymentStatus == 'prepaid_submitted'`, and an `amountInr` that strictly matches the selected `packageId` (`499` for `starter`, `3449` for `standard`, `5449` for `premium-3d`).
3. **Immutable Audit Fields & Server Timestamps**: `userId`, `orderId`, `createdAt`, `packageId`, and `amountInr` cannot be altered after creation. `createdAt` and `updatedAt` must equal `request.time`.
4. **Terminal State Locking**: Once an order reaches `completed` or `cancelled`, customer updates are blocked.
5. **Bounded Arrays & No Raw Binary Blobs**: `imageDeliverables` is capped at 6 entries and `referenceImageSummaries` is capped at 4 concise string descriptors; raw base64 images are prohibited in Firestore documents.

## 2. The "Dirty Dozen" Attack Payloads (All Must Fail with PERMISSION_DENIED)
1. **Unauthenticated Create**: Creating `/orders/ord-1` without `request.auth`.
2. **Unverified Email Spoof**: Creating `/orders/ord-1` when `request.auth.token.email_verified == false`.
3. **Cross-User Order Spoofing**: Creating `/orders/ord-2` with `userId: "victim-uid"` while signed in as `"attacker-uid"`.
4. **Price Tampering**: Creating `/orders/ord-3` with `packageId: "premium-3d"` and `amountInr: 1`.
5. **Status Shortcutting on Create**: Creating `/orders/ord-4` with `paymentStatus: "completed"` directly from client.
6. **Shadow / Ghost Field Injection**: Creating `/orders/ord-5` including an undeclared field `isAdminApproved: true`.
7. **Oversized Array Exhaustion**: Creating `/orders/ord-6` with 25 items in `referenceImageSummaries`.
8. **1MB String / Resource Poisoning**: Creating `/orders/ord-7` with a 10KB `notes` string or 200-char `orderId`.
9. **Unauthorized List Scraping**: Querying `collection(db, "orders")` without filtering to `userId == request.auth.uid`.
10. **PII Cross-Read**: Calling `getDoc(doc(db, "users", "other-uid"))` as a non-admin user.
11. **Terminal State Mutation**: Customer attempting to set `paymentStatus: "prepaid_submitted"` on an order already marked `"completed"`.
12. **Immutable Field Overwrite**: Updating `/orders/ord-1` to change `amountInr`, `userId`, or `createdAt`.
