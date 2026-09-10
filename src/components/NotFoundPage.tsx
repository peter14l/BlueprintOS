import React from "react";
import { ArrowLeft, Terminal, Compass } from "lucide-react";
import { GlowingBackground } from "./GlowingBackground";

interface NotFoundPageProps {
  onBackToHome: () => void;
  onEnterCanvas: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onBackToHome, onEnterCanvas }) => {
  return (
    <div className="relative min-h-screen w-full bg-surface-base text-text-primary flex flex-col justify-between p-6 select-none">
      <GlowingBackground />

      {/* Top Header */}
      <header className="relative z-10 max-w-5xl w-full mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-5 h-5 rounded bg-accent-primary flex items-center justify-center font-mono text-[11px] font-bold text-white tracking-tighter">
            BP
          </div>
          <span className="font-semibold text-xs tracking-tight text-text-primary">
            BlueprintOS
          </span>
        </div>

        <button
          onClick={onBackToHome}
          className="h-8 px-3 rounded-md border border-border-subtle bg-surface-panel/80 backdrop-blur-md hover:bg-surface-subtle text-text-secondary hover:text-text-primary text-xs font-mono flex items-center space-x-1.5 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Return Home</span>
        </button>
      </header>

      {/* Center 404 Hero */}
      <main className="relative z-10 max-w-md w-full mx-auto text-center space-y-6">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-border-subtle bg-surface-panel/80 backdrop-blur-md text-[11px] font-mono text-accent-error shadow-sm">
          <Compass className="w-3.5 h-3.5" />
          <span>ERR_COORDINATE_OUT_OF_BOUNDS</span>
        </div>

        <div className="space-y-2">
          <h1 className="text-7xl sm:text-8xl font-mono font-bold tracking-tighter text-text-primary">
            404
          </h1>
          <h2 className="text-lg font-semibold tracking-tight">
            Spatial Node Not Found
          </h2>
          <p className="text-xs text-text-secondary leading-relaxed font-normal">
            The target blueprint route or workspace coordinate does not exist in the spatial index. It may have been relocated, deleted, or disconnected from the AST.
          </p>
        </div>

        {/* Code Snippet Box */}
        <div className="p-4 rounded-xl border border-border-strong bg-surface-panel/80 backdrop-blur-md font-mono text-[11px] text-text-secondary text-left space-y-1">
          <div className="flex items-center space-x-2 text-text-muted pb-1 border-b border-border-subtle">
            <Terminal className="w-3.5 h-3.5" />
            <span>diagnostic_output.log</span>
          </div>
          <p className="text-accent-error">status: 404 NOT_FOUND</p>
          <p>path: window.location.pathname</p>
          <p className="text-text-muted">action: reroute_to_canvas_or_home()</p>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            onClick={onBackToHome}
            className="w-full sm:w-auto h-9 px-4 rounded-md border border-border-strong bg-surface-panel/80 backdrop-blur-md hover:bg-surface-subtle text-text-primary font-medium text-xs flex items-center justify-center space-x-1.5 transition-colors font-mono"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Overview</span>
          </button>
          <button
            onClick={onEnterCanvas}
            className="w-full sm:w-auto h-9 px-4 rounded-md bg-accent-primary hover:bg-accent-primary/90 text-white font-medium text-xs flex items-center justify-center space-x-1.5 transition-all shadow-sm active:scale-95"
          >
            <span>Launch Canvas</span>
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 max-w-5xl w-full mx-auto text-center font-mono text-[11px] text-text-muted">
        <span>BlueprintOS Spatial Router · Deterministic Navigation</span>
      </footer>
    </div>
  );
};
