import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { PassengerService } from '../../services/passenger.service';
import { BookingService } from '../../services/booking.service';
import { Passenger } from '../passenger/passenger.model';
import { Booking } from '../booking/booking.model';

@Component({
  selector: 'app-add-passenger',
  templateUrl: './add-passenger.component.html',
  styleUrls: ['./add-passenger.component.scss']
})
export class AddPassengerComponent implements OnInit {
  passenger: Passenger = {
    id: 0,
    bookingId: 0,
    firstName: '',
    lastName: '',
    dateOfBirth: new Date(),
    passportNumber: '',
    nationality: ''
  };
  bookings: Booking[] = [];

  constructor(
    private passengerService: PassengerService,
    private bookingService: BookingService
  ) {}

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings(): void {
    this.bookingService.getBookings().subscribe(bookings => {
      this.bookings = bookings;
    });
  }

  savePassenger(form: NgForm): void {
    if (form.valid) {
      this.passengerService.addPassenger(this.passenger).subscribe(
        response => {
          console.log('Passenger added successfully:', response);
          form.reset(); // Formu temizle
          this.passenger = { // Yeni bir passenger nesnesi oluştur
            id: 0,
            bookingId: 0,
            firstName: '',
            lastName: '',
            dateOfBirth: new Date(),
            passportNumber: '',
            nationality: ''
          };
        },
        error => {
          console.error('Error adding passenger:', error);
        }
      );
    }
  }

  cancel(): void {
    console.log('Passenger addition canceled.');
  }
}
