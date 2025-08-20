export interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  category: string;
  isbn: string;
}

export interface BookCategory {
  id: string;
  name: string;
}

export type SortOption = 'title' | 'author' | 'year' | 'category';