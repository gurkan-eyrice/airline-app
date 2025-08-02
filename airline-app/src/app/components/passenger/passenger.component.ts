import { Component, OnInit } from '@angular/core';
import { PassengerService } from '../../services/passenger.service';
import { BookingService } from '../../services/booking.service';
import { Passenger } from './passenger.model'; // Model dosyanızın yolu
import { Booking } from '../booking/booking.model'; // Rezervasyon modelinizin yolu

@Component({
  selector: 'app-passenger',
  templateUrl: './passenger.component.html',
  styleUrls: ['./passenger.component.scss']
})
export class PassengerComponent implements OnInit {
  passengers: Passenger[] = [];
  bookings: Booking[] = [];
  selectedPassenger: Passenger | null = null;

  constructor(
    private passengerService: PassengerService,
    private bookingService: BookingService
  ) {}

  ngOnInit(): void {
    this.loadPassengers();
    this.loadBookings();
  }

  loadPassengers(): void {
    this.passengerService.getPassengers().subscribe(
      (data: Passenger[]) => {
        this.passengers = data;
      },
      (error) => {
        console.error('Error fetching passengers:', error);
      }
    );
  }

  loadBookings(): void {
    this.bookingService.getBookings().subscribe(
      (data: Booking[]) => {
        this.bookings = data;
      },
      (error) => {
        console.error('Error fetching bookings:', error);
      }
    );
  }

  addPassenger(): void {
    this.selectedPassenger = {
      id: 0,
      bookingId: 0,
      firstName: '',
      lastName: '',
      dateOfBirth: new Date(),
      passportNumber: '',
      nationality: ''
    }; // Varsayılan değerler
  }

  editPassenger(id: number): void {
    this.passengerService.getPassenger(id).subscribe(
      (passenger: Passenger) => {
        this.selectedPassenger = passenger;
      },
      (error) => {
        console.error('Error fetching passenger:', error);
      }
    );
  }

  savePassenger(): void {
    if (this.selectedPassenger) {
      if (this.selectedPassenger.id) {
        this.passengerService.updatePassenger(this.selectedPassenger).subscribe(
          () => {
            this.loadPassengers();
            this.cancel();
          },
          (error) => {
            console.error('Error updating passenger:', error);
          }
        );
      } else {
        this.passengerService.addPassenger(this.selectedPassenger).subscribe(
          () => {
            this.loadPassengers();
            this.cancel();
          },
          (error) => {
            console.error('Error adding passenger:', error);
          }
        );
      }
    }
  }

  deletePassenger(id: number): void {
    this.passengerService.deletePassenger(id).subscribe(
      () => {
        this.loadPassengers();
      },
      (error) => {
        console.error('Error deleting passenger:', error);
      }
    );
  }

  cancel(): void {
    this.selectedPassenger = null;
  }
}
