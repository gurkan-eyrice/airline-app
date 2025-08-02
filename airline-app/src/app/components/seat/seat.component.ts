import { Component, OnInit } from '@angular/core';
import { SeatService } from '../../services/seat.service';
import { FlightService } from '../../services/flight.service';
import { Seat } from './seat.model'; // Koltuk modelinizin yolu
import { Flight } from '../flight/flight.model'; // Uçuş modelinizin yolu

@Component({
  selector: 'app-seat',
  templateUrl: './seat.component.html',
  styleUrls: ['./seat.component.scss']
})
export class SeatComponent implements OnInit {
  seats: Seat[] = [];
  flights: Flight[] = [];
  selectedSeat: Seat | null = null;

  constructor(
    private seatService: SeatService,
    private flightService: FlightService
  ) {}

  ngOnInit(): void {
    this.loadSeats();
    this.loadFlights();
  }

  loadSeats(): void {
    this.seatService.getSeats().subscribe(
      (data: Seat[]) => {
        this.seats = data;
      },
      (error) => {
        console.error('Error fetching seats:', error);
      }
    );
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

  addSeat(): void {
    this.selectedSeat = {id: 0, flightId: 0, seatNumber: '', class: '', isReserved: false}; // Varsayılan değerler
  }

  editSeat(id: number): void {
    this.seatService.getSeat(id).subscribe(
      (seat: Seat) => {
        this.selectedSeat = seat;
      },
      (error) => {
        console.error('Error fetching seat:', error);
      }
    );
  }

  saveSeat(): void {
    if (this.selectedSeat) {
      if (this.selectedSeat.id) {
        this.seatService.updateSeat(this.selectedSeat).subscribe(
          () => {
            this.loadSeats();
            this.cancel();
          },
          (error) => {
            console.error('Error updating seat:', error);
          }
        );
      } else {
        this.seatService.addSeat(this.selectedSeat).subscribe(
          () => {
            this.loadSeats();
            this.cancel();
          },
          (error) => {
            console.error('Error adding seat:', error);
          }
        );
      }
    }
  }

  deleteSeat(id: number): void {
    this.seatService.deleteSeat(id).subscribe(
      () => {
        this.loadSeats();
      },
      (error) => {
        console.error('Error deleting seat:', error);
      }
    );
  }

  cancel(): void {
    this.selectedSeat = null;
  }
}
