import React, { useRef, useCallback, useState } from "react";
import { BaseNode, Point } from "../types/canvas";
import { useCanvasStore } from "../core/canvasStore";

interface CanvasNodeProps {
  node: BaseNode;
  isSelected: boolean;
}

export const CanvasNode: React.FC<CanvasNodeProps> = ({ node, isSelected }) => {
  const { selectNode, updateNodePosition, updateNode, updateNodeData } = useCanvasStore();
  const isDragging = useRef(false);
  const dragStartMouse = useRef<Point>({ x: 0, y: 0 });
  const dragStartNodePos = useRef<Point>({ x: 0, y: 0 });

  // Inline editing states
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [titleDraft, setTitleDraft] = useState(node.title);

  const [isEditingSubtitle, setIsEditingSubtitle] = useState(false);
  const [subtitleDraft, setSubtitleDraft] = useState(node.subtitle || "");

  const [isEditingPorts, setIsEditingPorts] = useState(false);
  const [portsDraft, setPortsDraft] = useState(
    Array.isArray(node.data?.ports) ? node.data.ports.join(", ") : (node.data?.port ? String(node.data.port) : "")
  );

  const [isEditingTables, setIsEditingTables] = useState(false);
  const [tablesDraft, setTablesDraft] = useState(
    Array.isArray(node.data?.tables)
      ? node.data.tables.map((t: any) => (typeof t === "string" ? t : t.name)).join(", ")
      : ""
  );

  const [isEditingUrl, setIsEditingUrl] = useState(false);
  const [urlDraft, setUrlDraft] = useState(node.data?.url || node.data?.path || "");

  const [isEditingTarget, setIsEditingTarget] = useState(false);
  const [targetDraft, setTargetDraft] = useState(node.data?.target || node.data?.selector || "");

  const getAccentColor = (type: string) => {
    switch (type) {
      case "service":
        return "var(--accent-service)";
      case "database":
        return "var(--accent-database)";
      case "cache":
        return "var(--accent-queue)";
      case "route":
        return "var(--accent-flow-route)";
      case "action":
        return "var(--accent-flow-action)";
      case "assert":
        return "var(--accent-flow-assert)";
      default:
        return "var(--accent-primary)";
    }
  };

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      selectNode(node.id, e.shiftKey || e.metaKey || e.ctrlKey);

      isDragging.current = true;
      dragStartMouse.current = { x: e.clientX, y: e.clientY };
      dragStartNodePos.current = { ...node.position };

      const handleWindowMouseMove = (moveEvent: MouseEvent) => {
        if (!isDragging.current) return;
        const currentZoom = useCanvasStore.getState().viewport.zoom;
        const dx = (moveEvent.clientX - dragStartMouse.current.x) / currentZoom;
        const dy = (moveEvent.clientY - dragStartMouse.current.y) / currentZoom;

        updateNodePosition(
          node.id,
          {
            x: dragStartNodePos.current.x + dx,
            y: dragStartNodePos.current.y + dy,
          },
          false
        );
      };

      const handleWindowMouseUp = () => {
        isDragging.current = false;
        // Snap to grid on drop
        const finalNode = useCanvasStore.getState().nodes[node.id];
        if (finalNode) {
          updateNodePosition(node.id, finalNode.position, true);
        }
        window.removeEventListener("mousemove", handleWindowMouseMove);
        window.removeEventListener("mouseup", handleWindowMouseUp);
      };

      window.addEventListener("mousemove", handleWindowMouseMove);
      window.addEventListener("mouseup", handleWindowMouseUp);
    },
    [node.id, node.position, selectNode, updateNodePosition]
  );

  // Commit Handlers
  const commitTitle = () => {
    setIsEditingTitle(false);
    if (titleDraft.trim() && titleDraft !== node.title) {
      updateNode(node.id, { title: titleDraft.trim() });
    }
  };

  const commitSubtitle = () => {
    setIsEditingSubtitle(false);
    if (subtitleDraft !== (node.subtitle || "")) {
      updateNode(node.id, { subtitle: subtitleDraft.trim() });
    }
  };

  const commitPorts = () => {
    setIsEditingPorts(false);
    const parsed = portsDraft
      .split(",")
      .map((p) => p.trim())
      .filter(Boolean);
    updateNodeData(node.id, { ports: parsed, port: parsed[0] || "" });
  };

  const commitTables = () => {
    setIsEditingTables(false);
    const parsed = tablesDraft
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    updateNodeData(node.id, { tables: parsed });
  };

  const commitUrl = () => {
    setIsEditingUrl(false);
    updateNodeData(node.id, { url: urlDraft.trim(), path: urlDraft.trim() });
  };

  const commitTarget = () => {
    setIsEditingTarget(false);
    updateNodeData(node.id, { target: targetDraft.trim(), selector: targetDraft.trim() });
  };

  const accentColor = getAccentColor(node.type);

  return (
    <div
      onMouseDown={handleMouseDown}
      className={`absolute rounded-md cursor-move transition-shadow duration-150 group ${
        isSelected
          ? "ring-2 ring-border-focus shadow-lg shadow-border-focus/20"
          : "hover:ring-1 hover:ring-border-strong shadow-md"
      }`}
      style={{
        left: `${node.position.x}px`,
        top: `${node.position.y}px`,
        width: `${node.size.width}px`,
        minHeight: `${node.size.height}px`,
        backgroundColor: "var(--surface-node)",
        border: "1px solid var(--border-subtle)",
      }}
    >
      {/* Node Header */}
      <div
        className="px-3 py-2 border-b border-border-subtle rounded-t-md flex items-center justify-between"
        style={{ backgroundColor: "var(--surface-node-header)" }}
      >
        <div className="flex items-center space-x-2 flex-1 min-w-0 pr-2">
          <div
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: accentColor }}
          />
          {isEditingTitle ? (
            <input
              type="text"
              autoFocus
              value={titleDraft}
              onChange={(e) => setTitleDraft(e.target.value)}
              onMouseDown={(e) => e.stopPropagation()}
              onBlur={commitTitle}
              onKeyDown={(e) => {
                if (e.key === "Enter") commitTitle();
                if (e.key === "Escape") {
                  setTitleDraft(node.title);
                  setIsEditingTitle(false);
                }
              }}
              className="bg-surface-subtle border border-border-focus rounded px-1.5 py-0.5 text-xs font-mono text-text-primary outline-none w-full"
            />
          ) : (
            <span
              onDoubleClick={(e) => {
                e.stopPropagation();
                setTitleDraft(node.title);
                setIsEditingTitle(true);
              }}
              title="Double click to edit title"
              className="text-node-title font-medium text-text-primary truncate cursor-text hover:underline"
            >
              {node.title}
            </span>
          )}
        </div>
        <span className="text-[10px] font-mono uppercase tracking-wider text-text-muted px-1.5 py-0.5 rounded bg-surface-subtle shrink-0">
          {node.type}
        </span>
      </div>

      {/* Node Subtitle / Meta */}
      <div className="px-3 pt-2 text-[11px] font-mono text-text-secondary">
        {isEditingSubtitle ? (
          <input
            type="text"
            autoFocus
            value={subtitleDraft}
            onChange={(e) => setSubtitleDraft(e.target.value)}
            onMouseDown={(e) => e.stopPropagation()}
            onBlur={commitSubtitle}
            onKeyDown={(e) => {
              if (e.key === "Enter") commitSubtitle();
              if (e.key === "Escape") {
                setSubtitleDraft(node.subtitle || "");
                setIsEditingSubtitle(false);
              }
            }}
            placeholder="Subtitle / tech stack"
            className="bg-surface-subtle border border-border-focus rounded px-1.5 py-0.5 text-[10px] font-mono text-text-primary outline-none w-full"
          />
        ) : (
          <div
            onDoubleClick={(e) => {
              e.stopPropagation();
              setSubtitleDraft(node.subtitle || "");
              setIsEditingSubtitle(true);
            }}
            title="Double click to edit subtitle"
            className="truncate cursor-text hover:text-text-primary"
          >
            {node.subtitle || <span className="text-text-muted italic">+ Add description</span>}
          </div>
        )}
      </div>

      {/* Node Body Data */}
      <div className="p-3 text-node-body space-y-2">
        {/* Ports Editor */}
        {(node.data.ports || node.data.port || node.type === "service") && (
          <div className="text-[11px] font-mono text-text-muted">
            <span className="text-text-secondary mr-1">Ports:</span>
            {isEditingPorts ? (
              <input
                type="text"
                autoFocus
                value={portsDraft}
                onChange={(e) => setPortsDraft(e.target.value)}
                onMouseDown={(e) => e.stopPropagation()}
                onBlur={commitPorts}
                onKeyDown={(e) => {
                  if (e.key === "Enter") commitPorts();
                  if (e.key === "Escape") setIsEditingPorts(false);
                }}
                placeholder="3000:3000, 8080:8080"
                className="bg-surface-subtle border border-border-focus rounded px-1.5 py-0.5 text-[10px] text-text-primary outline-none w-full mt-1"
              />
            ) : (
              <span
                onDoubleClick={(e) => {
                  e.stopPropagation();
                  setPortsDraft(
                    Array.isArray(node.data?.ports)
                      ? node.data.ports.join(", ")
                      : (node.data?.port ? String(node.data.port) : "")
                  );
                  setIsEditingPorts(true);
                }}
                title="Double click to edit ports"
                className="cursor-text"
              >
                {Array.isArray(node.data.ports) && node.data.ports.length > 0 ? (
                  node.data.ports.map((p: string, idx: number) => (
                    <span
                      key={idx}
                      className="inline-block bg-surface-subtle text-text-primary px-1.5 py-0.5 rounded text-[10px] mr-1 mb-0.5 hover:bg-surface-active"
                    >
                      {p}
                    </span>
                  ))
                ) : (
                  <span className="text-text-muted italic text-[10px]">None</span>
                )}
              </span>
            )}
          </div>
        )}

        {/* Database Tables Editor */}
        {(node.data.tables || node.type === "database") && (
          <div className="text-[11px] font-mono text-text-muted">
            <span className="text-text-secondary">Tables: </span>
            {isEditingTables ? (
              <input
                type="text"
                autoFocus
                value={tablesDraft}
                onChange={(e) => setTablesDraft(e.target.value)}
                onMouseDown={(e) => e.stopPropagation()}
                onBlur={commitTables}
                onKeyDown={(e) => {
                  if (e.key === "Enter") commitTables();
                  if (e.key === "Escape") setIsEditingTables(false);
                }}
                placeholder="users, orders, sessions"
                className="bg-surface-subtle border border-border-focus rounded px-1.5 py-0.5 text-[10px] text-accent-database outline-none w-full mt-1"
              />
            ) : (
              <span
                onDoubleClick={(e) => {
                  e.stopPropagation();
                  setTablesDraft(
                    Array.isArray(node.data?.tables)
                      ? node.data.tables
                          .map((t: any) => (typeof t === "string" ? t : t.name))
                          .join(", ")
                      : ""
                  );
                  setIsEditingTables(true);
                }}
                title="Double click to edit tables"
                className="text-accent-database cursor-text hover:underline"
              >
                {Array.isArray(node.data.tables) && node.data.tables.length > 0
                  ? node.data.tables
                      .map((t: any) => (typeof t === "string" ? t : t.name))
                      .join(", ")
                  : "None"}
              </span>
            )}
          </div>
        )}

        {/* Flow: Route / URL */}
        {(node.data.url || node.data.path || node.type === "route") && (
          <div className="text-[11px] font-mono text-accent-flow-route">
            {isEditingUrl ? (
              <input
                type="text"
                autoFocus
                value={urlDraft}
                onChange={(e) => setUrlDraft(e.target.value)}
                onMouseDown={(e) => e.stopPropagation()}
                onBlur={commitUrl}
                onKeyDown={(e) => {
                  if (e.key === "Enter") commitUrl();
                  if (e.key === "Escape") setIsEditingUrl(false);
                }}
                placeholder="/login or http://..."
                className="bg-surface-subtle border border-border-focus rounded px-1.5 py-0.5 text-[10px] text-accent-flow-route outline-none w-full"
              />
            ) : (
              <div
                onDoubleClick={(e) => {
                  e.stopPropagation();
                  setUrlDraft(node.data?.url || node.data?.path || "");
                  setIsEditingUrl(true);
                }}
                title="Double click to edit URL"
                className="truncate cursor-text hover:underline"
              >
                {node.data.url || node.data.path || "/"}
              </div>
            )}
          </div>
        )}

        {/* Flow: Target Selector */}
        {(node.data.target || node.data.selector || node.type === "action") && (
          <div className="text-[11px] font-mono bg-surface-subtle p-1.5 rounded text-text-secondary">
            {isEditingTarget ? (
              <input
                type="text"
                autoFocus
                value={targetDraft}
                onChange={(e) => setTargetDraft(e.target.value)}
                onMouseDown={(e) => e.stopPropagation()}
                onBlur={commitTarget}
                onKeyDown={(e) => {
                  if (e.key === "Enter") commitTarget();
                  if (e.key === "Escape") setIsEditingTarget(false);
                }}
                placeholder="button[type=submit]"
                className="bg-surface-base border border-border-focus rounded px-1.5 py-0.5 text-[10px] text-text-primary outline-none w-full"
              />
            ) : (
              <div
                onDoubleClick={(e) => {
                  e.stopPropagation();
                  setTargetDraft(node.data?.target || node.data?.selector || "");
                  setIsEditingTarget(true);
                }}
                title="Double click to edit target selector"
                className="truncate cursor-text hover:text-text-primary"
              >
                {node.data.target || node.data.selector || "selector..."}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Connection Sockets (Left: Target, Right: Source) */}
      <div
        className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border border-border-strong bg-surface-node hover:scale-125 hover:border-border-focus transition-transform cursor-crosshair"
        title="Input socket"
      />
      <div
        className="absolute -right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border border-border-strong bg-surface-node hover:scale-125 hover:border-border-focus transition-transform cursor-crosshair"
        title="Output socket"
      />
    </div>
  );
};
