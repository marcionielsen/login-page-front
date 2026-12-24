import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { ValidarCodigoOtp } from './validar-codigo-otp';

describe('ValidarCodigoOtp', () => {
  let component: ValidarCodigoOtp;
  let fixture: ComponentFixture<ValidarCodigoOtp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValidarCodigoOtp],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ValidarCodigoOtp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  const submitWith = async (otpCode: string) => {
    const root = fixture.nativeElement as HTMLElement;
    const input = root.querySelector<HTMLInputElement>('input[name="otpCode"]')!;
    input.value = otpCode;
    input.dispatchEvent(new Event('input'));
    root.querySelector<HTMLButtonElement>('.submit-button')!.click();
    await fixture.whenStable();
    fixture.detectChanges();
    return [...root.querySelectorAll('.field-error')].map((e) => e.textContent?.trim());
  };

  it('should navigate to the reset password page when the code is valid', async () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    expect(await submitWith(component.otpCodeBackend)).toEqual([]);
    expect(navigate).toHaveBeenCalledWith(['/redefinir-senha']);
  });

  it('should require the code', async () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    expect(await submitWith('')).toEqual([component.CAMPO_OTP_OBRIGATORIO]);
    expect(navigate).not.toHaveBeenCalled();
  });

  it('should reject a wrong code', async () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    expect(await submitWith('000000')).toEqual([component.CAMPO_OTP_INVALIDO]);
    expect(navigate).not.toHaveBeenCalled();
  });

  it('should request a new link when resend is clicked', () => {
    const resend = vi.spyOn(component, 'resendLink');
    (fixture.nativeElement as HTMLElement)
      .querySelector<HTMLButtonElement>('.resend-button')!
      .click();
    expect(resend).toHaveBeenCalledOnce();
  });
});
