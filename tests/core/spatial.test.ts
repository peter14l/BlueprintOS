import { describe, it, expect } from "vitest";
import { SpatialGrid, SpatialItem } from "../../src/core/spatial";

describe("SpatialGrid Culling & Queries", () => {
  it("indexes and queries nodes within bounding boxes", () => {
    const grid = new SpatialGrid<SpatialItem>(100);

    grid.insert({ id: "node-1", rect: { x: 50, y: 50, width: 40, height: 40 } });
    grid.insert({ id: "node-2", rect: { x: 500, y: 500, width: 50, height: 50 } });

    const results = grid.query({ x: 0, y: 0, width: 150, height: 150 }).map((i) => i.id);
    expect(results).toContain("node-1");
    expect(results).not.toContain("node-2");
  });

  it("updates node bounds when moved", () => {
    const grid = new SpatialGrid<SpatialItem>(100);

    grid.insert({ id: "node-1", rect: { x: 50, y: 50, width: 40, height: 40 } });
    grid.insert({ id: "node-1", rect: { x: 800, y: 800, width: 40, height: 40 } });

    const originQuery = grid.query({ x: 0, y: 0, width: 100, height: 100 }).map((i) => i.id);
    expect(originQuery).not.toContain("node-1");

    const newQuery = grid.query({ x: 750, y: 750, width: 100, height: 100 }).map((i) => i.id);
    expect(newQuery).toContain("node-1");
  });

  it("clears all indices reliably", () => {
    const grid = new SpatialGrid<SpatialItem>(100);
    grid.insert({ id: "node-1", rect: { x: 10, y: 10, width: 20, height: 20 } });
    grid.clear();

    const query = grid.query({ x: 0, y: 0, width: 50, height: 50 });
    expect(query).toHaveLength(0);
  });
});
