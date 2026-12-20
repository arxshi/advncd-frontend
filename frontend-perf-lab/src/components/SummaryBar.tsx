import type { DataRecord } from '../types/record';
import { computeSummary } from '../utils/heavyProcessing';

interface SummaryBarProps {
  records: DataRecord[];
}

export function SummaryBar({ records }: SummaryBarProps) {
  const summary = computeSummary(records);

  return (
    <section style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 16 }}>
      <div><strong>Rows:</strong> {summary.count}</div>
      <div><strong>Selected:</strong> {summary.selectedCount}</div>
      <div><strong>Est. Value:</strong> ${summary.totalValue.toLocaleString()}</div>
      <div><strong>Avg Score:</strong> {summary.avgScore}</div>
    </section>
  );
}