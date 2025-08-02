import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { BookingService } from '../../services/booking.service';
import { UserService } from '../../services/user.service';
import { FlightService } from '../../services/flight.service';
import { User } from '../user/user.model'; // Kullanıcı modelini içe aktarın
import { Flight } from '../flight/flight.model'; // Uçuş modelini içe aktarın

@Component({
  selector: 'app-add-booking',
  templateUrl: './add-booking.component.html',
  styleUrls: ['./add-booking.component.scss']
})
export class AddBookingComponent implements OnInit {
  bookingForm: FormGroup;
  users: User[] = [];
  flights: Flight[] = [];

  constructor(
    private fb: FormBuilder,
    private bookingService: BookingService,
    private userService: UserService,
    private flightService: FlightService,
    private router: Router
  ) {
    // Formu başlatma
    this.bookingForm = this.fb.group({
      UserId: ['', Validators.required],
      FlightId: ['', Validators.required],
      BookingDate: ['', Validators.required],
      Status: ['Confirmed', Validators.required],
      TotalPrice: ['', [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    this.loadUsers();
    this.loadFlights();
  }

  loadUsers(): void {
    this.userService.getUsers().subscribe(
      (data: User[]) => {
        this.users = data;
      },
      (error) => {
        console.error('Error fetching users:', error);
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

  onSubmit(): void {
    if (this.bookingForm.valid) {
      const newBooking = this.bookingForm.value;
      const bookingDate = new Date(this.bookingForm.value.BookingDate);
      const formattedDate = bookingDate.toISOString(); // ISO formatına çevir
      newBooking.BookingDate = formattedDate;

      console.log('Booking to be sent:', newBooking);
  
      this.bookingService.addBooking(newBooking).subscribe(
        () => {
          // Başarı durumunda yönlendirme yap
          this.router.navigate(['/bookings']);
          console.log('Booking added successfully');
        },
        (error) => {
          console.error('Error adding booking:', error);
          alert('Error adding booking. Please try again.'); // Hata mesajı
        }
      );
    } else {
      console.error('Form is not valid');
      alert('Please fill in all required fields.'); // Geçersiz form durumu
    }
  }
  

  cancel(): void {
    this.router.navigate(['/bookings']);
  }
  
}
