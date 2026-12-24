import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DefaultLoginLayout } from '../../components/default-login-layout/default-login-layout';

@Component({
  imports: [RouterLink, DefaultLoginLayout],
  selector: 'app-senha-redefinida-sucesso',
  styleUrls: ['../login/login.scss', '../login/login-responsivo.scss',
    './senha-redefinida-sucesso.scss'],
  templateUrl: './senha-redefinida-sucesso.html',
})
export class SenhaRedefinidaSucesso {}
