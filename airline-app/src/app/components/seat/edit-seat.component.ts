import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SeatService } from '../../services/seat.service';
import { FlightService } from '../../services/flight.service';
import { Seat } from './seat.model'; // Koltuk modelinizin yolu
import { Flight } from '../flight/flight.model'; // Uçuş modelinizin yolu

@Component({
  selector: 'app-edit-seat',
  templateUrl: './edit-seat.component.html',
  styleUrls: ['./edit-seat.component.scss']
})
export class EditSeatComponent implements OnInit {
  seat: Seat;
  flights: Flight[] = [];

  constructor(
    private seatService: SeatService,
    private flightService: FlightService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.seat = {
      id: 0, // Varsayılan değer
      flightId: 0,
      seatNumber: '',
      class: '',
      isReserved: false
    };
  }

  ngOnInit(): void {
    this.loadFlights();
    this.loadSeat();
  }

  loadFlights(): void {
    this.flightService.getFlights().subscribe(flights => {
      this.flights = flights;
    });
  }

  loadSeat(): void {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.seatService.getSeat(id).subscribe(seat => {
      this.seat = seat;
    });
  }

  saveSeat(): void {
    if (this.seat.id) {
      this.seatService.updateSeat(this.seat).subscribe(() => {
        this.router.navigate(['/seats']);
      });
    } else {
      this.seatService.addSeat(this.seat).subscribe(() => {
        this.router.navigate(['/seats']);
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/seats']);
  }
}
