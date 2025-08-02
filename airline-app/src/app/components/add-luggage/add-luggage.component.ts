import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { LuggageService } from '../../services/luggage.service';
import { PassengerService } from '../../services/passenger.service';
import { Luggage } from '../luggage/luggage.model';
import { Passenger } from '../passenger/passenger.model';

@Component({
  selector: 'app-add-luggage',
  templateUrl: './add-luggage.component.html',
  styleUrls: ['./add-luggage.component.scss']
})
export class AddLuggageComponent implements OnInit {
  luggage: Luggage = {
    id: 0,
    passengerId: 0,
    weight: 0,
    luggageType: '',
    price: 0
  };
  passengers: Passenger[] = [];

  constructor(
    private luggageService: LuggageService,
    private passengerService: PassengerService
  ) {}

  ngOnInit(): void {
    this.loadPassengers();
  }

  loadPassengers(): void {
    this.passengerService.getPassengers().subscribe(passengers => {
      this.passengers = passengers;
    });
  }

  saveLuggage(form: NgForm): void {
    if (form.valid) {
      this.luggageService.addLuggage(this.luggage).subscribe(
        response => {
          console.log('Luggage added successfully:', response);
          form.reset(); // Formu temizle
          this.luggage = { // Yeni bir luggage nesnesi oluştur
            id: 0,
            passengerId: 0,
            weight: 0,
            luggageType: '',
            price: 0
          };
        },
        error => {
          console.error('Error adding luggage:', error);
        }
      );
    }
  }

  cancel(): void {
    console.log('Luggage addition canceled.');
  }
}
