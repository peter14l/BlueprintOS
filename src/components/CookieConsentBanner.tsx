import React, { useState, useEffect } from "react";
import { Cookie, ShieldCheck, Check, Sliders, X } from "lucide-react";

interface CookieConsentBannerProps {
  onOpenPrivacy: () => void;
}

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({ onOpenPrivacy }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);

  // Preference switches
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [telemetryEnabled, setTelemetryEnabled] = useState(false);

  useEffect(() => {
    const savedConsent = localStorage.getItem("blueprint_cookie_consent");
    if (!savedConsent) {
      // Small delayed reveal for smooth entrance
      const timer = setTimeout(() => setIsVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem(
      "blueprint_cookie_consent",
      JSON.stringify({
        necessary: true,
        analytics: true,
        telemetry: true,
        timestamp: new Date().toISOString(),
      })
    );
    setIsVisible(false);
  };

  const handleAcceptNecessary = () => {
    localStorage.setItem(
      "blueprint_cookie_consent",
      JSON.stringify({
        necessary: true,
        analytics: false,
        telemetry: false,
        timestamp: new Date().toISOString(),
      })
    );
    setIsVisible(false);
  };

  const handleSavePreferences = () => {
    localStorage.setItem(
      "blueprint_cookie_consent",
      JSON.stringify({
        necessary: true,
        analytics: analyticsEnabled,
        telemetry: telemetryEnabled,
        timestamp: new Date().toISOString(),
      })
    );
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <aside
      aria-label="Privacy & Cookie Preferences"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-50 animate-in slide-in-from-bottom-5 duration-300 select-none"
    >
      <div className="rounded-2xl border border-border-strong bg-surface-panel/95 backdrop-blur-2xl p-5 shadow-2xl space-y-4 text-xs font-sans text-text-primary">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-surface-subtle border border-border-subtle flex items-center justify-center text-accent-primary shrink-0">
              <Cookie className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold tracking-tight">
                Privacy & Data Consent
              </h3>
              <p className="text-[11px] font-mono text-text-muted">
                Zero third-party marketing cookies
              </p>
            </div>
          </div>

          <button
            onClick={handleAcceptNecessary}
            title="Dismiss & Accept Essential Only"
            className="text-text-muted hover:text-text-primary transition-colors p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Informative Body */}
        <p className="text-xs text-text-secondary leading-relaxed">
          BlueprintOS is local-first. We use strictly essential storage for your active session and canvas viewport state. Under the Digital Personal Data Protection Act (DPDP Act, 2023) and EU GDPR, you have full granular authority over consent.
        </p>

        {/* Detailed Preferences Accordion */}
        {showPreferences && (
          <div className="space-y-3 pt-2 pb-1 border-t border-border-subtle animate-in fade-in duration-200">
            {/* Strictly Necessary */}
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface-base/80 border border-border-subtle">
              <div>
                <div className="text-xs font-medium text-text-primary flex items-center space-x-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-accent-database" />
                  <span>Strictly Necessary (Always Active)</span>
                </div>
                <p className="text-[10px] text-text-muted mt-0.5">
                  Local workspace persistence, dark/light theme, and auth tokens.
                </p>
              </div>
              <span className="font-mono text-[10px] text-accent-database bg-accent-database/10 px-2 py-0.5 rounded border border-accent-database/30">
                Required
              </span>
            </div>

            {/* Anonymous Usage Analytics */}
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface-base/80 border border-border-subtle">
              <div>
                <div className="text-xs font-medium text-text-primary">
                  Anonymous Workspace Telemetry
                </div>
                <p className="text-[10px] text-text-muted mt-0.5">
                  Aggregated compiler performance benchmarks.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAnalyticsEnabled((prev) => !prev)}
                className={`w-9 h-5 rounded-full transition-colors relative border ${
                  analyticsEnabled ? "bg-accent-primary border-accent-primary" : "bg-surface-subtle border-border-strong"
                }`}
              >
                <div
                  className={`w-3.5 h-3.5 rounded-full bg-white transition-transform absolute top-0.5 ${
                    analyticsEnabled ? "translate-x-4" : "translate-x-0.5"
                  }`}
                />
              </button>
            </div>

            {/* Performance & Error Telemetry */}
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface-base/80 border border-border-subtle">
              <div>
                <div className="text-xs font-medium text-text-primary">
                  Anonymous Compiler Diagnostics
                </div>
                <p className="text-[10px] text-text-muted mt-0.5">
                  Syntax validation latency metrics and crash diagnostics.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setTelemetryEnabled((prev) => !prev)}
                className={`w-9 h-5 rounded-full transition-colors relative border ${
                  telemetryEnabled ? "bg-accent-primary border-accent-primary" : "bg-surface-subtle border-border-strong"
                }`}
              >
                <div
                  className={`w-3.5 h-3.5 rounded-full bg-white transition-transform absolute top-0.5 ${
                    telemetryEnabled ? "translate-x-4" : "translate-x-0.5"
                  }`}
                />
              </button>
            </div>
          </div>
        )}

        {/* Actions Row */}
        <div className="flex items-center justify-between pt-1 gap-2">
          <button
            onClick={() => setShowPreferences((prev) => !prev)}
            className="text-[11px] font-mono text-text-secondary hover:text-text-primary flex items-center space-x-1 underline underline-offset-2 transition-colors"
          >
            <Sliders className="w-3 h-3" />
            <span>{showPreferences ? "Hide Settings" : "Customize"}</span>
          </button>

          <div className="flex items-center space-x-2">
            {showPreferences ? (
              <button
                onClick={handleSavePreferences}
                className="h-8 px-3 rounded-md bg-accent-primary hover:bg-accent-primary/90 text-white font-medium text-xs flex items-center space-x-1.5 transition-all shadow-sm"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Save Choices</span>
              </button>
            ) : (
              <>
                <button
                  onClick={handleAcceptNecessary}
                  className="h-8 px-3 rounded-md border border-border-strong bg-surface-subtle hover:bg-surface-subtle/80 text-text-primary font-medium text-xs transition-colors"
                >
                  Essential Only
                </button>
                <button
                  onClick={handleAcceptAll}
                  className="h-8 px-3.5 rounded-md bg-accent-primary hover:bg-accent-primary/90 text-white font-medium text-xs transition-all shadow-sm active:scale-95"
                >
                  Accept All
                </button>
              </>
            )}
          </div>
        </div>

        {/* Legal Link */}
        <div className="pt-1 text-[10px] font-mono text-text-muted flex items-center justify-between border-t border-border-subtle">
          <span>Compliant: DPDP Act (India) &amp; GDPR</span>
          <button
            onClick={onOpenPrivacy}
            className="hover:text-text-primary underline transition-colors"
          >
            Read Privacy Charter
          </button>
        </div>
      </div>
    </aside>
  );
};
