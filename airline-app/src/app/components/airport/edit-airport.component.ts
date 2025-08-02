import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AirportService } from '../../services/airport.service';
import { Airport } from '../airport/airport.model';

@Component({
  selector: 'app-edit-airport',
  templateUrl: './edit-airport.component.html',
  styleUrls: ['./edit-airport.component.scss']
})
export class EditAirportComponent implements OnInit {
  airport: Airport | undefined; // Havayolu verisi
  isLoading = true; // Yüklenme durumu
  errorMessage: string | undefined; // Hata mesajı

  constructor(
    private airportService: AirportService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadAirport();
  }

  // Havayolu verisini yükle
  loadAirport(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.airportService.getAirport(+id).subscribe(
        (data: Airport) => {
          this.airport = data;
          this.isLoading = false;
        },
        (error) => {
          console.error('Error loading airport:', error);
          this.errorMessage = 'Failed to load airport details.';
          this.isLoading = false;
        }
      );
    } else {
      this.errorMessage = 'Invalid airport ID.';
      this.isLoading = false;
    }
  }

  // Havayolu verisini güncelle
  saveChanges(): void {
    if (this.airport) {
      this.airportService.updateAirport(this.airport).subscribe(
        () => {
          // Güncellemeler başarılıysa
          this.router.navigate(['/airports']);
        },
        (error) => {
          // Hata mesajını ekrana bas
          this.errorMessage = 'Error updating airport. Please try again.';
          console.error('Error updating airport:', error);
        }
      );
    }
  }
  
  
}
