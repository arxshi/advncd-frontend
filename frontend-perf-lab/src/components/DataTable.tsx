import type { DataRecord } from '../types/record';
import { TableRow } from './TableRow';

interface DataTableProps {
  records: DataRecord[];
  onToggle: (id: number) => void;
}

export function DataTable({ records, onToggle }: DataTableProps) {
  return (
    <div style={{ maxHeight: 520, overflow: 'auto', border: '1px solid #ddd' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Sel</th>
            <th>SKU</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Score</th>
            <th>Tier</th>
          </tr>
        </thead>
        <tbody>
          {records.map((record) => (
            <TableRow
              key={record.id}
              record={record}
              onToggle={(id) => onToggle(id)} // новый коллбэк на каждую строку
              meta={{ badge: record.score >= 70 ? 'HIGH' : 'STD' }} // новый объект
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}