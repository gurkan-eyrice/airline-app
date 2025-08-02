import { Component, OnInit } from '@angular/core';
import { BookingService } from '../../services/booking.service'; // BookingService'yi içe aktarın
import { Booking } from '../../components/booking/booking.model'; // Booking modelini içe aktarın

@Component({
  selector: 'app-booking',
  templateUrl: './booking.component.html',
  styleUrls: ['./booking.component.scss']
})
export class BookingComponent implements OnInit {
  bookings: Booking[] = []; // Tip güvenliği için Booking[] kullanın
  newBooking: Booking = {
    id: 0, // Eğer id opsiyonel ise, id: undefined olarak da tanımlanabilir
    userId: 0,
    flightId: 0,
    bookingDate: new Date(),
    status: 'Confirmed', // Varsayılan durumu belirleyin
    totalPrice: 0
  };

  constructor(private bookingService: BookingService) {}

  ngOnInit(): void {
    this.loadBookings(); // Component başlatıldığında loadBookings metodunu çağırın
  }

  loadBookings(): void {
    this.bookingService.getBookings().subscribe(
      (data: Booking[]) => {
        this.bookings = data;
        console.log('Bookings loaded:', data);
      },
      (error) => console.error('Hata:', error)
    );
  }

  deleteBooking(id: number): void {
    this.bookingService.deleteBooking(id).subscribe(
      () => {
        this.bookings = this.bookings.filter(booking => booking.id !== id);
      },
      (error) => console.error('Hata:', error)
    );
  }

  editBooking(id: number): void {
    // Booking düzenleme işlemi
    console.log('Edit booking', id);
  }

  addBooking(): void {
    this.bookingService.addBooking(this.newBooking).subscribe(
      (booking) => {
        this.bookings.push(booking);
        // Yeni rezervasyon nesnesini sıfırlayın
        this.newBooking = { id: 0, userId: 0, flightId: 0, bookingDate: new Date(), status: 'Confirmed', totalPrice: 0 };
      },
      (error) => console.error('Hata:', error)
    );
  }
}
