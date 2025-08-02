import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddAirlineComponent } from './components/add-airline/add-airline.component';
import { AddAirportComponent } from './components/add-airport/add-airport.component';
import { AddBookingComponent } from './components/add-booking/add-booking.component';
import { AddFlightComponent } from './components/add-flight/add-flight.component';
import { AddLuggageComponent } from './components/add-luggage/add-luggage.component';
import { AddPassengerComponent } from './components/add-passenger/add-passenger.component';
import { AddSeatComponent } from './components/add-seat/add-seat.component';
import { AddUserComponent } from './components/add-user/add-user.component';

import { EditAirlineComponent } from './components/airline/edit-airline.component';
import { EditAirportComponent } from './components/airport/edit-airport.component';
import { EditBookingComponent } from './components/booking/edit-booking.component';
import { EditFlightComponent } from './components/flight/edit-flight.component';
import { EditLuggageComponent } from './components/luggage/edit-luggage.component';
import { EditPassengerComponent } from './components/passenger/edit-passenger.component';
import { EditSeatComponent } from './components/seat/edit-seat.component';
import { EditUserComponent } from './components/user/edit-user.component';

import { AirlineComponent } from './components/airline/airline.component';
import { AirportComponent } from './components/airport/airport.component';
import { BookingComponent } from './components/booking/booking.component';
import { FlightComponent } from './components/flight/flight.component';
import { LuggageComponent } from './components/luggage/luggage.component';
import { PassengerComponent } from './components/passenger/passenger.component';
import { SeatComponent } from './components/seat/seat.component';
import { UserComponent } from './components/user/user.component';

const routes: Routes = [
  { path: 'add-airline', component: AddAirlineComponent },
  { path: 'add-airport', component: AddAirportComponent },
  { path: 'add-booking', component: AddBookingComponent },
  { path: 'add-flight', component: AddFlightComponent },
  { path: 'add-luggage', component: AddLuggageComponent },
  { path: 'add-passenger', component: AddPassengerComponent },
  { path: 'add-seat', component: AddSeatComponent },
  { path: 'add-user', component: AddUserComponent },


  { path: 'edit-airline/:id', component: EditAirlineComponent },
  { path: 'edit-airport/:id', component: EditAirportComponent },
  { path: 'edit-booking/:id', component: EditBookingComponent },
  { path: 'edit-flight/:id', component: EditFlightComponent },
  { path: 'edit-luggage/:id', component: EditLuggageComponent },
  { path: 'edit-passenger/:id', component: EditPassengerComponent },
  { path: 'edit-seat/:id', component: EditSeatComponent },
  { path: 'edit-user/:id', component: EditUserComponent },

  { path: 'airlines', component: AirlineComponent },
  { path: 'airports', component: AirportComponent },
  { path: 'bookings', component: BookingComponent },
  { path: 'flights', component: FlightComponent },
  { path: 'luggages', component: LuggageComponent },
  { path: 'passengers', component: PassengerComponent },
  { path: 'seats', component: SeatComponent },
  { path: 'users', component: UserComponent },

  
  { path: '', redirectTo: '/airlines', pathMatch: 'full' },
  { path: '', redirectTo: '/airports', pathMatch: 'full' },
  { path: '', redirectTo: '/bookings', pathMatch: 'full' },
  { path: '', redirectTo: '/flights', pathMatch: 'full' },
  { path: '', redirectTo: '/luggages', pathMatch: 'full' },
  { path: '', redirectTo: '/passsengers', pathMatch: 'full' },
  { path: '', redirectTo: '/seats', pathMatch: 'full' },
  { path: '', redirectTo: '/users', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
