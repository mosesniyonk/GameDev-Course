/**
 * Minimal entity-component-system.
 *
 * An entity is just an id. Components are plain data objects stored per type.
 * Systems are functions that query entities having a set of components.
 *
 *   const world = createWorld();
 *   const e = world.create({ position: { x: 0, y: 0 }, velocity: { x: 10, y: 0 } });
 *   for (const [id, pos, vel] of world.query('position', 'velocity')) pos.x += vel.x * dt;
 *
 * This is enough for a tower defense. See "Game Programming Patterns" by
 * Robert Nystrom for where to go from here.
 */
export function createWorld() {
  let nextId = 1;
  const stores = new Map(); // componentName -> Map<id, data>
  const alive = new Set();
  const toDestroy = [];

  function store(name) {
    if (!stores.has(name)) stores.set(name, new Map());
    return stores.get(name);
  }

  return {
    create(components = {}) {
      const id = nextId++;
      alive.add(id);
      for (const [name, data] of Object.entries(components)) store(name).set(id, data);
      return id;
    },
    add(id, name, data) {
      store(name).set(id, data);
      return data;
    },
    remove(id, name) {
      stores.get(name)?.delete(id);
    },
    get(id, name) {
      return stores.get(name)?.get(id);
    },
    has(id, name) {
      return stores.get(name)?.has(id) ?? false;
    },
    /** Defer destruction until flush() so systems can safely destroy while iterating. */
    destroy(id) {
      toDestroy.push(id);
    },
    flush() {
      for (const id of toDestroy) {
        alive.delete(id);
        for (const s of stores.values()) s.delete(id);
      }
      toDestroy.length = 0;
    },
    /** Yields [id, ...components] for every entity that has all the named components. */
    *query(...names) {
      if (names.length === 0) return;
      // Iterate the smallest store for speed.
      const primary = names.map((n) => store(n)).sort((a, b) => a.size - b.size)[0];
      for (const id of primary.keys()) {
        if (!alive.has(id)) continue;
        const row = [id];
        let ok = true;
        for (const n of names) {
          const c = stores.get(n).get(id);
          if (c === undefined) {
            ok = false;
            break;
          }
          row.push(c);
        }
        if (ok) yield row;
      }
    },
    get count() {
      return alive.size;
    },
  };
}
