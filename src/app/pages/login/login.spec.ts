import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Login } from './login';

describe('Login', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  const submitWith = async (values: Record<string, string>) => {
    const root = fixture.nativeElement as HTMLElement;
    for (const [name, value] of Object.entries(values)) {
      const input = root.querySelector<HTMLInputElement>(`input[name="${name}"]`)!;
      input.value = value;
      input.dispatchEvent(new Event('input'));
    }
    root.querySelector<HTMLButtonElement>('.submit-button')!.click();
    await fixture.whenStable();
    fixture.detectChanges();
    return [...root.querySelectorAll('.field-error')].map((e) => e.textContent?.trim());
  };

  it('should show an error for each empty field', async () => {
    expect(await submitWith({})).toEqual([
      component.CAMPO_EMAIL_OBRIGATORIO,
      component.CAMPO_SENHA_OBRIGATORIO,
    ]);
  });

  it('should reject an invalid e-mail', async () => {
    expect(await submitWith({ email: 'ana', password: '123' })).toEqual([
      component.CAMPO_EMAIL_INVALIDO,
    ]);
  });

  it('should show no errors when the form is valid', async () => {
    expect(await submitWith({ email: 'ana@exemplo.com', password: '123' })).toEqual([]);
  });
});
