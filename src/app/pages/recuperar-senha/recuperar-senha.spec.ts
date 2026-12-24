import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RecuperarSenha } from './recuperar-senha';

describe('RecuperarSenha', () => {
  let component: RecuperarSenha;
  let fixture: ComponentFixture<RecuperarSenha>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecuperarSenha],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(RecuperarSenha);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  const submitWith = async (email: string) => {
    const root = fixture.nativeElement as HTMLElement;
    const input = root.querySelector<HTMLInputElement>('input[name="email"]')!;
    input.value = email;
    input.dispatchEvent(new Event('input'));
    root.querySelector<HTMLButtonElement>('.submit-button')!.click();
    await fixture.whenStable();
    fixture.detectChanges();
    return [...root.querySelectorAll('.field-error')].map((e) => e.textContent?.trim());
  };

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should require the e-mail', async () => {
    expect(await submitWith('')).toEqual([component.CAMPO_EMAIL_OBRIGATORIO]);
  });

  it('should reject an invalid e-mail', async () => {
    expect(await submitWith('ana')).toEqual([component.CAMPO_EMAIL_INVALIDO]);
  });

  it('should navigate to the code page when the e-mail is valid', async () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    expect(await submitWith('ana@exemplo.com')).toEqual([]);
    expect(navigate).toHaveBeenCalledWith(['/validar-codigo-otp']);
  });

  it('should link back to login', () => {
    const link = (fixture.nativeElement as HTMLElement).querySelector('.back-link');
    expect(link?.getAttribute('href')).toBe('/login');
  });
});
