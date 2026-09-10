import React, { useState } from "react";
import { useCanvasStore } from "../core/canvasStore";
import { generateDockerCompose } from "../codegen/dockerComposeGenerator";
import { generateDatabaseSQL } from "../codegen/supabaseSqlGenerator";
import { generatePlaywrightTest } from "../codegen/playwrightGenerator";
import { ArchitectureNode, ArchitectureEdge, FlowNode, FlowEdge } from "../types/blueprint";
import { Code, Copy, Check, X, FileDown } from "lucide-react";

interface CodeDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CodeDrawer: React.FC<CodeDrawerProps> = ({ isOpen, onClose }) => {
  const { nodes, edges } = useCanvasStore();
  const [selectedTarget, setSelectedTarget] = useState<"docker" | "sql" | "playwright">("docker");
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  // Convert store nodes to architecture & flow nodes
  const archNodes: ArchitectureNode[] = Object.values(nodes)
    .filter((n) => n.layer === "architecture")
    .map((n) => ({
      id: n.id,
      type: n.type as any,
      name: n.title,
      position: n.position,
      data: n.data as any,
    }));

  const archEdges: ArchitectureEdge[] = Object.values(edges)
    .filter((e) => e.layer === "architecture")
    .map((e) => ({
      id: e.id,
      source: e.sourceNodeId,
      target: e.targetNodeId,
      type: "dependency",
    }));

  const flowNodes: FlowNode[] = Object.values(nodes)
    .filter((n) => n.layer === "flow")
    .map((n) => ({
      id: n.id,
      type: n.type as any,
      title: n.title,
      position: n.position,
      data: n.data as any,
    }));

  const flowEdges: FlowEdge[] = Object.values(edges)
    .filter((e) => e.layer === "flow")
    .map((e) => ({
      id: e.id,
      source: e.sourceNodeId,
      target: e.targetNodeId,
    }));

  let generatedContent = "";
  let filename = "";

  if (selectedTarget === "docker") {
    generatedContent = generateDockerCompose(archNodes, archEdges);
    filename = "docker-compose.yml";
  } else if (selectedTarget === "sql") {
    generatedContent = generateDatabaseSQL(archNodes);
    filename = "schema.sql";
  } else if (selectedTarget === "playwright") {
    generatedContent = generatePlaywrightTest(flowNodes, flowEdges);
    filename = "flow.spec.ts";
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(generatedContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([generatedContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <aside className="absolute top-12 right-0 bottom-0 w-full sm:w-[480px] bg-surface-panel border-l border-border-strong z-40 flex flex-col shadow-2xl animate-in slide-in-from-right duration-200">
      {/* Header */}
      <div className="h-12 border-b border-border-subtle px-4 flex items-center justify-between bg-surface-base/50">
        <div className="flex items-center space-x-2">
          <Code className="w-4 h-4 text-accent-primary" />
          <span className="text-xs font-mono font-semibold text-text-primary">
            Compiled Output
          </span>
          <span className="text-[10px] font-mono text-text-muted px-1.5 py-0.5 rounded bg-surface-subtle border border-border-subtle">
            {filename}
          </span>
        </div>

        <button
          onClick={onClose}
          className="text-text-muted hover:text-text-primary transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Target Selector Tabs */}
      <div className="px-4 py-2 border-b border-border-subtle flex items-center space-x-2 bg-surface-panel">
        <button
          onClick={() => setSelectedTarget("docker")}
          className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${
            selectedTarget === "docker"
              ? "bg-surface-subtle text-accent-service border border-border-strong font-medium"
              : "text-text-muted hover:text-text-primary"
          }`}
        >
          docker-compose.yml
        </button>
        <button
          onClick={() => setSelectedTarget("sql")}
          className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${
            selectedTarget === "sql"
              ? "bg-surface-subtle text-accent-database border border-border-strong font-medium"
              : "text-text-muted hover:text-text-primary"
          }`}
        >
          Postgres DDL
        </button>
        <button
          onClick={() => setSelectedTarget("playwright")}
          className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${
            selectedTarget === "playwright"
              ? "bg-surface-subtle text-accent-flow-route border border-border-strong font-medium"
              : "text-text-muted hover:text-text-primary"
          }`}
        >
          Playwright Spec
        </button>
      </div>

      {/* Code Viewer Body */}
      <div className="flex-1 overflow-auto p-4 bg-surface-base font-mono text-xs text-text-secondary leading-relaxed select-text">
        <pre className="whitespace-pre">{generatedContent}</pre>
      </div>

      {/* Footer Controls */}
      <div className="h-12 border-t border-border-subtle px-4 flex items-center justify-between bg-surface-panel text-xs font-mono">
        <div className="text-text-muted">
          <span>{generatedContent.split("\n").length} lines</span>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleCopy}
            className="h-8 px-3 rounded-md bg-surface-subtle hover:bg-surface-subtle/80 text-text-primary border border-border-subtle flex items-center space-x-1.5 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-accent-database" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
          <button
            onClick={handleDownload}
            className="h-8 px-3 rounded-md bg-accent-primary hover:bg-accent-primary/90 text-white flex items-center space-x-1.5 transition-colors"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>Export</span>
          </button>
        </div>
      </div>
    </aside>
  );
};
