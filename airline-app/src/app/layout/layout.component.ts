import { Component } from '@angular/core';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.css']
})
export class LayoutComponent {
  title = 'Flight Ticket Booking';

  flights = [
    { number: 'TK123', origin: 'Istanbul', destination: 'London', departureTime: new Date(), arrivalTime: new Date() },
    { number: 'THY789', origin: 'Ankara', destination: 'Berlin', departureTime: new Date(), arrivalTime: new Date() }
  ];
}
