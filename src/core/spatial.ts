import { Rect } from "../types/canvas";

export interface SpatialItem {
  id: string;
  rect: Rect;
}

/**
 * High-performance spatial partitioning using fixed-size grid buckets.
 * Allows O(1) average lookup for view frustum culling and area/lasso selection.
 */
export class SpatialGrid<T extends SpatialItem> {
  private cellSize: number;
  private cells: Map<string, Set<T>> = new Map();
  private itemCells: Map<string, string[]> = new Map();

  constructor(cellSize: number = 256) {
    this.cellSize = cellSize;
  }

  private hash(cx: number, cy: number): string {
    return `${cx}:${cy}`;
  }

  private getCellRange(rect: Rect): { minX: number; maxX: number; minY: number; maxY: number } {
    return {
      minX: Math.floor(rect.x / this.cellSize),
      maxX: Math.floor((rect.x + rect.width) / this.cellSize),
      minY: Math.floor(rect.y / this.cellSize),
      maxY: Math.floor((rect.y + rect.height) / this.cellSize),
    };
  }

  public insert(item: T): void {
    this.remove(item.id);

    const range = this.getCellRange(item.rect);
    const keys: string[] = [];

    for (let cx = range.minX; cx <= range.maxX; cx++) {
      for (let cy = range.minY; cy <= range.maxY; cy++) {
        const key = this.hash(cx, cy);
        keys.push(key);
        let cell = this.cells.get(key);
        if (!cell) {
          cell = new Set<T>();
          this.cells.set(key, cell);
        }
        cell.add(item);
      }
    }

    this.itemCells.set(item.id, keys);
  }

  public remove(itemId: string): void {
    const keys = this.itemCells.get(itemId);
    if (!keys) return;

    for (const key of keys) {
      const cell = this.cells.get(key);
      if (cell) {
        for (const item of cell) {
          if (item.id === itemId) {
            cell.delete(item);
            break;
          }
        }
        if (cell.size === 0) {
          this.cells.delete(key);
        }
      }
    }
    this.itemCells.delete(itemId);
  }

  public query(queryRect: Rect): T[] {
    const range = this.getCellRange(queryRect);
    const result = new Set<T>();

    for (let cx = range.minX; cx <= range.maxX; cx++) {
      for (let cy = range.minY; cy <= range.maxY; cy++) {
        const key = this.hash(cx, cy);
        const cell = this.cells.get(key);
        if (cell) {
          for (const item of cell) {
            // Check true bounding box intersection
            if (
              item.rect.x < queryRect.x + queryRect.width &&
              item.rect.x + item.rect.width > queryRect.x &&
              item.rect.y < queryRect.y + queryRect.height &&
              item.rect.y + item.rect.height > queryRect.y
            ) {
              result.add(item);
            }
          }
        }
      }
    }

    return Array.from(result);
  }

  public clear(): void {
    this.cells.clear();
    this.itemCells.clear();
  }
}
