import React, { useState } from "react";
import { useAuthStore } from "../auth/authStore";
import { Shield, ArrowRight, Terminal, Lock, Mail, X } from "lucide-react";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const { login } = useAuthStore();
  const [email, setEmail] = useState("alex@blueprintos.dev");
  const [password, setPassword] = useState("••••••••••••");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await login(email, password);
    setLoading(false);
    onSuccess();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="relative w-full max-w-sm rounded-xl border border-border-strong bg-surface-panel p-6 shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-text-muted hover:text-text-primary transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Security Badge */}
        <div className="flex items-center space-x-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-surface-subtle border border-border-subtle flex items-center justify-center text-accent-primary">
            <Shield className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-tight text-text-primary">
              Authenticate Session
            </h3>
            <p className="text-[11px] font-mono text-text-muted">
              Local-first encrypted workspace
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-text-secondary mb-1">
              Work Email
            </label>
            <div className="relative">
              <Mail className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-9 rounded-md bg-surface-base border border-border-subtle pl-9 pr-3 text-xs text-text-primary font-mono focus:outline-none focus:border-border-focus"
                placeholder="developer@company.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-text-secondary mb-1">
              Access Token / Password
            </label>
            <div className="relative">
              <Lock className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-9 rounded-md bg-surface-base border border-border-subtle pl-9 pr-3 text-xs text-text-primary font-mono focus:outline-none focus:border-border-focus"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full h-9 rounded-md bg-accent-primary hover:bg-accent-primary/90 text-white text-xs font-medium flex items-center justify-center space-x-2 transition-all shadow-sm active:scale-[0.99] disabled:opacity-50"
            >
              <span>{loading ? "Authenticating..." : "Continue to Canvas"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>

        <div className="mt-4 pt-4 border-t border-border-subtle flex items-center justify-between text-[11px] font-mono text-text-muted">
          <span className="flex items-center space-x-1">
            <Terminal className="w-3 h-3" />
            <span>mock-auth: enabled</span>
          </span>
          <span className="text-accent-database">session_active</span>
        </div>
      </div>
    </div>
  );
};
