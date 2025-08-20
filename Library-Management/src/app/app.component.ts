import { Component } from '@angular/core';
import { BookService } from './book.service';
import { Book } from './book.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  providers: [BookService]
})
export class AppComponent {
  books: Book[] = [];
  newBook: Book = {
    id: 0,
    title: '',
    author: '',
    year: new Date().getFullYear()
  };

  constructor(private bookService: BookService) {
    this.books = this.bookService.getBooks();
  }

  onSubmit(): void {
    if (this.newBook.title && this.newBook.author) {
      this.addBook({ ...this.newBook });
      this.resetForm();
    }
  }

  addBook(book: Book) {
    this.bookService.addBook(book);
    this.books = this.bookService.getBooks();
  }

  deleteBook(id: number) {
    this.bookService.deleteBook(id);
    this.books = this.bookService.getBooks();
  }

  private resetForm(): void {
    this.newBook = {
      id: 0,
      title: '',
      author: '',
      year: new Date().getFullYear()
    };
  }
}