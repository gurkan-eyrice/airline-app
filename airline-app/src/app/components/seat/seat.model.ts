import { Flight } from './../flight/flight.model'; // Rezervasyon modelini içe aktarın


export interface Seat {
    id: number;          // BaseEntity'den gelen ID özelliği
    flightId: number;     // FlightId alanı
    seatNumber: string;   // Koltuk numarası
    class: string;        // Uçuş sınıfı (Ekonomi, Business, vs.)
    isReserved: boolean;  // Koltuk rezervasyon durumu
  
    // Navigation Properties
    flight?: Flight;      // Flight ile olan ilişki (Opsiyonel olabilir)
  }
  