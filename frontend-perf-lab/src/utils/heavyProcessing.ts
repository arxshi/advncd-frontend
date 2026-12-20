import type { Category, DataRecord, SortDirection, SortField } from '../types/record';

// Имитация тяжёлой клиентской аналитики/нормализации на каждом рендере
function burnCpu(iterations = 3500): number {
  let acc = 0;
  for (let i = 1; i <= iterations; i++) {
    acc += Math.sqrt(i) * Math.sin(i);
  }
  return acc;
}

export function processRecords(
  records: DataRecord[],
  query: string,
  category: Category | 'ALL',
  sortField: SortField,
  sortDir: SortDirection
): DataRecord[] {
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = records.filter((item) => {
    const matchesCategory = category === 'ALL' || item.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.sku.toLowerCase().includes(normalizedQuery)
    );
  });

  const sorted = [...filtered].sort((a, b) => {
    const factor = sortDir === 'asc' ? 1 : -1;
    if (sortField === 'name') {
      return a.name.localeCompare(b.name) * factor;
    }
    return (a[sortField] - b[sortField]) * factor;
  });

  burnCpu(filtered.length > 0 ? 2500 : 500);
  return sorted;
}

export function computeSummary(records: DataRecord[]) {
  let totalValue = 0;
  let selectedCount = 0;
  let scoreSum = 0;

  for (const r of records) {
    totalValue += r.price * Math.max(1, r.stock % 10);
    scoreSum += r.score;
    if (r.selected) selectedCount++;
  }

  burnCpu(4000);

  return {
    count: records.length,
    selectedCount,
    totalValue: Math.round(totalValue),
    avgScore: records.length ? (scoreSum / records.length).toFixed(2) : '0.00',
  };
}