import type { Category, DataRecord } from '../types/record';

const CATEGORIES: Category[] = ['Electronics', 'Books', 'Home', 'Sports', 'Finance'];

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateRecords(count = 3500, seed = 2026): DataRecord[] {
  const rand = mulberry32(seed);
  const records: DataRecord[] = new Array(count);

  for (let i = 0; i < count; i++) {
    const id = i + 1;
    const category = CATEGORIES[i % CATEGORIES.length];
    const price = Number((5 + rand() * 995).toFixed(2));
    const score = Number((rand() * 100).toFixed(1));

    records[i] = {
      id,
      sku: `SKU-${String(id).padStart(5, '0')}`,
      name: `${category} Item #${id}`,
      category,
      price,
      stock: Math.floor(rand() * 500),
      score,
      updatedAt: `2026-10-${String((i % 28) + 1).padStart(2, '0')}`,
      selected: false,
    };
  }

  return records;
}