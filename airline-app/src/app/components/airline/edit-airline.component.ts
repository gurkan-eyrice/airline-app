import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AirlineService } from '../../services/airline.service';
import { Airline } from '../airline/airline.model';

@Component({
  selector: 'app-edit-airline',
  templateUrl: './edit-airline.component.html',
  styleUrls: ['./edit-airline.component.scss']
})
export class EditAirlineComponent implements OnInit {
  airline: Airline | undefined; // Havayolu verisi
  isLoading = true; // Yüklenme durumu
  errorMessage: string | undefined; // Hata mesajı

  constructor(
    private airlineService: AirlineService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadAirline();
  }

  // Havayolu verisini yükle
  loadAirline(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.airlineService.getAirline(+id).subscribe(
        (data: Airline) => {
          this.airline = data;
          this.isLoading = false;
        },
        (error) => {
          console.error('Error loading airline:', error);
          this.errorMessage = 'Failed to load airline details.';
          this.isLoading = false;
        }
      );
    } else {
      this.errorMessage = 'Invalid airline ID.';
      this.isLoading = false;
    }
  }

  // Havayolu verisini güncelle
  saveChanges(): void {
    if (this.airline) {
      this.airlineService.updateAirline(this.airline).subscribe(
        () => {
          // Güncellemeler başarılıysa
          this.router.navigate(['/airlines']);
        },
        (error) => {
          // Hata mesajını ekrana bas
          this.errorMessage = 'Error updating airline. Please try again.';
          console.error('Error updating airline:', error);
        }
      );
    }
  }
  
  
}
