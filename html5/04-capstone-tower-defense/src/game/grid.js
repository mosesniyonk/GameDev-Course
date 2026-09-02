/**
 * Level grid built from public/data/level1.json.
 * Keeps the static rocks plus a dynamic set of cells blocked by towers.
 */
export function createGrid(level) {
  const { cols, rows, tileSize } = level;
  const rock = level.grid.map((row) => row.split('').map((ch) => ch === '#'));
  const towers = new Set(); // "col,row" of cells occupied by towers

  const key = (c, r) => `${c},${r}`;

  return {
    cols,
    rows,
    tileSize,
    spawn: level.spawn,
    goal: level.goal,
    inBounds: (c, r) => c >= 0 && r >= 0 && c < cols && r < rows,
    isRock: (c, r) => rock[r]?.[c] ?? true,
    hasTower: (c, r) => towers.has(key(c, r)),
    isBlocked(c, r) {
      return !this.inBounds(c, r) || this.isRock(c, r) || towers.has(key(c, r));
    },
    canBuild(c, r) {
      const isSpawn = c === level.spawn[0] && r === level.spawn[1];
      const isGoal = c === level.goal[0] && r === level.goal[1];
      return !this.isBlocked(c, r) && !isSpawn && !isGoal;
    },
    placeTower: (c, r) => towers.add(key(c, r)),
    removeTower: (c, r) => towers.delete(key(c, r)),
    /** Centre of a cell in world pixels. */
    toWorld: (c, r) => ({ x: c * tileSize + tileSize / 2, y: r * tileSize + tileSize / 2 }),
    toCell: (x, y) => [Math.floor(x / tileSize), Math.floor(y / tileSize)],
  };
}
