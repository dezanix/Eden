# EDEN Firestore Security Specification

## 1. Data Invariants
1. All routes except `/test/connection` and `/users/{userId}/gameSaves/{gameId}` are denied by default (`allow read, write: if false`).
2. `PvzGameSave` documents at `/users/{userId}/gameSaves/{gameId}` may only be read, created, updated, or deleted by the verified authenticated user whose `request.auth.uid == userId` (`email_verified == true`).
3. Every document ID (`userId`, `gameId`) must pass `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars), and `gameId` must equal `'plants-vs-zombies'`.
4. All writes enforce `keys().hasAll(...) && keys().hasOnly(...)`, strict numeric bounds (`currentLevel` and `highestUnlockedLevel` in `1..6`, `highScore` in `0..10000000`, `totalZombiesDefeated` in `0..1000000`, `totalSunCollected` in `0..10000000`, `totalGamesPlayed` in `0..100000`, `totalPlantsPlaced` in `0..1000000`), and list bounds (`levelsCompleted.size() <= 20`, `achievements.size() <= 30`).
5. Creation enforces `createdAt == request.time && updatedAt == request.time`.
6. Updates enforce field immutability (`id`, `userId`, `gameId`, `createdAt`), `updatedAt == request.time`, and `affectedKeys().hasOnly(...)`.

## 2. Adversarial Payloads Blocked
1. **Shadow Field Injection on Save Create**: `{ ..., isAdmin: true }` -> `PERMISSION_DENIED` (`hasOnly`).
2. **Identity Spoofing on Save Create**: writing `/users/{userA}/gameSaves/plants-vs-zombies` as `userB` or setting `userId: "userA"` -> `PERMISSION_DENIED`.
3. **Oversized Document ID Poisoning**: creating 200-char `gameId` -> `PERMISSION_DENIED` (`isValidId` + `gameId == 'plants-vs-zombies'`).
4. **Backdated Timestamp Spoofing**: `{ ..., createdAt: "2020-01-01" }` -> `PERMISSION_DENIED` (`createdAt == request.time`).
5. **Immutable Identity Mutation on Update**: changing `userId`, `gameId`, or `createdAt` -> `PERMISSION_DENIED`.
6. **Out-of-Bounds Level or Score Injection**: `{ currentLevel: 99, highScore: -500 }` -> `PERMISSION_DENIED`.
7. **PII / Cross-User Blanket List**: listing `/users/{userA}/gameSaves` as `userB` -> `PERMISSION_DENIED`.
8. **Invalid Game Key**: writing `/users/{userA}/gameSaves/unknown-game` -> `PERMISSION_DENIED`.
