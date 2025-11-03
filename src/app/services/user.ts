import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private baseUrl = 'https://69091bbb2d902d0651b2b65b.mockapi.io/users';

  constructor(private http: HttpClient) {}

  getAll(): Observable<User[]> {
    return this.http.get<User[]>(this.baseUrl);
  }

  create(user: User): Observable<User> {
    const { userId, ...clean } = user;
    return this.http.post<User>(this.baseUrl, clean);
  }

  update(id: number, user: User): Observable<User> {
    const { userId: _id, ...clean } = user;
    return this.http.put<User>(`${this.baseUrl}/${id}`, clean);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
