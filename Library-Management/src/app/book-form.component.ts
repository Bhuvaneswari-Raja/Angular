import { Component, EventEmitter, Output } from '@angular/core';
import { Book } from './book.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-book-form',
  templateUrl: './book-form.component.html',
  imports: [FormsModule, CommonModule],
  standalone: true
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
    if (this.book.title && this.book.author) {
      this.bookAdded.emit({ ...this.book });
      this.resetForm();
    }
  }

  private resetForm(): void {
    this.book = {
      id: 0,
      title: '',
      author: '',
      year: new Date().getFullYear()
    };
  }
}