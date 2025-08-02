import { User } from './../user/user.model'; // Kullanıcı modelini içe aktarın
import { Flight } from './../flight/flight.model'; // Uçuş modelini içe aktarın
import { Passenger } from './../passenger/passenger.model'; // Yolcu modelini içe aktarın

export type BookingStatus = 'Confirmed' | 'Pending' | 'Cancelled';

export interface Booking {
  id: number;
  userId: number;
  flightId: number;
  bookingDate: Date;
  status: BookingStatus;
  totalPrice: number;

  // İlişki özellikleri
  user?: User;
  flight?: Flight;
  passengers?: Passenger[];
}