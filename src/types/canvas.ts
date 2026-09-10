export type Point = {
  x: number;
  y: number;
};

export type Rect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type Viewport = {
  x: number;
  y: number;
  zoom: number;
};

export type CanvasLayer = "architecture" | "flow";

export type SelectionBox = {
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
  active: boolean;
};

export type InteractionMode = "select" | "pan" | "connect";

export type BaseNode = {
  id: string;
  type: string;
  layer: CanvasLayer;
  position: Point;
  size: { width: number; height: number };
  title: string;
  subtitle?: string;
  data: Record<string, any>;
};

export type EdgeConnection = {
  id: string;
  sourceNodeId: string;
  sourcePortId: string;
  targetNodeId: string;
  targetPortId: string;
  layer: CanvasLayer;
};
