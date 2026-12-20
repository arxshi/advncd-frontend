import type { Category, SortDirection, SortField } from '../types/record';

interface FilterPanelProps {
  query: string;
  category: Category | 'ALL';
  sortField: SortField;
  sortDir: SortDirection;
  showAnalytics: boolean;
  onQueryChange: (val: string) => void;
  onCategoryChange: (val: Category | 'ALL') => void;
  onSortFieldChange: (val: SortField) => void;
  onToggleSortDir: () => void;
  onToggleAnalytics: () => void;
}

const CATEGORIES: Array<Category | 'ALL'> = [
  'ALL',
  'Electronics',
  'Books',
  'Home',
  'Sports',
  'Finance',
];

export function FilterPanel(props: FilterPanelProps) {
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
      <input
        value={props.query}
        onChange={(e) => props.onQueryChange(e.target.value)}
        placeholder="Search SKU or name..."
      />
      <select
        value={props.category}
        onChange={(e) => props.onCategoryChange(e.target.value as Category | 'ALL')}
      >
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      <select
        value={props.sortField}
        onChange={(e) => props.onSortFieldChange(e.target.value as SortField)}
      >
        <option value="id">ID</option>
        <option value="name">Name</option>
        <option value="price">Price</option>
        <option value="score">Score</option>
      </select>
      <button onClick={props.onToggleSortDir}>
        Dir: {props.sortDir.toUpperCase()}
      </button>
      <button onClick={props.onToggleAnalytics}>
        {props.showAnalytics ? 'Hide Analytics' : 'Show Analytics'}
      </button>
    </div>
  );
}