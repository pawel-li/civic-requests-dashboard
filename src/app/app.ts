import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Todo, TodoApi } from './todo-api';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private readonly todoApi = inject(TodoApi);

  protected readonly search = signal('');
  protected readonly todos = signal<Todo[]>([]);
  protected readonly loading = signal(false);
  protected readonly error = signal('');
  protected readonly openCount = computed(() => this.todos().filter((todo) => !todo.completed).length);

  constructor() {
    this.loadTodos();
  }

  protected loadTodos() {
    this.loading.set(true);
    this.error.set('');

    this.todoApi.list(this.search()).subscribe({
      next: (todos) => {
        this.todos.set(todos);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Nie udalo sie pobrac danych z Mock API.');
        this.loading.set(false);
      }
    });
  }

  protected toggle(todo: Todo) {
    this.todoApi.update({ ...todo, completed: !todo.completed }).subscribe({
      next: (updatedTodo) => {
        this.todos.update((todos) => todos.map((item) => (item.id === updatedTodo.id ? updatedTodo : item)));
      },
      error: () => this.error.set('Nie udalo sie zaktualizowac zadania.')
    });
  }

  protected remove(todo: Todo) {
    this.todoApi.delete(todo.id).subscribe({
      next: () => {
        this.todos.update((todos) => todos.filter((item) => item.id !== todo.id));
      },
      error: () => this.error.set('Zadanie zostalo juz usuniete albo API jest niedostepne.')
    });
  }
}
