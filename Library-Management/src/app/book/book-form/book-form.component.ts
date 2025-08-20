import { Component, EventEmitter, Output } from '@angular/core';
import { Book } from '../book.model';

@Component({
  selector: 'app-book-form',
  templateUrl: './book/book-form/book-form.component'
})
export class BookFormComponent {
  @Output() bookAdded = new EventEmitter<Book>();
                                                  
  book: Book = {
    id: 0,
    title: '',
    author: '',
    year: new Date().getFullYear()
  };

  onSubmit(): void {
    // Emit a new book without id (id will be assigned in service)
    this.bookAdded.emit({ ...this.book });
    this.book = {
      id: 0,
      title: '',
      author: '',
      year: new Date().getFullYear()
    };
  }
}
