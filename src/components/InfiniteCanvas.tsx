import React, { useRef, useCallback, useState } from "react";
import { useCanvasStore } from "../core/canvasStore";
import { screenToWorld, GRID_SIZE } from "../core/coordinates";
import { Point } from "../types/canvas";
import { useCanvasHotkeys } from "../hooks/useCanvasHotkeys";
import { CanvasHeader } from "./CanvasHeader";
import { CanvasControls } from "./CanvasControls";
import { CanvasNode } from "./CanvasNode";
import { CodeDrawer } from "./CodeDrawer";
import { NodeInspector } from "./NodeInspector";

interface InfiniteCanvasProps {
  onBackToLanding: () => void;
  isDarkTheme: boolean;
  onToggleTheme: () => void;
}

export const InfiniteCanvas: React.FC<InfiniteCanvasProps> = ({
  onBackToLanding,
  isDarkTheme,
  onToggleTheme,
}) => {
  useCanvasHotkeys();

  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingCanvas = useRef(false);
  const lastMousePos = useRef<Point>({ x: 0, y: 0 });

  const [isCodeDrawerOpen, setIsCodeDrawerOpen] = useState(false);

  const {
    viewport,
    panBy,
    zoomTo,
    isSpacePressed,
    interactionMode,
    activeLayer,
    nodes,
    selectedNodeIds,
    selectionBox,
    startSelectionBox,
    updateSelectionBox,
    endSelectionBox,
    deselectAll,
  } = useCanvasStore();

  const isPanningMode = isSpacePressed || interactionMode === "pan";

  // Handle Wheel: Pan or Zoom
  const handleWheel = useCallback(
    (e: React.WheelEvent) => {
      e.preventDefault();
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const cursorScreen: Point = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };

      if (e.ctrlKey || e.metaKey) {
        const zoomDelta = -e.deltaY * 0.0025;
        const factor = Math.exp(zoomDelta);
        zoomTo(factor, cursorScreen);
      } else {
        panBy(-e.deltaX, -e.deltaY);
      }
    },
    [panBy, zoomTo]
  );

  // Mouse Down
  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (e.button === 1 || isPanningMode) {
        isDraggingCanvas.current = true;
        lastMousePos.current = { x: e.clientX, y: e.clientY };
        return;
      }

      if (e.button === 0 && e.target === containerRef.current) {
        if (!e.shiftKey && !e.metaKey && !e.ctrlKey) {
          deselectAll();
        }

        if (containerRef.current) {
          const rect = containerRef.current.getBoundingClientRect();
          const screenPt = { x: e.clientX - rect.left, y: e.clientY - rect.top };
          const worldPt = screenToWorld(screenPt, viewport);
          startSelectionBox(worldPt);
        }
      }
    },
    [isPanningMode, viewport, deselectAll, startSelectionBox]
  );

  // Mouse Move
  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (isDraggingCanvas.current) {
        const dx = e.clientX - lastMousePos.current.x;
        const dy = e.clientY - lastMousePos.current.y;
        lastMousePos.current = { x: e.clientX, y: e.clientY };
        panBy(dx, dy);
        return;
      }

      if (selectionBox && selectionBox.active && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const screenPt = { x: e.clientX - rect.left, y: e.clientY - rect.top };
        const worldPt = screenToWorld(screenPt, viewport);
        updateSelectionBox(worldPt);
      }
    },
    [panBy, selectionBox, viewport, updateSelectionBox]
  );

  // Mouse Up
  const handleMouseUp = useCallback(() => {
    isDraggingCanvas.current = false;
    if (selectionBox && selectionBox.active) {
      endSelectionBox();
    }
  }, [selectionBox, endSelectionBox]);

  const visibleNodes = Object.values(nodes).filter((n) => n.layer === activeLayer);

  return (
    <div
      ref={containerRef}
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      className={`fixed inset-0 select-none overflow-hidden bg-surface-base ${
        isPanningMode ? "cursor-grab active:cursor-grabbing" : "cursor-default"
      }`}
    >
      {/* Top Header */}
      <CanvasHeader
        onBackToLanding={onBackToLanding}
        onToggleCodeDrawer={() => setIsCodeDrawerOpen((prev) => !prev)}
        isCodeDrawerOpen={isCodeDrawerOpen}
        isDarkTheme={isDarkTheme}
        onToggleTheme={onToggleTheme}
      />

      {/* Infinite Grid Dots Canvas Layer */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundPosition: `${viewport.x}px ${viewport.y}px`,
          backgroundSize: `${GRID_SIZE * viewport.zoom}px ${GRID_SIZE * viewport.zoom}px`,
          backgroundImage: `radial-gradient(var(--border-subtle) 1.5px, transparent 1.5px)`,
        }}
      />

      {/* Coordinate Origin Crosshair */}
      <div
        className="absolute pointer-events-none z-0"
        style={{
          left: `${viewport.x}px`,
          top: `${viewport.y}px`,
        }}
      >
        <div className="w-4 h-[1px] bg-border-strong -translate-x-2" />
        <div className="h-4 w-[1px] bg-border-strong -translate-y-2" />
      </div>

      {/* Viewport Transform Container */}
      <div
        className="absolute origin-top-left will-change-transform"
        style={{
          transform: `translate3d(${viewport.x}px, ${viewport.y}px, 0) scale(${viewport.zoom})`,
        }}
      >
        {/* Render Active Layer Nodes */}
        {visibleNodes.map((node) => (
          <CanvasNode
            key={node.id}
            node={node}
            isSelected={selectedNodeIds.has(node.id)}
          />
        ))}

        {/* Marquee Selection Box */}
        {selectionBox && selectionBox.active && (
          <div
            className="absolute border border-accent-primary bg-accent-primary/10 pointer-events-none rounded-sm"
            style={{
              left: `${Math.min(selectionBox.start.x, selectionBox.current.x)}px`,
              top: `${Math.min(selectionBox.start.y, selectionBox.current.y)}px`,
              width: `${Math.abs(selectionBox.current.x - selectionBox.start.x)}px`,
              height: `${Math.abs(selectionBox.current.y - selectionBox.start.y)}px`,
            }}
          />
        )}
      </div>

      {/* Bottom Floating Controls */}
      <CanvasControls />

      {/* Selected Node Properties Inspector */}
      <NodeInspector />

      {/* Code Compilation Output Drawer */}
      <CodeDrawer
        isOpen={isCodeDrawerOpen}
        onClose={() => setIsCodeDrawerOpen(false)}
      />
    </div>
  );
};
