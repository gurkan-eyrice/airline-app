import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AirportService } from '../../services/airport.service';

@Component({
  selector: 'app-add-airport',
  templateUrl: './add-airport.component.html',
  styleUrls: ['./add-airport.component.scss']
})
export class AddAirportComponent implements OnInit {
  airportForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private airportService: AirportService,
    private router: Router
  ) {
    // Formu başlatma
    this.airportForm = this.fb.group({
      Name: ['', Validators.required],
      City: ['', Validators.required],
      Country: ['', Validators.required],
      IATACode: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    // Bileşen başlatıldığında yapılacak işlemler
  }

  onSubmit(): void {
    if (this.airportForm.valid) {
      // Form verilerini al
      const newAirport = this.airportForm.value;

      // AirportService aracılığıyla API'ye veri gönder
      this.airportService.addAirport(newAirport).subscribe(
        () => {
          // Başarılı olursa airport sayfasına yönlendir
          this.router.navigate(['/airports']);
        },
        (error) => {
          // Hata durumunda hata mesajını konsola yazdır
          console.error('Error adding airport:', error);
        }
      );
    } else {
      // Form geçerli değilse hata mesajını konsola yazdır
      console.error('Form is not valid');
    }
  }

  cancel(): void {
    this.router.navigate(['/airports']); // Booking sayfasına yönlendir
  }
}
