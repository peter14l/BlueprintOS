import { useEffect } from "react";
import { useCanvasStore } from "../core/canvasStore";

export function useCanvasHotkeys() {
  const {
    setIsSpacePressed,
    setInteractionMode,
    deleteSelected,
    deselectAll,
    resetZoom,
    setActiveLayer,
    activeLayer,
    toggleGridSnap,
  } = useCanvasStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore hotkeys when typing in input, textarea, or contentEditable
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }

      // Spacebar for Pan mode
      if (e.code === "Space" && !e.repeat) {
        setIsSpacePressed(true);
      }

      // V: Select Mode
      if (e.key.toLowerCase() === "v" && !e.metaKey && !e.ctrlKey) {
        setInteractionMode("select");
      }

      // C: Connect Mode
      if (e.key.toLowerCase() === "c" && !e.metaKey && !e.ctrlKey) {
        setInteractionMode("connect");
      }

      // Delete or Backspace: Remove selected
      if (e.key === "Delete" || e.key === "Backspace") {
        deleteSelected();
      }

      // Escape: Deselect all
      if (e.key === "Escape") {
        deselectAll();
      }

      // 0 with Ctrl/Cmd: Reset zoom
      if ((e.metaKey || e.ctrlKey) && e.key === "0") {
        e.preventDefault();
        resetZoom();
      }

      // Tab: Switch layer between Architecture and Flow
      if (e.key === "Tab" && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        setActiveLayer(activeLayer === "architecture" ? "flow" : "architecture");
      }

      // G: Toggle Grid Snap
      if (e.key.toLowerCase() === "g" && !e.metaKey && !e.ctrlKey) {
        toggleGridSnap();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        setIsSpacePressed(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [
    setIsSpacePressed,
    setInteractionMode,
    deleteSelected,
    deselectAll,
    resetZoom,
    setActiveLayer,
    activeLayer,
    toggleGridSnap,
  ]);
}
