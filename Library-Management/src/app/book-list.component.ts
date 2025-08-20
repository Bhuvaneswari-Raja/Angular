import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Book } from './book.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-book-list',
  templateUrl: './book-list.component.html',
  standalone: true,
  imports: [CommonModule]
})
export class BookListComponent {
  @Input() books: Book[] = [];
  @Output() deleteBook = new EventEmitter<number>();
  @Output() editBook = new EventEmitter<Book>();

  onDelete(id: number, event: Event) {
    event.stopPropagation();
    this.deleteBook.emit(id);
  }

  onEdit(book: Book, event: Event) {
    event.stopPropagation();
    this.editBook.emit(book);
  }

  getCategoryName(categoryId: string): string {
    const categories = {
      'fiction': 'Fiction',
      'non-fiction': 'Non-Fiction',
      'science': 'Science',
      'technology': 'Technology',
      'history': 'History',
      'biography': 'Biography',
      'fantasy': 'Fantasy',
      'mystery': 'Mystery'
    };
    return categories[categoryId as keyof typeof categories] || categoryId;
  }
}