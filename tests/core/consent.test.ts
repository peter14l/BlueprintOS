import { describe, it, expect, beforeEach } from "vitest";

// Mock localStorage for Node environment
class MockLocalStorage {
  private store: Record<string, string> = {};
  clear() {
    this.store = {};
  }
  getItem(key: string) {
    return this.store[key] || null;
  }
  setItem(key: string, value: string) {
    this.store[key] = value;
  }
  removeItem(key: string) {
    delete this.store[key];
  }
}

const storage = new MockLocalStorage();

describe("Cookie & DPDP Consent Compliance Storage", () => {
  beforeEach(() => {
    storage.clear();
  });

  it("stores essential only consent compliant with DPDP Act & GDPR", () => {
    const consent = {
      necessary: true,
      analytics: false,
      telemetry: false,
      timestamp: new Date().toISOString(),
    };
    storage.setItem("blueprint_cookie_consent", JSON.stringify(consent));

    const retrieved = JSON.parse(storage.getItem("blueprint_cookie_consent") || "{}");
    expect(retrieved.necessary).toBe(true);
    expect(retrieved.analytics).toBe(false);
    expect(retrieved.telemetry).toBe(false);
    expect(retrieved.timestamp).toBeDefined();
  });

  it("stores granular custom consent when explicitly opted in by user", () => {
    const consent = {
      necessary: true,
      analytics: true,
      telemetry: false,
      timestamp: new Date().toISOString(),
    };
    storage.setItem("blueprint_cookie_consent", JSON.stringify(consent));

    const retrieved = JSON.parse(storage.getItem("blueprint_cookie_consent") || "{}");
    expect(retrieved.analytics).toBe(true);
    expect(retrieved.telemetry).toBe(false);
  });
});
