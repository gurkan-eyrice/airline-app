import { Passenger } from './../passenger/passenger.model';  // Passenger modelini import et

export interface Luggage {
  id: number;                // Luggage ID (BaseEntity'den geliyor olabilir)
  passengerId: number;       // Hangi yolcuya ait olduğunu gösteren ID
  weight: number;            // Bagajın ağırlığı
  luggageType: string;       // Bagaj türü (örneğin, el bagajı, check-in bagajı)
  price: number;             // Bagajın ücreti

  // Navigation Property
  passenger?: Passenger;     // Passenger ile olan ilişki (Opsiyonel olarak tanımlanabilir)
}
