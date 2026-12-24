import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RedefinirSenha } from './redefinir-senha';

describe('RedefinirSenha', () => {
  let component: RedefinirSenha;
  let fixture: ComponentFixture<RedefinirSenha>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RedefinirSenha],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(RedefinirSenha);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  const submitWith = async (password: string, confirmPassword: string) => {
    const root = fixture.nativeElement as HTMLElement;
    for (const [name, value] of Object.entries({ password, confirmPassword })) {
      const input = root.querySelector<HTMLInputElement>(`input[name="${name}"]`)!;
      input.value = value;
      input.dispatchEvent(new Event('input'));
    }
    root.querySelector<HTMLButtonElement>('.submit-button')!.click();
    await fixture.whenStable();
    fixture.detectChanges();
    return [...root.querySelectorAll('.field-error')].map((e) => e.textContent?.trim());
  };

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should require both fields', async () => {
    expect(await submitWith('', '')).toEqual([
      component.CAMPO_NOVA_SENHA_OBRIGATORIO,
      component.CAMPO_CONFIRMAR_SENHA_OBRIGATORIO,
    ]);
  });

  it('should reject a short password', async () => {
    expect(await submitWith('123', '123')).toEqual(['Use pelo menos 8 caracteres.']);
  });

  it('should reject different passwords', async () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    expect(await submitWith('12345678', '87654321')).toEqual([component.SENHAS_NAO_CONFEREM]);
    expect(navigate).not.toHaveBeenCalled();
  });

  it('should navigate to the success page when the passwords are valid', async () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    expect(await submitWith('12345678', '12345678')).toEqual([]);
    expect(navigate).toHaveBeenCalledWith(['/senha-redefinida-sucesso']);
  });

  it('should link back to login', () => {
    const link = (fixture.nativeElement as HTMLElement).querySelector('.back-link');
    expect(link?.getAttribute('href')).toBe('/login');
  });
});
