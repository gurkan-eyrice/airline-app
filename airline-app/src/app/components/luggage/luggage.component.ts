import { Component, OnInit } from '@angular/core';
import { LuggageService } from '../../services/luggage.service';
import { PassengerService } from '../../services/passenger.service';
import { Luggage } from './luggage.model'; // Model dosyanızın yolu
import { Passenger } from '../passenger/passenger.model'; // Yolcu modelinizin yolu

@Component({
  selector: 'app-luggage',
  templateUrl: './luggage.component.html',
  styleUrls: ['./luggage.component.scss']
})
export class LuggageComponent implements OnInit {
  luggages: Luggage[] = [];
  passengers: Passenger[] = [];
  selectedLuggage: Luggage | null = null;

  constructor(
    private luggageService: LuggageService,
    private passengerService: PassengerService
  ) {}

  ngOnInit(): void {
    this.loadLuggages();
    this.loadPassengers();
  }

  loadLuggages(): void {
    this.luggageService.getLuggages().subscribe(
      (data: Luggage[]) => {
        this.luggages = data;
      },
      (error) => {
        console.error('Error fetching luggages:', error);
      }
    );
  }

  loadPassengers(): void {
    this.passengerService.getPassengers().subscribe(
      (data: Passenger[]) => {
        this.passengers = data;
      },
      (error) => {
        console.error('Error fetching passengers:', error);
      }
    );
  }

  addLuggage(): void {
    this.selectedLuggage = { id: 0, passengerId: 0, weight: 0, luggageType: '', price: 0 }; // Varsayılan değerler
  }

  editLuggage(id: number): void {
    this.luggageService.getLuggage(id).subscribe(
      (luggage: Luggage) => {
        this.selectedLuggage = luggage;
      },
      (error) => {
        console.error('Error fetching luggage:', error);
      }
    );
  }

  saveLuggage(): void {
    if (this.selectedLuggage) {
      if (this.selectedLuggage.id) {
        this.luggageService.updateLuggage(this.selectedLuggage).subscribe(
          () => {
            this.loadLuggages();
            this.cancel();
          },
          (error) => {
            console.error('Error updating luggage:', error);
          }
        );
      } else {
        this.luggageService.addLuggage(this.selectedLuggage).subscribe(
          () => {
            this.loadLuggages();
            this.cancel();
          },
          (error) => {
            console.error('Error adding luggage:', error);
          }
        );
      }
    }
  }

  deleteLuggage(id: number): void {
    this.luggageService.deleteLuggage(id).subscribe(
      () => {
        this.loadLuggages();
      },
      (error) => {
        console.error('Error deleting luggage:', error);
      }
    );
  }

  cancel(): void {
    this.selectedLuggage = null;
  }
}
