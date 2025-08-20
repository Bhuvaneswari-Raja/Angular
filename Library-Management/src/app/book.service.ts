import { Injectable } from '@angular/core';
import { Book } from './book.model';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private books: Book[] = [];
  private nextId = 1;

  getBooks(): Book[] {
    return this.books;
  }

  addBook(book: Book): void {
    book.id = this.nextId++;
    this.books.push(book);
  }

  updateBook(book: Book): void {
    const index = this.books.findIndex(b => b.id === book.id);
    if (index > -1) this.books[index] = book;
  }

  deleteBook(id: number): void {
    this.books = this.books.filter(book => book.id !== id);
  }

  searchBooks(title: string): Book[] {
    return this.books.filter(book => book.title.toLowerCase().includes(title.toLowerCase()));
  }
}
