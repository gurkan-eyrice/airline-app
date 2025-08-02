import { Booking } from './../booking/booking.model'; // Rezervasyon modelini içe aktarın

export interface User {
  id: number; // BaseEntity'den gelen ID
  firstName: string;
  lastName: string;
  email: string;
  passwordHash: string;
  phoneNumber: string;
  dateOfBirth: Date;
  role: string;

  // İlişki özellikleri
  bookings?: Booking[]; // Opsiyonel, çünkü her zaman veri ile birlikte gelmeyebilir
}
