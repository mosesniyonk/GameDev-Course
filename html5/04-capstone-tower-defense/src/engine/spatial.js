/**
 * Spatial hash grid for broad-phase collision / range queries.
 *
 * Checking every tower against every enemy is O(towers * enemies). Bucketing
 * entities by cell makes "which enemies are within range of this tower"
 * roughly O(1) per query. Rebuild it every tick; it is cheap.
 */
export function createSpatialHash(cellSize) {
  const cells = new Map();
  const key = (cx, cy) => `${cx},${cy}`;

  return {
    clear() {
      cells.clear();
    },
    insert(item, x, y) {
      const k = key(Math.floor(x / cellSize), Math.floor(y / cellSize));
      if (!cells.has(k)) cells.set(k, []);
      cells.get(k).push(item);
    },
    /** Items whose cell intersects the circle (x, y, radius). Still needs a precise check. */
    queryCircle(x, y, radius) {
      const out = [];
      const minX = Math.floor((x - radius) / cellSize);
      const maxX = Math.floor((x + radius) / cellSize);
      const minY = Math.floor((y - radius) / cellSize);
      const maxY = Math.floor((y + radius) / cellSize);
      for (let cy = minY; cy <= maxY; cy++) {
        for (let cx = minX; cx <= maxX; cx++) {
          const bucket = cells.get(key(cx, cy));
          if (bucket) out.push(...bucket);
        }
      }
      return out;
    },
  };
}
