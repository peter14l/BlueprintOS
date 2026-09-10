import { create } from "zustand";
import { Point, Rect, Viewport, CanvasLayer, InteractionMode, BaseNode, EdgeConnection } from "../types/canvas";
import { calculateZoom, snapToGrid, normalizeRect } from "./coordinates";
import { SpatialGrid } from "./spatial";

export interface CanvasState {
  // Viewport state
  viewport: Viewport;
  activeLayer: CanvasLayer;
  interactionMode: InteractionMode;
  isPanning: boolean;
  isSpacePressed: boolean;
  gridSnapEnabled: boolean;

  // Nodes & Selection
  nodes: Record<string, BaseNode>;
  edges: Record<string, EdgeConnection>;
  selectedNodeIds: Set<string>;
  selectedEdgeIds: Set<string>;

  // Selection box (for dragging marquee selection)
  selectionBox: {
    active: boolean;
    start: Point;
    current: Point;
  } | null;

  // Spatial Index
  spatialGrid: SpatialGrid<{ id: string; rect: Rect }>;

  // Actions
  setViewport: (viewport: Partial<Viewport>) => void;
  panBy: (dx: number, dy: number) => void;
  zoomTo: (factor: number, anchorScreen: Point) => void;
  resetZoom: () => void;
  setActiveLayer: (layer: CanvasLayer) => void;
  setInteractionMode: (mode: InteractionMode) => void;
  setIsSpacePressed: (pressed: boolean) => void;
  setIsPanning: (panning: boolean) => void;
  toggleGridSnap: () => void;

  // Selection Actions
  selectNode: (id: string, multiSelect?: boolean) => void;
  deselectAll: () => void;
  startSelectionBox: (worldPoint: Point) => void;
  updateSelectionBox: (worldPoint: Point) => void;
  endSelectionBox: () => void;

  // Node Manipulation Actions
  addNode: (node: BaseNode) => void;
  updateNode: (id: string, updates: Partial<BaseNode>) => void;
  updateNodeData: (id: string, dataUpdates: Record<string, any>) => void;
  updateNodePosition: (id: string, position: Point, snap?: boolean) => void;
  moveSelectedNodes: (delta: Point, snap?: boolean) => void;
  deleteSelected: () => void;
}

const initialSpatial = new SpatialGrid<{ id: string; rect: Rect }>(256);

// Initial Demo Nodes for immediate testing
const defaultNodes: Record<string, BaseNode> = {
  "arch-api": {
    id: "arch-api",
    type: "service",
    layer: "architecture",
    position: { x: 120, y: 168 },
    size: { width: 280, height: 180 },
    title: "api-gateway",
    subtitle: "Node.js / Express :3000",
    data: {
      ports: ["3000:3000"],
      env: ["PORT=3000", "DATABASE_URL=postgres://...", "REDIS_HOST=cache"],
    },
  },
  "arch-db": {
    id: "arch-db",
    type: "database",
    layer: "architecture",
    position: { x: 504, y: 168 },
    size: { width: 260, height: 200 },
    title: "postgres-primary",
    subtitle: "PostgreSQL 16",
    data: {
      tables: ["users", "orders", "sessions"],
      port: "5432:5432",
    },
  },
  "arch-cache": {
    id: "arch-cache",
    type: "cache",
    layer: "architecture",
    position: { x: 504, y: 432 },
    size: { width: 260, height: 140 },
    title: "redis-cache",
    subtitle: "Redis 7 Alpine",
    data: {
      port: "6379:6379",
      maxmemory: "256mb",
    },
  },
  "flow-route-home": {
    id: "flow-route-home",
    type: "route",
    layer: "flow",
    position: { x: 120, y: 168 },
    size: { width: 280, height: 140 },
    title: "Page /login",
    subtitle: "Initial Route",
    data: {
      url: "http://localhost:3000/login",
      assertions: ["hasTitle: Login", "status: 200"],
    },
  },
  "flow-action-submit": {
    id: "flow-action-submit",
    type: "action",
    layer: "flow",
    position: { x: 504, y: 168 },
    size: { width: 280, height: 160 },
    title: "Submit LoginForm",
    subtitle: "Click [data-testid=submit-btn]",
    data: {
      target: "button[type=submit]",
      inputs: [{ name: "email", value: "test@example.com" }],
    },
  },
};

// Seed spatial grid with default nodes
Object.values(defaultNodes).forEach((n) => {
  initialSpatial.insert({
    id: n.id,
    rect: { x: n.position.x, y: n.position.y, width: n.size.width, height: n.size.height },
  });
});

export const useCanvasStore = create<CanvasState>((set, get) => ({
  viewport: { x: 100, y: 80, zoom: 1.0 },
  activeLayer: "architecture",
  interactionMode: "select",
  isPanning: false,
  isSpacePressed: false,
  gridSnapEnabled: true,

  nodes: defaultNodes,
  edges: {},
  selectedNodeIds: new Set(["arch-api"]),
  selectedEdgeIds: new Set(),

  selectionBox: null,
  spatialGrid: initialSpatial,

  setViewport: (next) =>
    set((state) => ({
      viewport: { ...state.viewport, ...next },
    })),

  panBy: (dx, dy) =>
    set((state) => ({
      viewport: {
        ...state.viewport,
        x: state.viewport.x + dx,
        y: state.viewport.y + dy,
      },
    })),

  zoomTo: (factor, anchorScreen) =>
    set((state) => ({
      viewport: calculateZoom(state.viewport, factor, anchorScreen),
    })),

  resetZoom: () =>
    set((state) => ({
      viewport: { ...state.viewport, zoom: 1.0 },
    })),

  setActiveLayer: (layer) =>
    set({
      activeLayer: layer,
      selectedNodeIds: new Set(),
      selectedEdgeIds: new Set(),
    }),

  setInteractionMode: (mode) =>
    set({
      interactionMode: mode,
    }),

  setIsSpacePressed: (pressed) =>
    set({
      isSpacePressed: pressed,
    }),

  setIsPanning: (panning) =>
    set({
      isPanning: panning,
    }),

  toggleGridSnap: () =>
    set((state) => ({
      gridSnapEnabled: !state.gridSnapEnabled,
    })),

  selectNode: (id, multiSelect = false) =>
    set((state) => {
      const next = new Set(multiSelect ? state.selectedNodeIds : []);
      if (multiSelect && next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return { selectedNodeIds: next };
    }),

  deselectAll: () =>
    set({
      selectedNodeIds: new Set(),
      selectedEdgeIds: new Set(),
    }),

  startSelectionBox: (worldPoint) =>
    set({
      selectionBox: {
        active: true,
        start: worldPoint,
        current: worldPoint,
      },
    }),

  updateSelectionBox: (worldPoint) => {
    const { selectionBox, spatialGrid, activeLayer, nodes } = get();
    if (!selectionBox || !selectionBox.active) return;

    const queryRect = normalizeRect(selectionBox.start, worldPoint);
    const spatialHits = spatialGrid.query(queryRect);

    // Filter nodes by current layer
    const hitsInCurrentLayer = spatialHits
      .filter((hit) => {
        const node = nodes[hit.id];
        return node && node.layer === activeLayer;
      })
      .map((h) => h.id);

    set({
      selectionBox: {
        ...selectionBox,
        current: worldPoint,
      },
      selectedNodeIds: new Set(hitsInCurrentLayer),
    });
  },

  endSelectionBox: () =>
    set({
      selectionBox: null,
    }),

  addNode: (node) => {
    const { spatialGrid, gridSnapEnabled } = get();
    const finalPos = gridSnapEnabled ? snapToGrid(node.position) : node.position;
    const finalNode = { ...node, position: finalPos };

    spatialGrid.insert({
      id: finalNode.id,
      rect: {
        x: finalPos.x,
        y: finalPos.y,
        width: finalNode.size.width,
        height: finalNode.size.height,
      },
    });

    set((state) => ({
      nodes: { ...state.nodes, [finalNode.id]: finalNode },
      selectedNodeIds: new Set([finalNode.id]),
    }));
  },

  updateNode: (id, updates) => {
    const { nodes, spatialGrid } = get();
    const node = nodes[id];
    if (!node) return;

    const updated: BaseNode = {
      ...node,
      ...updates,
      // If position or size changed, ensure it's reflected
      position: updates.position ? updates.position : node.position,
      size: updates.size ? updates.size : node.size,
    };

    if (updates.position || updates.size) {
      spatialGrid.insert({
        id,
        rect: {
          x: updated.position.x,
          y: updated.position.y,
          width: updated.size.width,
          height: updated.size.height,
        },
      });
    }

    set((state) => ({
      nodes: { ...state.nodes, [id]: updated },
    }));
  },

  updateNodeData: (id, dataUpdates) => {
    const { nodes } = get();
    const node = nodes[id];
    if (!node) return;

    const updated: BaseNode = {
      ...node,
      data: {
        ...node.data,
        ...dataUpdates,
      },
    };

    set((state) => ({
      nodes: { ...state.nodes, [id]: updated },
    }));
  },

  updateNodePosition: (id, position, snap = false) => {
    const { nodes, spatialGrid, gridSnapEnabled } = get();
    const node = nodes[id];
    if (!node) return;

    const newPos = snap || gridSnapEnabled ? snapToGrid(position) : position;
    const updated = { ...node, position: newPos };

    spatialGrid.insert({
      id,
      rect: { x: newPos.x, y: newPos.y, width: node.size.width, height: node.size.height },
    });

    set((state) => ({
      nodes: { ...state.nodes, [id]: updated },
    }));
  },

  moveSelectedNodes: (delta, snap = false) => {
    const { nodes, selectedNodeIds, spatialGrid, gridSnapEnabled } = get();
    const updatedNodes = { ...nodes };

    selectedNodeIds.forEach((id) => {
      const node = nodes[id];
      if (!node) return;

      let newPos = {
        x: node.position.x + delta.x,
        y: node.position.y + delta.y,
      };

      if (snap || gridSnapEnabled) {
        newPos = snapToGrid(newPos);
      }

      updatedNodes[id] = {
        ...node,
        position: newPos,
      };

      spatialGrid.insert({
        id,
        rect: { x: newPos.x, y: newPos.y, width: node.size.width, height: node.size.height },
      });
    });

    set({ nodes: updatedNodes });
  },

  deleteSelected: () => {
    const { nodes, selectedNodeIds, spatialGrid } = get();
    const remainingNodes = { ...nodes };

    selectedNodeIds.forEach((id) => {
      delete remainingNodes[id];
      spatialGrid.remove(id);
    });

    set({
      nodes: remainingNodes,
      selectedNodeIds: new Set(),
    });
  },
}));
