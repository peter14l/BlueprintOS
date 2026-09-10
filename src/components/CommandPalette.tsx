import React, { useEffect, useState } from "react";
import { 
  Search, 
  Terminal, 
  Layers, 
  Cpu, 
  FileText, 
  Shield, 
  Sun, 
  Moon, 
  X 
} from "lucide-react";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: "landing" | "canvas" | "terms" | "privacy" | "404") => void;
  onOpenLogin: () => void;
  isDarkTheme: boolean;
  onToggleTheme: () => void;
  onExportTarget?: (target: "docker" | "sql" | "playwright") => void;
}

interface CommandItem {
  id: string;
  category: "Navigation" | "Actions" | "Legal & Compliance" | "Themes";
  title: string;
  shortcut?: string;
  icon: React.ReactNode;
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onOpenLogin,
  isDarkTheme,
  onToggleTheme,
}) => {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const commands: CommandItem[] = [
    {
      id: "nav-canvas",
      category: "Navigation",
      title: "Open Infinite Canvas Workspace",
      shortcut: "C",
      icon: <Layers className="w-4 h-4 text-accent-primary" />,
      action: () => {
        onNavigate("canvas");
        onClose();
      },
    },
    {
      id: "nav-home",
      category: "Navigation",
      title: "Go to System Overview (Landing)",
      shortcut: "H",
      icon: <Cpu className="w-4 h-4 text-accent-service" />,
      action: () => {
        onNavigate("landing");
        onClose();
      },
    },
    {
      id: "action-auth",
      category: "Actions",
      title: "Authenticate Local Session",
      shortcut: "Cmd+L",
      icon: <Terminal className="w-4 h-4 text-text-muted" />,
      action: () => {
        onClose();
        onOpenLogin();
      },
    },
    {
      id: "action-theme",
      category: "Themes",
      title: isDarkTheme ? "Switch to Light Mode" : "Switch to Dark Mode",
      shortcut: "T",
      icon: isDarkTheme ? <Sun className="w-4 h-4 text-accent-queue" /> : <Moon className="w-4 h-4 text-accent-primary" />,
      action: () => {
        onToggleTheme();
        onClose();
      },
    },
    {
      id: "legal-privacy",
      category: "Legal & Compliance",
      title: "View Global Privacy Policy (DPDP / GDPR)",
      icon: <Shield className="w-4 h-4 text-accent-database" />,
      action: () => {
        onNavigate("privacy");
        onClose();
      },
    },
    {
      id: "legal-terms",
      category: "Legal & Compliance",
      title: "View Terms of Service & Code Ownership",
      icon: <FileText className="w-4 h-4 text-accent-flow-route" />,
      action: () => {
        onNavigate("terms");
        onClose();
      },
    },
    {
      id: "nav-404",
      category: "Navigation",
      title: "Simulate 404 Route Not Found",
      icon: <X className="w-4 h-4 text-accent-error" />,
      action: () => {
        onNavigate("404");
        onClose();
      },
    },
  ];

  const filteredCommands = commands.filter((cmd) =>
    cmd.title.toLowerCase().includes(query.toLowerCase()) ||
    cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  // Keyboard navigation within palette
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % (filteredCommands.length || 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % (filteredCommands.length || 1));
      } else if (e.key === "Enter" && filteredCommands[selectedIndex]) {
        e.preventDefault();
        filteredCommands[selectedIndex].action();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filteredCommands, selectedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-150">
      <div className="w-full max-w-lg rounded-xl border border-border-strong bg-surface-panel/95 backdrop-blur-2xl shadow-2xl overflow-hidden font-sans text-xs">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 h-12 border-b border-border-subtle space-x-3 bg-surface-base/60">
          <Search className="w-4 h-4 text-text-muted shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="Type a command or jump to system section..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-xs text-text-primary placeholder:text-text-muted font-mono focus:outline-none"
          />
          <kbd className="text-[10px] font-mono text-text-muted px-1.5 py-0.5 rounded border border-border-subtle bg-surface-subtle">
            ESC
          </kbd>
        </div>

        {/* Command List */}
        <div className="max-h-72 overflow-y-auto p-2 space-y-1">
          {filteredCommands.length === 0 ? (
            <div className="p-4 text-center text-text-muted font-mono text-xs">
              No system commands matching &quot;{query}&quot;
            </div>
          ) : (
            filteredCommands.map((cmd, idx) => (
              <button
                key={cmd.id}
                onClick={cmd.action}
                onMouseEnter={() => setSelectedIndex(idx)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors text-left ${
                  idx === selectedIndex
                    ? "bg-surface-subtle text-text-primary border border-border-strong/50"
                    : "text-text-secondary hover:text-text-primary border border-transparent"
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <div className="p-1 rounded bg-surface-base border border-border-subtle shrink-0">
                    {cmd.icon}
                  </div>
                  <span className="font-medium text-xs tracking-tight">{cmd.title}</span>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-mono text-text-muted uppercase">
                    {cmd.category}
                  </span>
                  {cmd.shortcut && (
                    <kbd className="text-[10px] font-mono text-text-muted px-1.5 py-0.5 rounded bg-surface-base border border-border-subtle">
                      {cmd.shortcut}
                    </kbd>
                  )}
                </div>
              </button>
            ))
          )}
        </div>

        {/* Footer info */}
        <div className="h-8 border-t border-border-subtle px-4 flex items-center justify-between bg-surface-base/40 text-[10px] font-mono text-text-muted">
          <span>Navigate with ↑ ↓ and Enter</span>
          <span>BlueprintOS Shell</span>
        </div>
      </div>
    </div>
  );
};
