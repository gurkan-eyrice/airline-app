import { Component, OnInit } from '@angular/core';
import { AirlineService } from '../../services/airline.service'; // AirlineService'yi içe aktarın
import { Airline } from '../../components/airline/airline.model'; // Airline modelini içe aktarın

@Component({
  selector: 'app-airline',
  templateUrl: './airline.component.html',
  styleUrls: ['./airline.component.scss']
})
export class AirlineComponent implements OnInit {
  airlines: Airline[] = []; // Tip güvenliği için Airline[] kullanın
  newAirline: Airline = {
    id: 0,
    name: '',
    country: '',
    iataCode: ''
  };

  constructor(private airlineService: AirlineService) {}

  ngOnInit(): void {
    this.loadAirlines(); // Component başlatıldığında loadAirlines metodunu çağırın
  }

  loadAirlines(): void {
    this.airlineService.getAirlines().subscribe(
      (data: Airline[]) => {
        this.airlines = data;
        console.log('Airlines loaded:', data);
      },
      (error) => console.error('Hata:', error)
    );
  }

  deleteAirline(id: number): void {
    this.airlineService.deleteAirline(id).subscribe(
      () => {
        this.airlines = this.airlines.filter(airline => airline.id !== id);
      },
      (error) => console.error('Hata:', error)
    );
  }

  editAirline(id: number): void {
    // Airline düzenleme işlemi
    console.log('Edit airline', id);
  }

  addAirline(): void {
    this.airlineService.addAirline(this.newAirline).subscribe(
      (airline) => {
        this.airlines.push(airline);
        this.newAirline = { id: 0, name: '', country: '', iataCode: '' };
      },
      (error) => console.error('Hata:', error)
    );
  }
}
