import React, { useState, useEffect } from "react";
import { LandingPage } from "./components/LandingPage";
import { InfiniteCanvas } from "./components/InfiniteCanvas";
import { LoginModal } from "./components/LoginModal";
import { TermsOfServicePage } from "./components/TermsOfServicePage";
import { PrivacyPolicyPage } from "./components/PrivacyPolicyPage";
import { NotFoundPage } from "./components/NotFoundPage";
import { CookieConsentBanner } from "./components/CookieConsentBanner";
import { CommandPalette } from "./components/CommandPalette";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { useAuthStore } from "./auth/authStore";

export const App: React.FC = () => {
  const [view, setView] = useState<"landing" | "canvas" | "terms" | "privacy" | "404">("landing");
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isDarkTheme, setIsDarkTheme] = useState(true);

  const { isAuthenticated, user } = useAuthStore();

  // Global Cmd+K or Ctrl+K Command Palette shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const toggleTheme = () => {
    setIsDarkTheme((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.remove("light");
      } else {
        document.documentElement.classList.add("light");
      }
      return next;
    });
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen w-full bg-surface-base text-text-primary">
      {view === "landing" && (
        <LandingPage
          onEnterCanvas={() => setView("canvas")}
          onOpenLogin={() => setIsLoginOpen(true)}
          onOpenTerms={() => setView("terms")}
          onOpenPrivacy={() => setView("privacy")}
          onTrigger404={() => setView("404")}
          isDarkTheme={isDarkTheme}
          onToggleTheme={toggleTheme}
          isAuthenticated={isAuthenticated}
          userName={user?.name}
        />
      )}

      {view === "canvas" && (
        <InfiniteCanvas
          onBackToLanding={() => setView("landing")}
          isDarkTheme={isDarkTheme}
          onToggleTheme={toggleTheme}
        />
      )}

      {view === "terms" && (
        <TermsOfServicePage
          onBackToHome={() => setView("landing")}
          onEnterCanvas={() => setView("canvas")}
        />
      )}

      {view === "privacy" && (
        <PrivacyPolicyPage
          onBackToHome={() => setView("landing")}
          onEnterCanvas={() => setView("canvas")}
        />
      )}

      {view === "404" && (
        <NotFoundPage
          onBackToHome={() => setView("landing")}
          onEnterCanvas={() => setView("canvas")}
        />
      )}

      {/* Mock Authentication Modal */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onSuccess={() => {
          setIsLoginOpen(false);
          setView("canvas");
        }}
      />

      {/* Global Cookie & DPDP Statutory Consent Banner */}
      <CookieConsentBanner onOpenPrivacy={() => setView("privacy")} />

      {/* Global Precision Command Palette (Cmd+K / Ctrl+K) */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onNavigate={(newView) => setView(newView)}
        onOpenLogin={() => setIsLoginOpen(true)}
        isDarkTheme={isDarkTheme}
        onToggleTheme={toggleTheme}
      />
    </div>
  </ErrorBoundary>
  );
};

export default App;
