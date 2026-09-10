import { describe, it, expect, beforeEach } from "vitest";
import { useCanvasStore } from "../../src/core/canvasStore";

describe("CanvasStore Global State", () => {
  beforeEach(() => {
    useCanvasStore.getState().resetZoom();
    useCanvasStore.getState().deselectAll();
  });

  it("updates viewport pan and zoom correctly", () => {
    const store = useCanvasStore.getState();
    store.setViewport({ x: 0, y: 0, zoom: 1 });
    expect(useCanvasStore.getState().viewport).toEqual({ x: 0, y: 0, zoom: 1 });

    store.panBy(150, -50);
    expect(useCanvasStore.getState().viewport).toEqual({ x: 150, y: -50, zoom: 1 });

    store.setViewport({ x: 200, y: 300, zoom: 1.5 });
    expect(useCanvasStore.getState().viewport).toEqual({ x: 200, y: 300, zoom: 1.5 });
  });

  it("toggles canvas layers smoothly", () => {
    const store = useCanvasStore.getState();
    store.setActiveLayer("architecture");
    expect(useCanvasStore.getState().activeLayer).toBe("architecture");

    store.setActiveLayer("flow");
    expect(useCanvasStore.getState().activeLayer).toBe("flow");

    store.setActiveLayer("architecture");
    expect(useCanvasStore.getState().activeLayer).toBe("architecture");
  });

  it("manages node selections and dragging", () => {
    const store = useCanvasStore.getState();
    store.addNode({
      id: "test-node-1",
      type: "service",
      layer: "architecture",
      position: { x: 100, y: 100 },
      size: { width: 200, height: 100 },
      title: "Test Service",
      data: {},
    });

    store.selectNode("test-node-1", false);
    expect(useCanvasStore.getState().selectedNodeIds.has("test-node-1")).toBe(true);

    store.moveSelectedNodes({ x: 24, y: 48 });
    const movedNode = useCanvasStore.getState().nodes["test-node-1"];
    expect(movedNode.position).toEqual({ x: 120, y: 144 });
  });

  it("updates node properties and data attributes", () => {
    const store = useCanvasStore.getState();
    store.addNode({
      id: "editable-node",
      type: "database",
      layer: "architecture",
      position: { x: 50, y: 50 },
      size: { width: 220, height: 160 },
      title: "Initial Title",
      subtitle: "Initial Subtitle",
      data: {
        tables: ["users"],
        port: "5432:5432",
      },
    });

    // Update top-level node fields
    store.updateNode("editable-node", {
      title: "Updated Title",
      subtitle: "PostgreSQL 16",
    });
    const updated = useCanvasStore.getState().nodes["editable-node"];
    expect(updated.title).toBe("Updated Title");
    expect(updated.subtitle).toBe("PostgreSQL 16");

    // Update node data fields
    store.updateNodeData("editable-node", {
      tables: ["users", "orders", "payments"],
      port: "5433:5432",
    });
    const dataUpdated = useCanvasStore.getState().nodes["editable-node"];
    expect(dataUpdated.data.tables).toEqual(["users", "orders", "payments"]);
    expect(dataUpdated.data.port).toBe("5433:5432");
  });
});
