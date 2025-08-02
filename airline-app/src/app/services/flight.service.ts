import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Flight } from '../components/flight/flight.model';

@Injectable({
  providedIn: 'root'
})
export class FlightService {
  private apiUrl = 'https://localhost:7296/api/flight'; // API URL
  private httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' })
  };

  constructor(private http: HttpClient) {}

  getFlights(): Observable<Flight[]> {
    return this.http.get<Flight[]>(this.apiUrl).pipe(
      catchError(this.handleError)
    );
  }

  getFlight(id: number): Observable<Flight> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.get<Flight>(url).pipe(
      catchError(this.handleError)
    );
  }

  addFlight(flight: Flight): Observable<Flight> {
    return this.http.post<Flight>(this.apiUrl, flight, this.httpOptions).pipe(
      catchError(this.handleError)
    );
  }

  updateFlight(flight: Flight): Observable<Flight> {
    const url = `${this.apiUrl}/${flight.id}`;
    return this.http.put<Flight>(url, flight, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    }).pipe(
      catchError(this.handleError)
    );
  }

  deleteFlight(id: number): Observable<void> {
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
