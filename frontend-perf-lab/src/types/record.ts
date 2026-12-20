export type Category = 'Electronics' | 'Books' | 'Home' | 'Sports' | 'Finance';
export type SortField = 'id' | 'name' | 'price' | 'score';
export type SortDirection = 'asc' | 'desc';

export interface DataRecord {
  id: number;
  sku: string;
  name: string;
  category: Category;
  price: number;
  stock: number;
  score: number;
  updatedAt: string;
  selected: boolean;
}