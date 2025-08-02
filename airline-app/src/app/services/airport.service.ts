import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Airport } from '../components/airport/airport.model';

@Injectable({
  providedIn: 'root'
})
export class AirportService {
  private apiUrl = 'https://localhost:7296/api/airport'; // API URL

  constructor(private http: HttpClient) {}

  getAirports(): Observable<Airport[]> {
    return this.http.get<Airport[]>(this.apiUrl).pipe(
      catchError(error => {
        console.error('Get airports failed', error);
        return throwError(() => new Error('Get airports failed'));
      })
    );
  }

  getAirport(id: number): Observable<Airport> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.get<Airport>(url).pipe(
      catchError(error => {
        console.error('Get airport failed', error);
        return throwError(error);
      })
    );
  }

  addAirport(airport: Airport): Observable<Airport> {
    return this.http.post<Airport>(this.apiUrl, airport, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    }).pipe(
      catchError(this.handleError)
    );
  }

  updateAirport(airport: Airport): Observable<void> {
    const url = `${this.apiUrl}/${airport.id}`;
    return this.http.put<void>(url, airport, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    }).pipe(
      catchError(this.handleError)
    );
  }

  deleteAirport(id: number): Observable<void> {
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
