import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Airline } from '../components/airline/airline.model';

@Injectable({
  providedIn: 'root'
})
export class AirlineService {
  private apiUrl = 'https://localhost:7296/api/airlines'; // API URL

  constructor(private http: HttpClient) {}

  getAirlines(): Observable<Airline[]> {
    return this.http.get<Airline[]>(this.apiUrl).pipe(
      catchError(error => {
        console.error('Get airlines failed', error);
        return throwError(error);
      })
    );
  }

  getAirline(id: number): Observable<Airline> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.get<Airline>(url).pipe(
      catchError(error => {
        console.error('Get airline failed', error);
        return throwError(error);
      })
    );
  }

  addAirline(airline: Airline): Observable<Airline> {
    return this.http.post<Airline>(this.apiUrl, airline, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    }).pipe(
      catchError(error => {
        console.error('Add airline failed', error);
        return throwError(error);
      })
    );
  }

  updateAirline(airline: Airline): Observable<void> {
    const url = `${this.apiUrl}/${airline.id}`;
    return this.http.put<void>(url, airline, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    }).pipe(
      catchError(error => {
        console.error('Update airline failed', error);
        return throwError(error);
      })
    );
  }

  deleteAirline(id: number): Observable<void> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.delete<void>(url).pipe(
      catchError(error => {
        console.error('Delete airline failed', error);
        return throwError(error);
      })
    );
  }
}
