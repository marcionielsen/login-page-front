import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { CriarConta } from './criar-conta';

describe('CriarConta', () => {
  let component: CriarConta;
  let fixture: ComponentFixture<CriarConta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CriarConta],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(CriarConta);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  const fill = async (values: Record<string, string>) => {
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
  const valid = {
    name: 'Ana',
    email: 'ana@exemplo.com',
    password: '12345678',
    confirmPassword: '12345678',
  };

  it('should show an error for each empty field and not navigate', async () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    expect(await fill({})).toEqual([
      component.CAMPO_NOME_OBRIGATORIO,
      component.CAMPO_EMAIL_OBRIGATORIO,
      component.CAMPO_SENHA_OBRIGATORIO,
      component.CAMPO_CONFIRMAR_SENHA_OBRIGATORIO,
    ]);
    expect(navigate).not.toHaveBeenCalled();
  });

  it('should reject an invalid e-mail and a short password', async () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    expect(await fill({ ...valid, email: 'ana', password: '123', confirmPassword: '123' })).toEqual([
      component.CAMPO_EMAIL_INVALIDO,
      'Use pelo menos 8 caracteres.',
    ]);
    expect(navigate).not.toHaveBeenCalled();
  });

  it('should reject different passwords', async () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    expect(await fill({ ...valid, confirmPassword: '87654321' })).toEqual([
      component.SENHAS_NAO_CONFEREM,
    ]);
    expect(navigate).not.toHaveBeenCalled();
  });

  it('should navigate to the success page when the account is created', async () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    component.contaCriadaComSucesso = true;
    expect(await fill(valid)).toEqual([]);
    expect(navigate).toHaveBeenCalledWith(['/conta-criada-sucesso']);
  });

  it('should navigate to the error page when the account is not created', async () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    component.contaCriadaComSucesso = false;
    expect(await fill(valid)).toEqual([]);
    expect(navigate).toHaveBeenCalledWith(['/conta-criada-erro']);
  });

});
