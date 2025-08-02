import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { AddAirportComponent } from './add-airport.component';
import { AirportService } from '../../services/airport.service';

describe('AddAirportComponent', () => {
  let component: AddAirportComponent;
  let fixture: ComponentFixture<AddAirportComponent>;
  let airportService: AirportService;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddAirportComponent ],
      imports: [ ReactiveFormsModule ],
      providers: [
        { provide: AirportService, useValue: { addAirport: jasmine.createSpy() } },
        { provide: Router, useValue: { navigate: jasmine.createSpy() } }
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddAirportComponent);
    component = fixture.componentInstance;
    airportService = TestBed.inject(AirportService);
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
