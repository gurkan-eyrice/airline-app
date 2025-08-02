import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { SeatService } from '../../services/seat.service';
import { FlightService } from '../../services/flight.service';
import { Seat } from '../seat/seat.model';
import { Flight } from '../flight/flight.model';

@Component({
  selector: 'app-add-seat',
  templateUrl: './add-seat.component.html',
  styleUrls: ['./add-seat.component.scss']
})
export class AddSeatComponent implements OnInit {
  seat: Seat = {
    id: 0,
    flightId: 0,
    seatNumber: '',
    class: '',
    isReserved: false
  };
  flights: Flight[] = [];

  constructor(
    private seatService: SeatService,
    private flightService: FlightService
  ) {}

  ngOnInit(): void {
    this.loadFlights();
  }

  loadFlights(): void {
    this.flightService.getFlights().subscribe(flights => {
      this.flights = flights;
    });
  }

  saveSeat(form: NgForm): void {
    if (form.valid) {
      this.seatService.addSeat(this.seat).subscribe(
        response => {
          console.log('Seat added successfully:', response);
          form.reset(); // Formu temizle
          this.seat = { // Yeni bir seat nesnesi oluştur
            id: 0,
            flightId: 0,
            seatNumber: '',
            class: '',
            isReserved: false
          };
        },
        error => {
          console.error('Error adding seat:', error);
        }
      );
    }
  }

  cancel(): void {
    console.log('Seat addition canceled.');
  }
}
