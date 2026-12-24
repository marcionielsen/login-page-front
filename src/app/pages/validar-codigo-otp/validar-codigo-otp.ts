import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { DefaultLoginLayout } from '../../components/default-login-layout/default-login-layout';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  imports: [FormsModule, RouterLink, DefaultLoginLayout],
  selector: 'app-validar-codigo-otp',
  styleUrls: ['../login/login.scss', '../login/login-responsivo.scss', './validar-codigo-otp.scss'],
  templateUrl: './validar-codigo-otp.html',
})
export class ValidarCodigoOtp {

  private readonly router = inject(Router);

  public CAMPO_OTP_OBRIGATORIO: string = 'O campo OTP é obrigatório.';
  public CAMPO_OTP_INVALIDO: string = 'O código OTP está inválido.';

  otpCodeBackend : string = '123456'; // Código OTP gerado pelo backend para validação (exemplo)

  otpCode : string = '';

  get otpCodeMismatch(): boolean {
    return this.otpCode !== '' && this.otpCode !== this.otpCodeBackend;
  }

  resendLink(): void {
    // The visual prototype is complete; request a new recovery link from the backend here.
  }

  submit(form: NgForm): void {
    if (form.invalid || this.otpCode !== this.otpCodeBackend) {
      return;
    }

    if (this.otpCode !== '' && this.otpCode === this.otpCodeBackend) {
      this.router.navigate(['/redefinir-senha']);
    } else {
      return; //this.router.navigate(['/conta-criada-erro']);
    }

    // The visual prototype is complete; request the recovery link from the backend here.
  }
}
