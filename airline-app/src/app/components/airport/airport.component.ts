import { Component, OnInit } from '@angular/core';
import { AirportService } from '../../services/airport.service'; // AirportService'yi içe aktarın
import { Airport } from '../../components/airport/airport.model'; // Airport modelini içe aktarın

@Component({
  selector: 'app-airport',
  templateUrl: './airport.component.html',
  styleUrls: ['./airport.component.scss']
})
export class AirportComponent implements OnInit {
  airports: Airport[] = []; // Tip güvenliği için Airport[] kullanın
  newAirport: Airport = {
    id: 0,
    name: '',
    city: '',
    country: '',
    iataCode: ''
  };

  constructor(private airportService: AirportService) {}

  ngOnInit(): void {
    this.loadAirports(); // Component başlatıldığında loadAirports metodunu çağırın
  }

  loadAirports(): void {
    this.airportService.getAirports().subscribe(
      (data: Airport[]) => {
        this.airports = data;
        console.log('Airports loaded:', data);
      },
      (error) => console.error('Hata:', error)
    );
  }

  deleteAirport(id: number): void {
    this.airportService.deleteAirport(id).subscribe(
      () => {
        this.airports = this.airports.filter(airport => airport.id !== id);
      },
      (error) => console.error('Hata:', error)
    );
  }

  editAirport(id: number): void {
    // Airport düzenleme işlemi
    console.log('Edit airport', id);
  }

  addAirport(): void {
    this.airportService.addAirport(this.newAirport).subscribe(
      (airport) => {
        this.airports.push(airport);
        this.newAirport = { id: 0, name: '', city: '', country: '', iataCode: '' };
      },
      (error) => console.error('Hata:', error)
    );
  }
}
