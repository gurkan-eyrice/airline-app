import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BookingService } from '../../services/booking.service';
import { Booking } from '../booking/booking.model';
import { UserService } from '../../services/user.service';
import { FlightService } from '../../services/flight.service';
import { User } from '../user/user.model';
import { Flight } from '../flight/flight.model';

@Component({
  selector: 'app-edit-booking',
  templateUrl: './edit-booking.component.html',
  styleUrls: ['./edit-booking.component.scss']
})
export class EditBookingComponent implements OnInit {
  booking: Booking | undefined; // Rezervasyon verisi
  users: User[] = []; // Kullanıcı listesi
  flights: Flight[] = []; // Uçuş listesi
  isLoading = true; // Yüklenme durumu
  errorMessage: string | undefined; // Hata mesajı

  constructor(
    private bookingService: BookingService,
    private userService: UserService,
    private flightService: FlightService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadBooking();
    this.loadUsers();
    this.loadFlights();
  }

  // Rezervasyon verisini yükle
  loadBooking(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.bookingService.getBooking(+id).subscribe(
        (data: Booking) => {
          this.booking = data;
          this.isLoading = false;
        },
        (error) => {
          console.error('Error loading booking:', error);
          this.errorMessage = 'Failed to load booking details.';
          this.isLoading = false;
        }
      );
    } else {
      this.errorMessage = 'Invalid booking ID.';
      this.isLoading = false;
    }
  }

  // Kullanıcı verilerini yükle
  loadUsers(): void {
    this.userService.getUsers().subscribe(
      (data: User[]) => {
        this.users = data;
      },
      (error) => {
        console.error('Error loading users:', error);
      }
    );
  }

  // Uçuş verilerini yükle
  loadFlights(): void {
    this.flightService.getFlights().subscribe(
      (data: Flight[]) => {
        this.flights = data;
      },
      (error) => {
        console.error('Error loading flights:', error);
      }
    );
  }

  // Rezervasyon verisini güncelle
  saveChanges(): void {
    if (this.booking) {
      this.bookingService.updateBooking(this.booking).subscribe(
        () => {
          // Güncellemeler başarılıysa
          this.router.navigate(['/bookings']);
        },
        (error) => {
          // Hata mesajını ekrana bas
          this.errorMessage = 'Error updating booking. Please try again.';
          console.error('Error updating booking:', error);
        }
      );
    }
  }
}
