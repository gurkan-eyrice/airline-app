import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Luggage } from '../components/luggage/luggage.model';

@Injectable({
  providedIn: 'root'
})
export class LuggageService {
  private apiUrl = 'https://localhost:7296/api/luggage'; // API URL

  constructor(private http: HttpClient) {}

  getLuggages(): Observable<Luggage[]> {
    return this.http.get<Luggage[]>(this.apiUrl).pipe(
      catchError(error => {
        console.error('Get luggages failed', error);
        return throwError(() => new Error('Get luggages failed'));
      })
    );
  }

  getLuggage(id: number): Observable<Luggage> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.get<Luggage>(url).pipe(
      catchError(error => {
        console.error('Get luggage failed', error);
        return throwError(() => new Error('Get luggage failed'));
      })
    );
  }

  addLuggage(luggage: Luggage): Observable<Luggage> {
    return this.http.post<Luggage>(this.apiUrl, luggage, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    }).pipe(
      catchError(this.handleError)
    );
  }

  updateLuggage(luggage: Luggage): Observable<void> {
    const url = `${this.apiUrl}/${luggage.id}`;
    return this.http.put<void>(url, luggage, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    }).pipe(
      catchError(this.handleError)
    );
  }

  deleteLuggage(id: number): Observable<void> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.delete<void>(url).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: any): Observable<never> {
    console.error('Bir hata oluştu:', error);
    return throwError(() => new Error(error.message || 'Server error'));
  }
}
