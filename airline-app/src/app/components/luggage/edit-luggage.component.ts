import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LuggageService } from '../../services/luggage.service';
import { PassengerService } from '../../services/passenger.service';
import { Luggage } from './luggage.model';
import { Passenger } from '../passenger/passenger.model';

@Component({
  selector: 'app-edit-luggage',
  templateUrl: './edit-luggage.component.html',
  styleUrls: ['./edit-luggage.component.scss']
})
export class EditLuggageComponent implements OnInit {
  luggage: Luggage;
  passengers: Passenger[] = [];

  constructor(
    private luggageService: LuggageService,
    private passengerService: PassengerService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.luggage = {
      id: 0, // Varsayılan değer
      passengerId: 0,
      weight: 0,
      luggageType: '',
      price: 0
    };
  }

  ngOnInit(): void {
    this.loadPassengers();
    this.loadLuggage();
  }

  loadPassengers(): void {
    this.passengerService.getPassengers().subscribe(passengers => {
      this.passengers = passengers;
    });
  }

  loadLuggage(): void {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.luggageService.getLuggage(id).subscribe(luggage => {
      this.luggage = luggage;
    });
  }

  saveLuggage(): void {
    if (this.luggage.id) {
      this.luggageService.updateLuggage(this.luggage).subscribe(() => {
        this.router.navigate(['/luggages']);
      });
    } else {
      this.luggageService.addLuggage(this.luggage).subscribe(() => {
        this.router.navigate(['/luggages']);
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/luggages']);
  }
}
