import { Component, OnInit } from '@angular/core';
import { FlightService } from '../../services/flight.service';
import { Flight } from './flight.model'; // Model dosyanızın yolu
import { Booking } from '../booking/booking.model'; // Rezervasyon modelinizin yolu

@Component({
  selector: 'app-flight',
  templateUrl: './flight.component.html',
  styleUrls: ['./flight.component.scss']
})
export class FlightComponent implements OnInit {
  flights: Flight[] = [];
  selectedFlight: Flight | null = null;
  errorMessage: string | null = null;

  constructor(private flightService: FlightService) {}

  ngOnInit(): void {
    this.loadFlights();
  }

  loadFlights(): void {
    this.flightService.getFlights().subscribe(
      (data: Flight[]) => {
        this.flights = data;
      },
      (error) => {
        console.error('Error fetching flights:', error);
      }
    );
  }

  addFlight(): void {
    this.selectedFlight = {
      id: 0,
      flightNumber: '',
      airline: '',
      origin: '',
      destination: '',
      departureTime: new Date(),
      arrivalTime: new Date(),
      duration: '',
      capacity: 0,
      availableSeats: 0,
      price: 0,
      seats: [],
      bookings: []
    }; // Varsayılan değerler
  }

  editFlight(id: number): void {
    this.flightService.getFlight(id).subscribe(
      (flight: Flight) => {
        this.selectedFlight = flight;
      },
      (error) => {
        console.error('Error fetching flight:', error);
      }
    );
  }

  saveFlight(): void {
    if (this.selectedFlight) {
      if (this.selectedFlight.id) {
        this.flightService.updateFlight(this.selectedFlight).subscribe(
          () => {
            this.loadFlights();
            this.cancel();
          },
          (error) => {
            console.error('Error updating flight:', error);
          }
        );
      } else {
        this.flightService.addFlight(this.selectedFlight).subscribe(
          () => {
            this.loadFlights();
            this.cancel();
          },
          (error) => {
            console.error('Error adding flight:', error);
          }
        );
      }
    }
  }

  deleteFlight(id: number): void {
    this.flightService.deleteFlight(id).subscribe(
      () => {
        this.loadFlights();
      },
      (error) => {
        console.error('Error deleting flight:', error);
      }
    );
  }

  cancel(): void {
    this.selectedFlight = null;
  }
}
