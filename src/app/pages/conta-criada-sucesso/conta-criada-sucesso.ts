import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { DefaultLoginLayout } from '../../components/default-login-layout/default-login-layout';

@Component({
  imports: [FormsModule, DefaultLoginLayout],
  selector: 'app-conta-criada-sucesso',
  styleUrls: ['../login/login.scss', '../login/login-responsivo.scss',
    '../criar-conta/criar-conta.scss', './conta-criada-sucesso.scss'],
  templateUrl: './conta-criada-sucesso.html',
})
export class ContaCriadaSucesso {

  private readonly router = inject(Router);

  submit(form: NgForm): void {
    // depois que o backend confirmar o cadastro:
    // se a criação da conta for bem-sucedida, redirecionar para a página de cadastro com sucesso
    // caso contrário, redirecionar para a página de erro e exibir uma mensagem de erro apropriada
    this.router.navigate(['/login']);
  }
}
