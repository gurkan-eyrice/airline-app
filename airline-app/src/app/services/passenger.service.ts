import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Passenger } from '../components/passenger/passenger.model';

@Injectable({
  providedIn: 'root'
})
export class PassengerService {
  private apiUrl = 'https://localhost:7296/api/passenger'; // API URL

  constructor(private http: HttpClient) {}

  getPassengers(): Observable<Passenger[]> {
    return this.http.get<Passenger[]>(this.apiUrl).pipe(
      catchError(error => {
        console.error('Get passengers failed', error);
        return throwError(() => new Error('Get passengers failed'));
      })
    );
  }

  getPassenger(id: number): Observable<Passenger> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.get<Passenger>(url).pipe(
      catchError(error => {
        console.error('Get passenger failed', error);
        return throwError(() => new Error('Get passenger failed'));
      })
    );
  }

  addPassenger(passenger: Passenger): Observable<Passenger> {
    return this.http.post<Passenger>(this.apiUrl, passenger, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    }).pipe(
      catchError(this.handleError)
    );
  }

  updatePassenger(passenger: Passenger): Observable<void> {
    const url = `${this.apiUrl}/${passenger.id}`;
    return this.http.put<void>(url, passenger, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    }).pipe(
      catchError(this.handleError)
    );
  }

  deletePassenger(id: number): Observable<void> {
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
