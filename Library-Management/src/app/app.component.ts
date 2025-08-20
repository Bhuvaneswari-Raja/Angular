import { Component } from '@angular/core';
import { BookService } from './book/book.service';
import { Book } from './book/book.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {
  books: Book[] = [];

  constructor(private bookService: BookService) {
    this.books = this.bookService.getBooks();
  }

  addBook(book: Book) {
    this.bookService.addBook(book);
    this.books = this.bookService.getBooks();
  }

  deleteBook(id: number) {
    this.bookService.deleteBook(id);
    this.books = this.bookService.getBooks();
  }
}
