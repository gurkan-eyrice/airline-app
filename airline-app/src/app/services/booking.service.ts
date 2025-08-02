import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Booking } from '../components/booking/booking.model'; // Booking modelini içe aktarın

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private apiUrl = 'https://localhost:7296/api/booking'; // API URL

  constructor(private http: HttpClient) {}

  getBookings(): Observable<Booking[]> {
    return this.http.get<Booking[]>(this.apiUrl).pipe(
      catchError(error => {
        console.error('Get bookings failed', error);
        return throwError(() => new Error('Get bookings failed'));
      })
    );
  }

  getBooking(id: number): Observable<Booking> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.get<Booking>(url).pipe(
      catchError(error => {
        console.error('Get booking failed', error);
        return throwError(error);
      })
    );
  }

  addBooking(booking: Booking): Observable<Booking> {
    return this.http.post<Booking>(this.apiUrl, booking, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    }).pipe(
      catchError(this.handleError)
    );
  }

  updateBooking(booking: Booking): Observable<void> {
    const url = `${this.apiUrl}/${booking.id}`;
    return this.http.put<void>(url, booking, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    }).pipe(
      catchError(this.handleError)
    );
  }

  deleteBooking(id: number): Observable<void> {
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
