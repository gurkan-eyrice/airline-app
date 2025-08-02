import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PassengerService } from '../../services/passenger.service';
import { Passenger } from './passenger.model'; // Yolcu modelinizin yolu

@Component({
  selector: 'app-edit-passenger',
  templateUrl: './edit-passenger.component.html',
  styleUrls: ['./edit-passenger.component.scss']
})
export class EditPassengerComponent implements OnInit {
  passenger: Passenger;

  constructor(
    private passengerService: PassengerService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.passenger = {
      id: 0, // Varsayılan değer
      bookingId: 0,
      firstName: '',
      lastName: '',
      dateOfBirth: new Date(),
      passportNumber: '',
      nationality: ''
    };
  }

  ngOnInit(): void {
    this.loadPassenger();
  }

  loadPassenger(): void {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.passengerService.getPassenger(id).subscribe(passenger => {
      this.passenger = passenger;
    });
  }

  savePassenger(): void {
    if (this.passenger.id) {
      this.passengerService.updatePassenger(this.passenger).subscribe(() => {
        this.router.navigate(['/passengers']);
      });
    } else {
      this.passengerService.addPassenger(this.passenger).subscribe(() => {
        this.router.navigate(['/passengers']);
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/passengers']);
  }
}
