import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ValidarCodigoOtp } from './validar-codigo-otp';

describe('ValidarCodigoOtp', () => {
  let component: ValidarCodigoOtp;
  let fixture: ComponentFixture<ValidarCodigoOtp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValidarCodigoOtp],
    }).compileComponents();

    fixture = TestBed.createComponent(ValidarCodigoOtp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
