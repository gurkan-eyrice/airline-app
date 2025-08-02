import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule, Routes } from '@angular/router';
import { AppRoutingModule } from './app-routing.module';

// Angular Material Modules
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatSelectModule } from '@angular/material/select';
import { MatToolbarModule } from '@angular/material/toolbar';

// Components
import { AppComponent } from './app.component';
import { LayoutComponent } from './layout/layout.component';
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
import { NavbarComponent } from './components/navbar/navbar.component';
import { UserComponent } from './components/user/user.component';

// Routing Module
const routes: Routes = [
  { path: 'layout', component: LayoutComponent },

  { path: 'add-airline', component: AddAirlineComponent },
  { path: 'add-airport', component: AddAirportComponent },
  { path: 'add-booking', component: AddBookingComponent },
  { path: 'add-flight', component: AddFlightComponent },
  { path: 'add-luggage', component: AddLuggageComponent },
  { path: 'add-passenger', component: AddPassengerComponent },
  { path: 'add-seat', component: AddSeatComponent },
  { path: 'add-user', component: AddUserComponent },

  { path: 'airlines', component: AirlineComponent },
  { path: 'airports', component: AirportComponent },
  { path: 'bookings', component: BookingComponent },
  { path: 'flights', component: FlightComponent },
  { path: 'luggages', component: LuggageComponent },
  { path: 'passengers', component: PassengerComponent },
  { path: 'seats', component: SeatComponent },
  { path: 'users', component: UserComponent },
  { path: '', redirectTo: '/airlines', pathMatch: 'full' }
];

@NgModule({
  declarations: [
    AppComponent,
    LayoutComponent,
    AddAirlineComponent,
    AddAirportComponent,
    AddBookingComponent,
    AddFlightComponent,
    AddLuggageComponent,
    AddPassengerComponent,
    AddSeatComponent,
    AddUserComponent,
    EditAirlineComponent,
    EditAirportComponent,
    EditBookingComponent,
    EditFlightComponent,
    EditLuggageComponent,
    EditPassengerComponent,
    EditSeatComponent,
    EditUserComponent,
    AirlineComponent,
    AirportComponent,
    BookingComponent,
    FlightComponent,
    LuggageComponent,
    PassengerComponent,
    SeatComponent,
    UserComponent,

    NavbarComponent
  ],
  imports: [
    AppRoutingModule,
    BrowserModule,
    BrowserAnimationsModule,
    ReactiveFormsModule,
    FormsModule,
    HttpClientModule,
    MatToolbarModule,
    MatCardModule,
    MatButtonModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatInputModule,
    MatListModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSidenavModule,
    MatSelectModule,
    RouterModule.forRoot(routes)
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
