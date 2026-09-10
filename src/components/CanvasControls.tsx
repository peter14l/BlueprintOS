import React from "react";
import { useCanvasStore } from "../core/canvasStore";
import { MousePointer, Hand, ZoomIn, ZoomOut, Plus } from "lucide-react";

export const CanvasControls: React.FC = () => {
  const {
    viewport,
    interactionMode,
    setInteractionMode,
    zoomTo,
    resetZoom,
    activeLayer,
    addNode,
  } = useCanvasStore();

  const handleZoomIn = () => {
    zoomTo(1.25, { x: window.innerWidth / 2, y: window.innerHeight / 2 });
  };

  const handleZoomOut = () => {
    zoomTo(0.8, { x: window.innerWidth / 2, y: window.innerHeight / 2 });
  };

  const handleCreateNode = () => {
    const timestamp = Date.now();
    if (activeLayer === "architecture") {
      addNode({
        id: `node-${timestamp}`,
        type: "service",
        layer: "architecture",
        position: {
          x: (-viewport.x + window.innerWidth / 2 - 120) / viewport.zoom,
          y: (-viewport.y + window.innerHeight / 2 - 80) / viewport.zoom,
        },
        size: { width: 260, height: 160 },
        title: "new-service",
        subtitle: "Node.js Service",
        data: {
          ports: ["8080:8080"],
          env: ["NODE_ENV=production"],
        },
      });
    } else {
      addNode({
        id: `flow-${timestamp}`,
        type: "action",
        layer: "flow",
        position: {
          x: (-viewport.x + window.innerWidth / 2 - 120) / viewport.zoom,
          y: (-viewport.y + window.innerHeight / 2 - 80) / viewport.zoom,
        },
        size: { width: 260, height: 140 },
        title: "User Action",
        subtitle: "Click Target",
        data: {
          target: "button.submit",
        },
      });
    }
  };

  return (
    <div className="absolute bottom-6 left-6 flex items-center space-x-2 z-40">
      {/* Tool Selector */}
      <div className="bg-surface-panel/90 backdrop-blur-md border border-border-subtle rounded-lg p-1 flex items-center space-x-1 shadow-xl">
        <button
          onClick={() => setInteractionMode("select")}
          title="Select Mode (V)"
          className={`p-1.5 rounded transition-colors ${
            interactionMode === "select"
              ? "bg-surface-subtle text-accent-primary border border-border-strong/40"
              : "text-text-muted hover:text-text-primary"
          }`}
        >
          <MousePointer className="w-4 h-4" />
        </button>

        <button
          onClick={() => setInteractionMode("pan")}
          title="Pan Mode (Space / Hand)"
          className={`p-1.5 rounded transition-colors ${
            interactionMode === "pan"
              ? "bg-surface-subtle text-accent-primary border border-border-strong/40"
              : "text-text-muted hover:text-text-primary"
          }`}
        >
          <Hand className="w-4 h-4" />
        </button>

        <div className="h-4 w-[1px] bg-border-subtle mx-1" />

        <button
          onClick={handleCreateNode}
          title="Add Node"
          className="p-1.5 rounded text-text-primary hover:bg-surface-subtle transition-colors flex items-center space-x-1"
        >
          <Plus className="w-4 h-4 text-accent-primary" />
          <span className="text-xs font-mono font-medium pr-1">Node</span>
        </button>
      </div>

      {/* Zoom Controls & Percentage Badge */}
      <div className="bg-surface-panel/90 backdrop-blur-md border border-border-subtle rounded-lg p-1 flex items-center space-x-1 shadow-xl">
        <button
          onClick={handleZoomOut}
          title="Zoom Out"
          className="p-1.5 rounded text-text-muted hover:text-text-primary hover:bg-surface-subtle transition-colors"
        >
          <ZoomOut className="w-4 h-4" />
        </button>

        <button
          onClick={resetZoom}
          title="Reset Zoom (Cmd/Ctrl + 0)"
          className="px-2 py-1 text-mono-zoom font-mono text-text-secondary hover:text-text-primary transition-colors min-w-[50px] text-center"
        >
          {Math.round(viewport.zoom * 100)}%
        </button>

        <button
          onClick={handleZoomIn}
          title="Zoom In"
          className="p-1.5 rounded text-text-muted hover:text-text-primary hover:bg-surface-subtle transition-colors"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
