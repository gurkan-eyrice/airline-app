import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FlightService } from '../../services/flight.service';
import { Flight } from '../flight/flight.model';

@Component({
  selector: 'app-edit-flight',
  templateUrl: './edit-flight.component.html',
  styleUrls: ['./edit-flight.component.scss']
})
export class EditFlightComponent implements OnInit {
  flight: Flight;
  
  constructor(
    private flightService: FlightService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.flight = {
      id: 0, // Varsayılan değer
      flightNumber: '',
      airline: '',
      origin: '',
      destination: '',
      departureTime: new Date(),
      arrivalTime: new Date(),
      duration: '',
      capacity: 0,
      availableSeats: 0,
      price: 0
    };
  }

  ngOnInit(): void {
    this.loadFlight();
  }

  loadFlight(): void {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.flightService.getFlight(id).subscribe(flight => {
      this.flight = flight;
    });
  }

  saveFlight(): void {
    if (this.flight.id) {
      this.flightService.updateFlight(this.flight).subscribe(() => {
        this.router.navigate(['/flights']);
      });
    } else {
      this.flightService.addFlight(this.flight).subscribe(() => {
        this.router.navigate(['/flights']);
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/flights']);
  }
}
