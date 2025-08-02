import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { AddLuggageComponent } from './add-luggage.component';
import { LuggageService } from '../../services/luggage.service';

describe('AddLuggageComponent', () => {
  let component: AddLuggageComponent;
  let fixture: ComponentFixture<AddLuggageComponent>;
  let luggageService: LuggageService;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddLuggageComponent ],
      imports: [ ReactiveFormsModule ],
      providers: [
        { provide: LuggageService, useValue: { addLuggage: jasmine.createSpy() } },
        { provide: Router, useValue: { navigate: jasmine.createSpy() } }
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddLuggageComponent);
    component = fixture.componentInstance;
    luggageService = TestBed.inject(LuggageService);
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
