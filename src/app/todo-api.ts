import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class TodoApi {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/v1/todos';

  list(search = '') {
    return this.http.get<Todo[]>(this.baseUrl, {
      params: search ? { search } : {}
    });
  }

  update(todo: Todo) {
    return this.http.put<Todo>(`${this.baseUrl}/${todo.id}`, todo);
  }

  delete(id: number) {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}