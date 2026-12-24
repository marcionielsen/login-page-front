import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { DefaultLoginLayout } from '../../components/default-login-layout/default-login-layout';

@Component({
  imports: [FormsModule, RouterLink, DefaultLoginLayout],
  selector: 'app-criar-conta',
  styleUrls: ['../login/login.scss', '../login/login-responsivo.scss', './criar-conta.scss'],
  templateUrl: './criar-conta.html',
})
export class CriarConta {
  name : string = '';
  email : string = '';
  password : string = '';
  confirmPassword : string = '';
  passwordVisible : boolean = false;
  confirmPasswordVisible : boolean = false;

  contaCriadaComSucesso : boolean = false;

  public CAMPO_NOME_OBRIGATORIO : string = 'O campo Nome é obrigatório.';
  public CAMPO_EMAIL_OBRIGATORIO : string = 'O campo Email é obrigatório.';
  public CAMPO_SENHA_OBRIGATORIO : string = 'O campo Senha é obrigatório.';
  public CAMPO_CONFIRMAR_SENHA_OBRIGATORIO : string = 'O campo Confirmar Senha é obrigatório.';
  public CAMPO_EMAIL_INVALIDO : string = 'O Email está com o formato inválido.';
  public SENHAS_NAO_CONFEREM : string = 'As senhas não conferem.';

  private readonly router = inject(Router);

  get passwordMismatch(): boolean {
    return this.confirmPassword !== '' && this.password !== this.confirmPassword;
  }

  togglePassword(): void {
    this.passwordVisible = !this.passwordVisible;
  }

  toggleConfirmPassword(): void {
    this.confirmPasswordVisible = !this.confirmPasswordVisible;
  }

  submit(form: NgForm): void {
    if (form.invalid || this.password !== this.confirmPassword) {
      return;
    }
    // depois que o backend confirmar o cadastro:
    // se a criação da conta for bem-sucedida, redirecionar para a página de cadastro com sucesso
    // caso contrário, redirecionar para a página de erro e exibir uma mensagem de erro apropriada
    if (this.contaCriadaComSucesso) {
      this.router.navigate(['/conta-criada-sucesso']);
    } else {
      this.router.navigate(['/conta-criada-erro']);
    }
  }
}
