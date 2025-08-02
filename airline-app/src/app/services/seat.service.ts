import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Seat } from '../components/seat/seat.model';

@Injectable({
  providedIn: 'root'
})
export class SeatService {
  private apiUrl = 'https://localhost:7296/api/seat'; // API URL

  constructor(private http: HttpClient) {}

  getSeats(): Observable<Seat[]> {
    return this.http.get<Seat[]>(this.apiUrl).pipe(
      catchError(error => {
        console.error('Get seats failed', error);
        return throwError(() => new Error('Get seats failed'));
      })
    );
  }

  getSeat(id: number): Observable<Seat> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.get<Seat>(url).pipe(
      catchError(error => {
        console.error('Get seat failed', error);
        return throwError(error);
      })
    );
  }

  addSeat(seat: Seat): Observable<Seat> {
    return this.http.post<Seat>(this.apiUrl, seat, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    }).pipe(
      catchError(this.handleError)
    );
  }

  updateSeat(seat: Seat): Observable<void> {
    const url = `${this.apiUrl}/${seat.id}`;
    return this.http.put<void>(url, seat, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    }).pipe(
      catchError(this.handleError)
    );
  }

  deleteSeat(id: number): Observable<void> {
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
