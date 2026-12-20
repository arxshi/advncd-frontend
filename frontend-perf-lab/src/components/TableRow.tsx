import type { DataRecord } from '../types/record';

interface TableRowProps {
  record: DataRecord;
  onToggle: (id: number) => void;
  meta: { badge: string };
}

export function TableRow({ record, onToggle, meta }: TableRowProps) {
  return (
    <tr style={{ background: record.selected ? '#eef6ff' : 'transparent' }}>
      <td>
        <input
          type="checkbox"
          checked={record.selected}
          onChange={() => onToggle(record.id)}
        />
      </td>
      <td>{record.sku}</td>
      <td>{record.name}</td>
      <td>{record.category}</td>
      <td>${record.price.toFixed(2)}</td>
      <td>{record.score}</td>
      <td>{meta.badge}</td>
    </tr>
  );
}