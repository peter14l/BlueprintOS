import { describe, it, expect } from "vitest";
import { screenToWorld, worldToScreen, snapToGrid, calculateZoom } from "../../src/core/coordinates";

describe("Coordinate System & Transformations", () => {
  it("converts screen coordinates to world coordinates accurately", () => {
    const viewport = { x: 100, y: 50, zoom: 2.0 };
    const screenPoint = { x: 300, y: 250 };
    const worldPoint = screenToWorld(screenPoint, viewport);

    // (300 - 100) / 2.0 = 100
    // (250 - 50) / 2.0 = 100
    expect(worldPoint.x).toBe(100);
    expect(worldPoint.y).toBe(100);
  });

  it("converts world coordinates back to screen coordinates faithfully (isometry)", () => {
    const viewport = { x: -200, y: 150, zoom: 1.5 };
    const worldPoint = { x: 50, y: 80 };
    const screenPoint = worldToScreen(worldPoint, viewport);
    const roundtrip = screenToWorld(screenPoint, viewport);

    expect(Math.round(roundtrip.x)).toBe(worldPoint.x);
    expect(Math.round(roundtrip.y)).toBe(worldPoint.y);
  });

  it("snaps points to grid accurately using custom pitch", () => {
    expect(snapToGrid({ x: 23, y: 49 }, 24)).toEqual({ x: 24, y: 48 });
    expect(snapToGrid({ x: 0, y: 0 }, 24)).toEqual({ x: 0, y: 0 });
    expect(snapToGrid({ x: 11, y: 13 }, 24)).toEqual({ x: 0, y: 24 });
  });

  it("clamps zoom within MIN_ZOOM and MAX_ZOOM bounds", () => {
    const viewport = { x: 0, y: 0, zoom: 1.0 };
    const cursor = { x: 500, y: 300 };

    // Massive zoom out
    const zoomedOut = calculateZoom(viewport, 0.0001, cursor);
    expect(zoomedOut.zoom).toBeGreaterThanOrEqual(0.1);

    // Massive zoom in
    const zoomedIn = calculateZoom(viewport, 10000, cursor);
    expect(zoomedIn.zoom).toBeLessThanOrEqual(3.0);
  });
});
