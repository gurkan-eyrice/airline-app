import { Seat } from './../seat/seat.model';        // Seat modelini import et
import { Booking } from './../booking/booking.model';  // Booking modelini import et

export interface Flight {
  id: number;                // BaseEntity'den gelen ID
  flightNumber: string;       // Uçuş numarası
  airline: string;            // Hangi havayolu şirketine ait
  origin: string;             // Kalkış yeri
  destination: string;        // Varış yeri
  departureTime: Date;        // Kalkış zamanı
  arrivalTime: Date;          // Varış zamanı
  duration: string;           // Uçuş süresi
  capacity: number;           // Uçağın kapasitesi
  availableSeats: number;     // Mevcut boş koltuk sayısı
  price: number;              // Uçuş ücreti

  // Navigation Properties
  seats?: Seat[];             // Uçuşun koltukları
  bookings?: Booking[];       // Uçuş için yapılan rezervasyonlar
}
