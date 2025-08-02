import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { FlightService } from '../../services/flight.service';
import { AirlineService } from '../../services/airline.service';
import { Flight } from '../flight/flight.model';
import { Airline } from '../airline/airline.model';

@Component({
  selector: 'app-add-flight',
  templateUrl: './add-flight.component.html',
  styleUrls: ['./add-flight.component.scss']
})
export class AddFlightComponent implements OnInit {
  flight: Flight = {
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
    price: 0
  };
  airlines: Airline[] = [];

  constructor(
    private flightService: FlightService,
    private airlineService: AirlineService
  ) {}

  ngOnInit(): void {
    this.loadAirlines();
  }

  loadAirlines(): void {
    this.airlineService.getAirlines().subscribe(airlines => {
      this.airlines = airlines;
    });
  }

  saveFlight(form: NgForm): void {
    if (form.valid) {
      this.flightService.addFlight(this.flight).subscribe(
        response => {
          console.log('Flight added successfully:', response);
          form.reset(); // Formu temizle
          this.flight = { // Yeni bir flight nesnesi oluştur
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
            price: 0
          };
        },
        error => {
          console.error('Error adding flight:', error);
        }
      );
    }
  }

  cancel(): void {
    console.log('Flight addition canceled.');
  }
}
