import { Component } from '@angular/core';
import { BookService } from './book.service';
import { Book, BookCategory, SortOption } from './book.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { BookListComponent } from './book-list.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: true,
  imports: [FormsModule, CommonModule, BookListComponent],
  providers: [BookService]
})
export class AppComponent {
  books: Book[] = [];
  filteredBooks: Book[] = [];
  categories: BookCategory[] = [];
  searchQuery: string = '';
  sortBy: SortOption = 'title';
  sortAscending: boolean = true;
  
  // Form data
  currentBook: Book = this.createEmptyBook();
  isEditing: boolean = false;

  constructor(private bookService: BookService) {
    this.books = this.bookService.getBooks();
    this.categories = this.bookService.getCategories();
    this.filteredBooks = [...this.books];
  }

  onSubmit(): void {
    if (this.isEditing) {
      this.updateBook({ ...this.currentBook });
    } else {
      this.addBook({ ...this.currentBook });
    }
    this.resetForm();
  }

  addBook(book: Book) {
    this.bookService.addBook(book);
    this.refreshBooks();
  }

  updateBook(book: Book) {
    this.bookService.updateBook(book);
    this.refreshBooks();
  }

  deleteBook(id: number) {
    this.bookService.deleteBook(id);
    this.refreshBooks();
  }

  startEdit(book: Book) {
    this.isEditing = true;
    this.currentBook = { ...book };
  }

  cancelEdit() {
    this.resetForm();
  }

  searchBooks() {
    if (this.searchQuery.trim()) {
      this.filteredBooks = this.bookService.searchBooks(this.searchQuery);
    } else {
      this.filteredBooks = [...this.books];
    }
    this.sortBooks();
  }

  sortBooks() {
    this.filteredBooks = this.bookService.sortBooks(
      this.filteredBooks, 
      this.sortBy, 
      this.sortAscending
    );
  }

  onSortChange() {
    this.sortBooks();
  }

  private refreshBooks() {
    this.books = this.bookService.getBooks();
    this.searchBooks();
  }

  private resetForm() {
    this.currentBook = this.createEmptyBook();
    this.isEditing = false;
  }

  private createEmptyBook(): Book {
    return {
      id: 0,
      title: '',
      author: '',
      year: new Date().getFullYear(),
      category: '',
      isbn: ''
    };
  }
}