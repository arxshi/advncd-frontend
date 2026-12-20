import { useState } from 'react';
import { generateRecords } from './data/generateRecords';
import type { Category, DataRecord, SortDirection, SortField } from './types/record';
import { processRecords } from './utils/heavyProcessing';
import { SummaryBar } from './components/SummaryBar';
import { FilterPanel } from './components/FilterPanel';
import { DataTable } from './components/DataTable';
import { HeavyAnalyticsPanel } from './components/HeavyAnalyticsPanel';

const INITIAL_RECORDS = generateRecords(3500);

export function App() {
  const [records, setRecords] = useState<DataRecord[]>(INITIAL_RECORDS);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category | 'ALL'>('ALL');
  const [sortField, setSortField] = useState<SortField>('id');
  const [sortDir, setSortDir] = useState<SortDirection>('asc');
  const [showAnalytics, setShowAnalytics] = useState(false);

  const visibleRecords = processRecords(records, query, category, sortField, sortDir);

  const handleToggle = (id: number) => {
    setRecords((prev) =>
      prev.map((r) => (r.id === id ? { ...r, selected: !r.selected } : r))
    );
  };

  return (
    <main style={{ maxWidth: 1100, margin: '24px auto', fontFamily: 'sans-serif' }}>
      <h1>Performance Lab — Baseline (3,500 records)</h1>
      <FilterPanel
        query={query}
        category={category}
        sortField={sortField}
        sortDir={sortDir}
        showAnalytics={showAnalytics}
        onQueryChange={setQuery}
        onCategoryChange={setCategory}
        onSortFieldChange={setSortField}
        onToggleSortDir={() => setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))}
        onToggleAnalytics={() => setShowAnalytics((s) => !s)}
      />
      <SummaryBar records={visibleRecords} />
      {showAnalytics && <HeavyAnalyticsPanel records={visibleRecords} />}
      <DataTable records={visibleRecords} onToggle={handleToggle} />
    </main>
  );
}

export default App;