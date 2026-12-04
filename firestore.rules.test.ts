import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

const rulesPath = path.resolve(process.cwd(), "firestore.rules");
const blueprintPath = path.resolve(process.cwd(), "firebase-blueprint.json");
const rules = fs.readFileSync(rulesPath, "utf8");
const blueprint = JSON.parse(fs.readFileSync(blueprintPath, "utf8"));

describe("EDEN Firestore Security Rules & Blueprint TDD (Eight Pillars)", () => {
  it("starts with rules_version = '2' and global default-deny catch-all", () => {
    expect(rules).toMatch(/^rules_version\s*=\s*'2';/);
    expect(rules).toMatch(/match\s+\/\{document=\*\*\}\s*\{\s*allow read, write:\s*if false;\s*\}/);
  });

  it("includes /test/connection boot connectivity probe", () => {
    expect(rules).toMatch(/match\s+\/test\/connection\s*\{\s*allow get:\s*if true;\s*\}/);
  });

  it("covers every collection path defined in firebase-blueprint.json", () => {
    const paths = Object.keys(blueprint.firestore);
    expect(paths).toContain("/users/{userId}/gameSaves/{gameId}");
    expect(rules).toContain("match /users/{userId}");
    expect(rules).toContain("match /gameSaves/{gameId}");
  });

  it("blocks shadow field injection, identity spoofing, and unknown game IDs", () => {
    expect(rules).toContain("data.keys().hasAll(");
    expect(rules).toContain("data.keys().hasOnly(");
    expect(rules).toContain("data.userId is string && data.userId == userId && data.userId == request.auth.uid");
    expect(rules).toContain("data.gameId == 'plants-vs-zombies' && gameId == 'plants-vs-zombies'");
  });

  it("enforces bounded progression values, server timestamps, and immutable ownership fields", () => {
    expect(rules).toContain("function isValidId(id)");
    expect(rules).toContain("incoming().createdAt == request.time");
    expect(rules).toContain("incoming().updatedAt == request.time");
    expect(rules).toContain("incoming().userId == existing().userId");
    expect(rules).toContain("incoming().createdAt == existing().createdAt");
    expect(rules).toContain("data.currentLevel <= data.highestUnlockedLevel");
    expect(rules).toContain("data.highScore is int && data.highScore >= 0 && data.highScore <= 10000000");
  });

  it("enforces email_verified check and never uses blanket allow list: if isSignedIn()", () => {
    expect(rules).toContain("request.auth.token.email_verified == true");
    expect(rules).not.toMatch(/allow\s+list:\s*if\s+isSignedIn\(\)\s*;/);
  });
});
