import { Point, Rect, Viewport } from "../types/canvas";

export const MIN_ZOOM = 0.1;
export const MAX_ZOOM = 3.0;
export const GRID_SIZE = 24;

/**
 * Transforms screen coordinates (e.g. mouse event clientX, clientY relative to canvas rect)
 * to world coordinates on the infinite canvas.
 */
export function screenToWorld(screen: Point, viewport: Viewport): Point {
  return {
    x: (screen.x - viewport.x) / viewport.zoom,
    y: (screen.y - viewport.y) / viewport.zoom,
  };
}

/**
 * Transforms canvas world coordinates to screen/viewport coordinates.
 */
export function worldToScreen(world: Point, viewport: Viewport): Point {
  return {
    x: world.x * viewport.zoom + viewport.x,
    y: world.y * viewport.zoom + viewport.y,
  };
}

/**
 * Snaps a coordinate point to the nearest grid increment (default 24px).
 */
export function snapToGrid(point: Point, gridSize: number = GRID_SIZE): Point {
  return {
    x: Math.round(point.x / gridSize) * gridSize,
    y: Math.round(point.y / gridSize) * gridSize,
  };
}

/**
 * Calculates zoom scale centered on an anchor point (e.g., cursor position).
 */
export function calculateZoom(
  currentViewport: Viewport,
  zoomFactor: number,
  anchorScreen: Point
): Viewport {
  const newZoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, currentViewport.zoom * zoomFactor));
  if (newZoom === currentViewport.zoom) return currentViewport;

  // Keep the world point under anchorScreen fixed:
  // anchorScreen.x = world.x * oldZoom + oldX => world.x = (anchorScreen.x - oldX) / oldZoom
  // anchorScreen.x = world.x * newZoom + newX => newX = anchorScreen.x - world.x * newZoom
  const worldX = (anchorScreen.x - currentViewport.x) / currentViewport.zoom;
  const worldY = (anchorScreen.y - currentViewport.y) / currentViewport.zoom;

  return {
    x: anchorScreen.x - worldX * newZoom,
    y: anchorScreen.y - worldY * newZoom,
    zoom: newZoom,
  };
}

/**
 * Checks if two axis-aligned bounding boxes (Rects) overlap.
 */
export function rectIntersects(a: Rect, b: Rect): boolean {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

/**
 * Normalizes two diagonal coordinates into a standard bounding box Rect.
 */
export function normalizeRect(p1: Point, p2: Point): Rect {
  const x = Math.min(p1.x, p2.x);
  const y = Math.min(p1.y, p2.y);
  const width = Math.abs(p2.x - p1.x);
  const height = Math.abs(p2.y - p1.y);
  return { x, y, width, height };
}
