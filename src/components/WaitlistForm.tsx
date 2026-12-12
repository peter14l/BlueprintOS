import React, { useState } from "react";
import { ArrowRight, Check, Mail, User, Loader2, Inbox } from "lucide-react";
import { joinWaitlist, fetchWaitlistCount } from "../lib/waitlistApi";

interface WaitlistFormProps {
  source?: string;
  showCount?: boolean;
  showNameField?: boolean;
}

export const WaitlistForm: React.FC<WaitlistFormProps> = ({
  source = "linkedin",
  showCount = true,
  showNameField = true,
}) => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [count, setCount] = useState<number | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const resolveCount = async () => {
    try {
      setCount(await fetchWaitlistCount());
    } catch {
      setCount(null);
    }
  };

  if (count === null) void resolveCount();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (state === "loading") return;
    setState("loading");
    setError("");
    try {
      const result = await joinWaitlist(email.trim(), showNameField ? name.trim() : undefined, source);
      setCount(result.count);
      setState("success");
      setEmail("");
      setName("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not reach signup server");
      setState("error");
    }
  };

  if (state === "success") {
    return (
      <div className="rounded-xl border border-accent-database/40 bg-surface-panel/85 backdrop-blur-md p-6 text-center space-y-3 shadow-lg">
        <div className="w-10 h-10 rounded-lg bg-accent-database/15 border border-accent-database/30 flex items-center justify-center mx-auto">
          <Inbox className="w-5 h-5 text-accent-database" />
        </div>
        <h3 className="text-sm font-semibold tracking-tight text-text-primary">You are on the list.</h3>
        <p className="text-xs font-mono text-text-secondary leading-relaxed">
          <span className="text-accent-database">{count ?? 0} engineers</span> already in the early-access queue.
          We will notify you when the private release drops.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <form
        onSubmit={onSubmit}
        className="rounded-xl border border-border-strong bg-surface-panel/85 backdrop-blur-md p-4 shadow-lg space-y-3 text-left"
      >
        {showNameField && (
          <div className="relative">
            <User className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              autoComplete="name"
              className="w-full h-9 rounded-md bg-surface-base border border-border-subtle pl-9 pr-3 text-xs font-mono text-text-primary focus:outline-none focus:border-border-focus placeholder:text-text-muted"
            />
          </div>
        )}
        <div className="relative">
          <Mail className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Work email"
            autoComplete="email"
            className="w-full h-9 rounded-md bg-surface-base border border-border-subtle pl-9 pr-3 text-xs font-mono text-text-primary focus:outline-none focus:border-border-focus placeholder:text-text-muted"
          />
        </div>
        <button
          type="submit"
          disabled={state === "loading"}
          className="w-full h-9 rounded-md bg-accent-primary hover:bg-accent-primary/90 text-white text-xs font-medium flex items-center justify-center space-x-2 transition-all shadow-sm active:scale-[0.99] disabled:opacity-60"
        >
          {state === "loading" ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Signing up...</span>
            </>
          ) : (
            <>
              <span>Request Early Access</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </>
          )}
        </button>
        {state === "error" && (
          <p className="text-[11px] font-mono text-accent-error">{error}</p>
        )}
        {showCount && !state && (
          <p className="text-[10px] font-mono text-text-muted flex items-center space-x-1.5 border-t border-border-subtle pt-2.5">
            <Check className="w-3 h-3 text-accent-database" />
            <span>{count === null ? "sync waitlist count..." : `${count} already in queue`}</span>
          </p>
        )}
      </form>
    </div>
  );
};