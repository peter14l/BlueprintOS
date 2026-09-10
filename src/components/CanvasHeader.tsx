import React from "react";
import { useCanvasStore } from "../core/canvasStore";
import { Workflow, Cpu, Grid, Code, ArrowLeft, Sun, Moon, LogOut } from "lucide-react";
import { useAuthStore } from "../auth/authStore";

interface CanvasHeaderProps {
  onBackToLanding: () => void;
  onToggleCodeDrawer: () => void;
  isCodeDrawerOpen: boolean;
  isDarkTheme: boolean;
  onToggleTheme: () => void;
}

export const CanvasHeader: React.FC<CanvasHeaderProps> = ({
  onBackToLanding,
  onToggleCodeDrawer,
  isCodeDrawerOpen,
  isDarkTheme,
  onToggleTheme,
}) => {
  const { activeLayer, setActiveLayer, gridSnapEnabled, toggleGridSnap, nodes } =
    useCanvasStore();
  const { user, logout } = useAuthStore();

  const nodeCount = Object.values(nodes).filter((n) => n.layer === activeLayer).length;

  return (
    <header className="absolute top-0 left-0 right-0 h-12 border-b border-border-subtle bg-surface-panel/85 backdrop-blur-md z-40 px-4 flex items-center justify-between">
      {/* Brand, Back Button & Mode */}
      <div className="flex items-center space-x-3">
        <button
          onClick={onBackToLanding}
          className="h-7 px-2 rounded border border-border-subtle hover:bg-surface-subtle text-text-secondary hover:text-text-primary text-xs font-mono flex items-center space-x-1 transition-colors"
          title="Return to Overview"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Exit</span>
        </button>

        <div className="flex items-center space-x-2">
          <div className="w-5 h-5 rounded bg-accent-primary flex items-center justify-center font-mono text-[11px] font-bold text-white tracking-tighter">
            BP
          </div>
          <span className="font-semibold text-xs tracking-tight text-text-primary hidden sm:inline-block">
            BlueprintOS
          </span>
        </div>

        <div className="h-4 w-[1px] bg-border-subtle" />

        {/* Dual Mode Switcher (Architecture vs Flow) */}
        <div className="flex items-center bg-surface-base p-0.5 rounded-md border border-border-subtle text-xs">
          <button
            onClick={() => setActiveLayer("architecture")}
            className={`flex items-center space-x-1.5 px-2.5 py-1 rounded transition-colors ${
              activeLayer === "architecture"
                ? "bg-surface-subtle text-text-primary font-medium shadow-sm border border-border-strong/40"
                : "text-text-muted hover:text-text-primary"
            }`}
          >
            <Cpu className="w-3.5 h-3.5 text-accent-service" />
            <span>Architecture</span>
            <kbd className="text-[9px] font-mono text-text-muted ml-1 hidden sm:inline-block">Tab</kbd>
          </button>

          <button
            onClick={() => setActiveLayer("flow")}
            className={`flex items-center space-x-1.5 px-2.5 py-1 rounded transition-colors ${
              activeLayer === "flow"
                ? "bg-surface-subtle text-text-primary font-medium shadow-sm border border-border-strong/40"
                : "text-text-muted hover:text-text-primary"
            }`}
          >
            <Workflow className="w-3.5 h-3.5 text-accent-flow-route" />
            <span>User Flows</span>
            <kbd className="text-[9px] font-mono text-text-muted ml-1 hidden sm:inline-block">Tab</kbd>
          </button>
        </div>
      </div>

      {/* Center status */}
      <div className="hidden md:flex items-center space-x-3 text-xs text-text-secondary font-mono">
        <span>{nodeCount} Nodes Active</span>
        <span className="text-border-strong">•</span>
        <span className="flex items-center space-x-1">
          <span className="w-1.5 h-1.5 rounded-full bg-accent-database" />
          <span>AST In Sync</span>
        </span>
      </div>

      {/* Right controls */}
      <div className="flex items-center space-x-2">
        {/* Grid Snap Button */}
        <button
          onClick={toggleGridSnap}
          title="Toggle Grid Snapping (G)"
          className={`h-7 px-2 rounded text-xs font-mono flex items-center space-x-1 border transition-colors ${
            gridSnapEnabled
              ? "bg-surface-subtle border-border-strong text-accent-primary"
              : "border-transparent text-text-muted hover:text-text-primary"
          }`}
        >
          <Grid className="w-3.5 h-3.5" />
          <span className="hidden sm:inline-block">Snap</span>
          <kbd className="text-[9px] opacity-70">G</kbd>
        </button>

        {/* Theme Toggle */}
        <button
          onClick={onToggleTheme}
          title={isDarkTheme ? "Switch to Light Mode" : "Switch to Dark Mode"}
          className="w-7 h-7 rounded border border-border-subtle flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-surface-subtle transition-colors"
        >
          {isDarkTheme ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
        </button>

        {/* Code Drawer Toggle */}
        <button
          onClick={onToggleCodeDrawer}
          className={`h-7 px-2.5 rounded text-xs font-mono flex items-center space-x-1.5 border transition-colors ${
            isCodeDrawerOpen
              ? "bg-accent-primary text-white border-accent-primary"
              : "bg-surface-subtle text-text-primary border-border-strong hover:bg-surface-subtle/80"
          }`}
        >
          <Code className="w-3.5 h-3.5" />
          <span>Code</span>
        </button>

        {/* User Session status */}
        {user && (
          <div className="flex items-center space-x-1 pl-1">
            <span className="w-6 h-6 rounded bg-surface-subtle border border-border-subtle flex items-center justify-center text-[10px] font-mono text-text-secondary" title={user.email}>
              {user.avatarInitials}
            </span>
            <button
              onClick={logout}
              title="Logout Session"
              className="text-text-muted hover:text-accent-error transition-colors p-1"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
