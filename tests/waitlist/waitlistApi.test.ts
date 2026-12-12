import { describe, it, expect, vi, afterEach } from "vitest";
import { joinWaitlist, fetchWaitlistCount } from "../../src/lib/waitlistApi";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("Waitlist API client", () => {
  it("posts email/name/source and returns the server count", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ ok: true, count: 42 }),
    });
    vi.stubGlobal("fetch", fetchMock);

    const result = await joinWaitlist("person@corp.com", "Person", "linkedin");

    expect(result.ok).toBe(true);
    expect(result.count).toBe(42);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toMatch(/\/api\/waitlist$/);
    expect(init.method).toBe("POST");
    expect(JSON.parse(init.body)).toEqual({ email: "person@corp.com", name: "Person", source: "linkedin" });
  });

  it("throws a readable error when the server rejects", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: false,
      status: 400,
      json: async () => ({ error: "A valid email is required" }),
    }));

    await expect(joinWaitlist("not-an-email")).rejects.toThrow("A valid email is required");
  });

  it("reads the signup count", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ count: 7 }),
    }));

    await expect(fetchWaitlistCount()).resolves.toBe(7);
  });
});