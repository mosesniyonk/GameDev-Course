/**
 * A* pathfinding on a 4-connected grid.
 *
 * Milestone 2 of the capstone. Fill this in, then run `npm test` in this folder.
 *
 * @param {{ cols: number, rows: number, isBlocked(col: number, row: number): boolean }} grid
 * @param {[number, number]} start  [col, row]
 * @param {[number, number]} goal   [col, row]
 * @returns {Array<[number, number]> | null}
 *   Cells from start to goal inclusive, each adjacent to the previous
 *   (no diagonals), or null when the goal is unreachable.
 *
 * Suggested approach:
 *   - open set: array of nodes sorted by f = g + h (a binary heap is a nice upgrade later)
 *   - g: steps from start; h: Manhattan distance to goal
 *   - closed set: Set of "col,row" strings
 *   - each node remembers its parent so you can walk backwards from the goal
 *
 * Reference: https://www.redblobgames.com/pathfinding/a-star/introduction.html
 */
// eslint-disable-next-line no-unused-vars
export function findPath(grid, start, goal) {
  // TODO(capstone): implement A*. Returning null makes the game show
  // "path not implemented" instead of crashing.
  return null;
}
