import React, { useState, useEffect } from "react";
import { useCanvasStore } from "../core/canvasStore";
import { X, Plus, Trash2, Sliders, Check } from "lucide-react";

export const NodeInspector: React.FC = () => {
  const { selectedNodeIds, nodes, updateNode, updateNodeData, deselectAll } = useCanvasStore();

  const selectedId = Array.from(selectedNodeIds)[0];
  const node = selectedId ? nodes[selectedId] : null;

  // Local edit states
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [portsStr, setPortsStr] = useState("");
  const [tablesStr, setTablesStr] = useState("");
  const [urlStr, setUrlStr] = useState("");
  const [targetStr, setTargetStr] = useState("");
  const [envPairs, setEnvPairs] = useState<string[]>([]);
  const [assertionsStr, setAssertionsStr] = useState("");

  useEffect(() => {
    if (!node) return;
    setTitle(node.title || "");
    setSubtitle(node.subtitle || "");

    const ports = node.data?.ports;
    setPortsStr(Array.isArray(ports) ? ports.join(", ") : (node.data?.port ? String(node.data.port) : ""));

    const tables = node.data?.tables;
    if (Array.isArray(tables)) {
      setTablesStr(tables.map((t: any) => (typeof t === "string" ? t : t.name)).join(", "));
    } else {
      setTablesStr("");
    }

    setUrlStr(node.data?.url || node.data?.path || "");
    setTargetStr(node.data?.target || node.data?.selector || "");

    if (Array.isArray(node.data?.env)) {
      setEnvPairs(node.data.env);
    } else if (node.data?.environment && typeof node.data.environment === "object") {
      setEnvPairs(Object.entries(node.data.environment).map(([k, v]) => `${k}=${v}`));
    } else {
      setEnvPairs([]);
    }

    const assertions = node.data?.assertions;
    setAssertionsStr(Array.isArray(assertions) ? assertions.join(", ") : "");
  }, [node?.id, node?.title, node?.subtitle, node?.data]);

  if (!node) return null;

  const handleTitleBlur = () => {
    if (title.trim() && title !== node.title) {
      updateNode(node.id, { title: title.trim() });
    }
  };

  const handleSubtitleBlur = () => {
    if (subtitle !== (node.subtitle || "")) {
      updateNode(node.id, { subtitle: subtitle.trim() });
    }
  };

  const handlePortsBlur = () => {
    const ports = portsStr
      .split(",")
      .map((p) => p.trim())
      .filter(Boolean);
    updateNodeData(node.id, { ports, port: ports[0] || "" });
  };

  const handleTablesBlur = () => {
    const tables = tablesStr
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    updateNodeData(node.id, { tables });
  };

  const handleUrlBlur = () => {
    updateNodeData(node.id, { url: urlStr.trim(), path: urlStr.trim() });
  };

  const handleTargetBlur = () => {
    updateNodeData(node.id, { target: targetStr.trim(), selector: targetStr.trim() });
  };

  const handleEnvChange = (index: number, val: string) => {
    const updated = [...envPairs];
    updated[index] = val;
    setEnvPairs(updated);
  };

  const handleEnvBlur = () => {
    const valid = envPairs.map((p) => p.trim()).filter(Boolean);
    const envObj: Record<string, string> = {};
    valid.forEach((pair) => {
      const idx = pair.indexOf("=");
      if (idx > -1) {
        envObj[pair.slice(0, idx).trim()] = pair.slice(idx + 1).trim();
      }
    });
    updateNodeData(node.id, { env: valid, environment: envObj });
  };

  const addEnvPair = () => {
    setEnvPairs([...envPairs, "KEY=value"]);
  };

  const removeEnvPair = (index: number) => {
    const updated = envPairs.filter((_, i) => i !== index);
    setEnvPairs(updated);
    const valid = updated.map((p) => p.trim()).filter(Boolean);
    const envObj: Record<string, string> = {};
    valid.forEach((pair) => {
      const idx = pair.indexOf("=");
      if (idx > -1) {
        envObj[pair.slice(0, idx).trim()] = pair.slice(idx + 1).trim();
      }
    });
    updateNodeData(node.id, { env: valid, environment: envObj });
  };

  const handleAssertionsBlur = () => {
    const list = assertionsStr
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    updateNodeData(node.id, { assertions: list });
  };

  return (
    <div
      onMouseDown={(e) => e.stopPropagation()}
      className="absolute top-16 right-4 w-80 max-h-[calc(100vh-5rem)] overflow-y-auto bg-surface-overlay/95 backdrop-blur-md border border-border-strong rounded-lg shadow-2xl z-20 flex flex-col font-sans animate-in fade-in slide-in-from-right-2 duration-150"
    >
      {/* Inspector Header */}
      <div className="px-4 py-3 border-b border-border-subtle flex items-center justify-between bg-surface-subtle/50">
        <div className="flex items-center space-x-2">
          <Sliders className="w-3.5 h-3.5 text-accent-primary" />
          <span className="text-xs font-semibold text-text-primary uppercase tracking-wider">
            Properties Inspector
          </span>
        </div>
        <button
          onClick={deselectAll}
          className="p-1 rounded text-text-muted hover:text-text-primary hover:bg-surface-active transition-colors"
          title="Close Inspector"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Content Form */}
      <div className="p-4 space-y-3.5 text-xs">
        {/* Node ID & Type Badges */}
        <div className="flex items-center justify-between text-[11px] font-mono">
          <span className="text-text-muted">ID: {node.id}</span>
          <span className="px-2 py-0.5 rounded bg-surface-node border border-border-subtle uppercase text-accent-primary font-semibold text-[10px]">
            {node.type} ({node.layer})
          </span>
        </div>

        {/* Title */}
        <div>
          <label className="block text-text-secondary font-medium mb-1">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={handleTitleBlur}
            onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()}
            className="w-full bg-surface-subtle border border-border-subtle rounded px-2.5 py-1.5 text-text-primary focus:outline-none focus:border-border-focus font-mono"
            placeholder="Node title"
          />
        </div>

        {/* Subtitle */}
        <div>
          <label className="block text-text-secondary font-medium mb-1">Subtitle / Description</label>
          <input
            type="text"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            onBlur={handleSubtitleBlur}
            onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()}
            className="w-full bg-surface-subtle border border-border-subtle rounded px-2.5 py-1.5 text-text-primary focus:outline-none focus:border-border-focus font-mono text-[11px]"
            placeholder="Description, version, etc."
          />
        </div>

        {/* Architecture: Ports */}
        {node.layer === "architecture" && (
          <div>
            <label className="block text-text-secondary font-medium mb-1">
              Ports <span className="text-text-muted font-normal">(comma-separated)</span>
            </label>
            <input
              type="text"
              value={portsStr}
              onChange={(e) => setPortsStr(e.target.value)}
              onBlur={handlePortsBlur}
              onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()}
              className="w-full bg-surface-subtle border border-border-subtle rounded px-2.5 py-1.5 text-text-primary focus:outline-none focus:border-border-focus font-mono text-[11px]"
              placeholder="3000:3000, 8080:8080"
            />
          </div>
        )}

        {/* Architecture: Database Tables */}
        {node.type === "database" && (
          <div>
            <label className="block text-text-secondary font-medium mb-1">
              Tables <span className="text-text-muted font-normal">(comma-separated)</span>
            </label>
            <input
              type="text"
              value={tablesStr}
              onChange={(e) => setTablesStr(e.target.value)}
              onBlur={handleTablesBlur}
              onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()}
              className="w-full bg-surface-subtle border border-border-subtle rounded px-2.5 py-1.5 text-accent-database focus:outline-none focus:border-border-focus font-mono text-[11px]"
              placeholder="users, orders, sessions"
            />
          </div>
        )}

        {/* Flow: Route / URL */}
        {(node.type === "route" || node.data?.url || node.data?.path) && (
          <div>
            <label className="block text-text-secondary font-medium mb-1">Path / URL</label>
            <input
              type="text"
              value={urlStr}
              onChange={(e) => setUrlStr(e.target.value)}
              onBlur={handleUrlBlur}
              onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()}
              className="w-full bg-surface-subtle border border-border-subtle rounded px-2.5 py-1.5 text-accent-flow-route focus:outline-none focus:border-border-focus font-mono text-[11px]"
              placeholder="/login or http://localhost:3000/login"
            />
          </div>
        )}

        {/* Flow: Action Target / Selector */}
        {(node.type === "action" || node.data?.target || node.data?.selector) && (
          <div>
            <label className="block text-text-secondary font-medium mb-1">Target Selector</label>
            <input
              type="text"
              value={targetStr}
              onChange={(e) => setTargetStr(e.target.value)}
              onBlur={handleTargetBlur}
              onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()}
              className="w-full bg-surface-subtle border border-border-subtle rounded px-2.5 py-1.5 text-text-primary focus:outline-none focus:border-border-focus font-mono text-[11px]"
              placeholder="button[type=submit], #email"
            />
          </div>
        )}

        {/* Flow: Assertions */}
        {node.layer === "flow" && (
          <div>
            <label className="block text-text-secondary font-medium mb-1">
              Assertions <span className="text-text-muted font-normal">(comma-separated)</span>
            </label>
            <input
              type="text"
              value={assertionsStr}
              onChange={(e) => setAssertionsStr(e.target.value)}
              onBlur={handleAssertionsBlur}
              onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()}
              className="w-full bg-surface-subtle border border-border-subtle rounded px-2.5 py-1.5 text-text-primary focus:outline-none focus:border-border-focus font-mono text-[11px]"
              placeholder="status: 200, hasTitle: Dashboard"
            />
          </div>
        )}

        {/* Architecture: Environment Variables */}
        {node.layer === "architecture" && (
          <div className="pt-1">
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-text-secondary font-medium">Environment Variables</label>
              <button
                onClick={addEnvPair}
                className="flex items-center space-x-1 text-[10px] text-accent-primary hover:underline"
              >
                <Plus className="w-3 h-3" />
                <span>Add Var</span>
              </button>
            </div>
            <div className="space-y-1.5 max-h-36 overflow-y-auto pr-0.5">
              {envPairs.map((pair, idx) => (
                <div key={idx} className="flex items-center space-x-1">
                  <input
                    type="text"
                    value={pair}
                    onChange={(e) => handleEnvChange(idx, e.target.value)}
                    onBlur={handleEnvBlur}
                    className="flex-1 bg-surface-subtle border border-border-subtle rounded px-2 py-1 text-text-primary font-mono text-[10px] focus:outline-none focus:border-border-focus"
                    placeholder="VAR_NAME=value"
                  />
                  <button
                    onClick={() => removeEnvPair(idx)}
                    className="p-1 text-text-muted hover:text-accent-flow-assert rounded"
                    title="Remove"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}
              {envPairs.length === 0 && (
                <div className="text-[11px] text-text-muted italic py-1">No env vars defined</div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="px-4 py-2.5 border-t border-border-subtle bg-surface-subtle/30 text-[10px] font-mono text-text-muted flex items-center justify-between">
        <span>Changes sync to codegen live</span>
        <Check className="w-3 h-3 text-accent-primary" />
      </div>
    </div>
  );
};