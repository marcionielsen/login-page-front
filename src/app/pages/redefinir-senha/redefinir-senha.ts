import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { DefaultLoginLayout } from '../../components/default-login-layout/default-login-layout';

@Component({
  imports: [FormsModule, RouterLink, DefaultLoginLayout],
  selector: 'app-redefinir-senha',
  styleUrls: ['../login/login.scss', '../login/login-responsivo.scss',
    '../recuperar-senha/recuperar-senha.scss', './redefinir-senha.scss'],
  templateUrl: './redefinir-senha.html',
})
export class RedefinirSenha {

  private readonly router = inject(Router);

  password = '';
  confirmPassword = '';
  passwordVisible = false;
  confirmPasswordVisible = false;

  public CAMPO_NOVA_SENHA_OBRIGATORIO: string = 'O campo Nova Senha é obrigatório.';
  public CAMPO_CONFIRMAR_SENHA_OBRIGATORIO: string = 'O campo Confirmar Nova Senha é obrigatório.';
  public SENHAS_NAO_CONFEREM: string = 'As senhas não conferem.';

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
    // The visual prototype is complete; save the new password in the backend here.
    // depois que o backend confirmar a nova senha:
    this.router.navigate(['/senha-redefinida-sucesso']);
  }

}
