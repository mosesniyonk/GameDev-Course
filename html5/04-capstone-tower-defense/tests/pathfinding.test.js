/*
  Run with `npm test` inside html5/04-capstone-tower-defense.
  These fail until you implement findPath() in src/game/pathfinding.js.
*/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { findPath } from '../src/game/pathfinding.js';

function gridFrom(rows) {
  return {
    cols: rows[0].length,
    rows: rows.length,
    isBlocked: (c, r) => c < 0 || r < 0 || r >= rows.length || c >= rows[0].length || rows[r][c] === '#',
  };
}

function assertValidPath(path, grid, start, goal) {
  assert.ok(Array.isArray(path), 'path should be an array');
  assert.deepEqual(path[0], start, 'path must start at start');
  assert.deepEqual(path[path.length - 1], goal, 'path must end at goal');
  for (let i = 1; i < path.length; i++) {
    const [c1, r1] = path[i - 1];
    const [c2, r2] = path[i];
    assert.equal(Math.abs(c1 - c2) + Math.abs(r1 - r2), 1, `step ${i} must be 4-connected`);
    assert.equal(grid.isBlocked(c2, r2), false, `step ${i} walks into a wall`);
  }
}

test('straight line on an open grid is the shortest path', () => {
  const grid = gridFrom(['.....', '.....', '.....']);
  const path = findPath(grid, [0, 1], [4, 1]);
  assertValidPath(path, grid, [0, 1], [4, 1]);
  assert.equal(path.length, 5);
});

test('routes around a wall', () => {
  const grid = gridFrom([
    '.....',
    '.###.',
    '.....',
  ]);
  const path = findPath(grid, [0, 1], [4, 1]);
  assertValidPath(path, grid, [0, 1], [4, 1]);
  assert.equal(path.length, 7); // over or under the wall, both are 6 steps
});

test('returns null when the goal is unreachable', () => {
  const grid = gridFrom([
    '..#..',
    '..#..',
    '..#..',
  ]);
  assert.equal(findPath(grid, [0, 0], [4, 2]), null);
});

test('start equals goal', () => {
  const grid = gridFrom(['...']);
  assert.deepEqual(findPath(grid, [1, 0], [1, 0]), [[1, 0]]);
});

test('finds the shortest path through a maze', () => {
  const grid = gridFrom([
    '..........',
    '.########.',
    '.#......#.',
    '.#.####.#.',
    '.#.#..#.#.',
    '.#.#..#...',
    '.#.####.#.',
    '.#......#.',
    '.########.',
    '..........',
  ]);
  const path = findPath(grid, [0, 0], [9, 9]);
  assertValidPath(path, grid, [0, 0], [9, 9]);
  assert.equal(path.length, 19); // Manhattan distance 18 is achievable around the outside
});
