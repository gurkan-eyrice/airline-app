import { Booking } from './../booking/booking.model';  // Booking modelini import et

export interface Passenger {
  id: number;                // Passenger ID (BaseEntity'den geliyor olabilir)
  bookingId: number;         // BookingId, hangi rezervasyona ait olduğunu gösterir
  firstName: string;         // Yolcunun adı
  lastName: string;          // Yolcunun soyadı
  dateOfBirth: Date;         // Yolcunun doğum tarihi
  passportNumber: string;    // Yolcunun pasaport numarası
  nationality: string;       // Yolcunun uyruk bilgisi

  // Navigation Property
  booking?: Booking;         // Booking ile olan ilişki (Opsiyonel olarak tanımlanabilir)
}
