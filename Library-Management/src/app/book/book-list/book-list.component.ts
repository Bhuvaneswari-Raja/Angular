import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Book } from '../book.model';

@Component({
  selector: 'app-book-list',
  templateUrl: './book-list.component.html'
})
export class BookListComponent {
  @Input() books: Book[] = [];
  @Output() deleteBook = new EventEmitter<number>();

  onDelete(id: number) {
    this.deleteBook.emit(id);
  }
}
