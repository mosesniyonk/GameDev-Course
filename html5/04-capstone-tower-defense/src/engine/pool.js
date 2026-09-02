/**
 * Object pool. Same idea as in 03-endless-runner, with optional growth.
 */
export function createPool(factory, { size = 32, grow = true } = {}) {
  const items = [];
  const free = [];

  function add() {
    const item = factory();
    item.active = false;
    items.push(item);
    free.push(item);
    return item;
  }
  for (let i = 0; i < size; i++) add();

  return {
    items,
    get activeCount() {
      return items.length - free.length;
    },
    get() {
      if (free.length === 0) {
        if (!grow) return null;
        add();
      }
      const item = free.pop();
      item.active = true;
      return item;
    },
    release(item) {
      if (!item.active) return;
      item.active = false;
      free.push(item);
    },
    releaseAll() {
      free.length = 0;
      for (const item of items) {
        item.active = false;
        free.push(item);
      }
    },
    forEachActive(fn) {
      for (const item of items) if (item.active) fn(item);
    },
  };
}
