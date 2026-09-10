import { Component, ErrorInfo, ReactNode } from "react";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("BlueprintOS Boundary Caught Unhandled Error:", error, errorInfo);
  }

  public handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen w-full bg-surface-base text-text-primary flex items-center justify-center p-6 select-none font-sans">
          <div className="max-w-md w-full rounded-2xl border border-accent-error/40 bg-surface-panel p-6 shadow-2xl space-y-4">
            <div className="w-10 h-10 rounded-xl bg-accent-error/10 border border-accent-error/30 flex items-center justify-center text-accent-error">
              <AlertTriangle className="w-5 h-5" />
            </div>

            <div className="space-y-1">
              <h2 className="text-base font-semibold tracking-tight text-text-primary">
                Application Runtime Error
              </h2>
              <p className="text-xs text-text-secondary leading-relaxed font-normal">
                An unexpected condition interrupted the canvas execution loop. Session state has been safely isolated.
              </p>
            </div>

            {this.state.error && (
              <div className="p-3 rounded-lg bg-surface-base border border-border-subtle font-mono text-[11px] text-accent-error overflow-auto max-h-28">
                {this.state.error.message}
              </div>
            )}

            <div className="pt-2 flex items-center space-x-3">
              <button
                onClick={this.handleReset}
                className="h-8 px-4 rounded-md bg-accent-primary hover:bg-accent-primary/90 text-white font-medium text-xs flex items-center space-x-1.5 transition-all shadow-sm"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reload Application</span>
              </button>
              <button
                onClick={() => {
                  this.setState({ hasError: false, error: null });
                  window.location.href = "/";
                }}
                className="h-8 px-3 rounded-md border border-border-strong hover:bg-surface-subtle text-text-secondary text-xs font-mono flex items-center space-x-1.5 transition-colors"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Return Home</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
