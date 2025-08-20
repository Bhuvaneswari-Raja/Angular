import { Injectable } from '@angular/core';
import { Book, BookCategory, SortOption } from './book.model';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private books: Book[] = [];
  private nextId = 1;

  private categories: BookCategory[] = [
    { id: 'fiction', name: 'Fiction' },
    { id: 'non-fiction', name: 'Non-Fiction' },
    { id: 'science', name: 'Science' },
    { id: 'technology', name: 'Technology' },
    { id: 'history', name: 'History' },
    { id: 'biography', name: 'Biography' },
    { id: 'fantasy', name: 'Fantasy' },
    { id: 'mystery', name: 'Mystery' }
  ];

  getBooks(): Book[] {
    return this.books;
  }

  getCategories(): BookCategory[] {
    return this.categories;
  }

  addBook(book: Book): void {
    book.id = this.nextId++;
    this.books.push(book);
  }

  updateBook(updatedBook: Book): void {
    const index = this.books.findIndex(b => b.id === updatedBook.id);
    if (index > -1) {
      this.books[index] = updatedBook;
    }
  }

  deleteBook(id: number): void {
    this.books = this.books.filter(book => book.id !== id);
  }

  searchBooks(query: string): Book[] {
    if (!query.trim()) return this.books;
    
    const searchTerm = query.toLowerCase();
    return this.books.filter(book => 
      book.title.toLowerCase().includes(searchTerm) ||
      book.author.toLowerCase().includes(searchTerm) ||
      book.category.toLowerCase().includes(searchTerm) ||
      book.isbn.toLowerCase().includes(searchTerm)
    );
  }

  sortBooks(books: Book[], sortBy: SortOption, ascending: boolean = true): Book[] {
    return [...books].sort((a, b) => {
      let valueA = a[sortBy];
      let valueB = b[sortBy];

      if (typeof valueA === 'string') valueA = valueA.toLowerCase();
      if (typeof valueB === 'string') valueB = valueB.toLowerCase();

      if (valueA < valueB) return ascending ? -1 : 1;
      if (valueA > valueB) return ascending ? 1 : -1;
      return 0;
    });
  }

  getBookById(id: number): Book | undefined {
    return this.books.find(book => book.id === id);
  }
}