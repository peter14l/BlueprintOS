const API_BASE = (import.meta.env.VITE_BLUEPRINT_API_URL as string | undefined)?.replace(/\/+$/, "") || "http://localhost:3001";

export interface WaitlistResult {
  ok: boolean;
  count: number;
}

export async function joinWaitlist(email: string, name?: string, source?: string): Promise<WaitlistResult> {
  const res = await fetch(`${API_BASE}/api/waitlist`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, name, source }),
  });
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { error?: string } | null;
    throw new Error(body?.error || `Signup failed (${res.status})`);
  }
  return res.json();
}

export async function fetchWaitlistCount(): Promise<number> {
  const res = await fetch(`${API_BASE}/api/waitlist/count`, { method: "GET" });
  if (!res.ok) return 0;
  const body = (await res.json()) as { count: number };
  return body.count ?? 0;
}