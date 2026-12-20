import type { DataRecord } from '../types/record';

export function HeavyAnalyticsPanel({ records }: { records: DataRecord[] }) {
  const buckets = records.reduce<Record<string, number>>((acc, item) => {
    acc[item.category] = (acc[item.category] ?? 0) + item.price;
    return acc;
  }, {});

  return (
    <div style={{ padding: 16, border: '1px solid #ccc', marginBottom: 16 }}>
      <h3>Heavy Analytics Breakdown (Eagerly Bundled in Baseline)</h3>
      <ul>
        {Object.entries(buckets).map(([cat, sum]) => (
          <li key={cat}>
            {cat}: ${Math.round(sum).toLocaleString()}
          </li>
        ))}
      </ul>
    </div>
  );
}