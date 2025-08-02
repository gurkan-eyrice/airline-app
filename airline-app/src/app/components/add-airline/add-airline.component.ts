import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AirlineService } from '../../services/airline.service';

@Component({
  selector: 'app-add-airline',
  templateUrl: './add-airline.component.html',
  styleUrls: ['./add-airline.component.scss']
})
export class AddAirlineComponent implements OnInit {
  airlineForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private airlineService: AirlineService,
    private router: Router
  ) {
    // Formu başlatma
    this.airlineForm = this.fb.group({
      Name: ['', Validators.required],
      Country: ['', Validators.required],
      IATACode: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    // Bileşen başlatıldığında yapılacak işlemler
  }

  onSubmit(): void {
    if (this.airlineForm.valid) {
      // Form verilerini al
      const newAirline = this.airlineForm.value;

      // AirlineService aracılığıyla API'ye veri gönder
      this.airlineService.addAirline(newAirline).subscribe(
        () => {
          // Başarılı olursa airline sayfasına yönlendir
          this.router.navigate(['/airlines']);
        },
        (error) => {
          // Hata durumunda hata mesajını konsola yazdır
          console.error('Error adding airline:', error);
        }
      );
    } else {
      // Form geçerli değilse hata mesajını konsola yazdır
      console.error('Form is not valid');
    }
  }

  cancel(): void {
    this.router.navigate(['/airlines']); // Booking sayfasına yönlendir
  }
}
