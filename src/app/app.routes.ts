import { Routes } from '@angular/router';

import { CriarConta } from './pages/criar-conta/criar-conta';
import { Login } from './pages/login/login';
import { ContaCriadaSucesso } from './pages/conta-criada-sucesso/conta-criada-sucesso';
import { ContaCriadaErro } from './pages/conta-criada-erro/conta-criada-erro';
import { RecuperarSenha } from './pages/recuperar-senha/recuperar-senha';
import { ValidarCodigoOtp } from './pages/validar-codigo-otp/validar-codigo-otp';
import { RedefinirSenha } from './pages/redefinir-senha/redefinir-senha';
import { SenhaRedefinidaSucesso } from './pages/senha-redefinida-sucesso/senha-redefinida-sucesso';

export const routes: Routes = [
    {
        path: "", redirectTo: "login", pathMatch: "full"
    },
    {
        path: "login", component: Login
    },
    {
        path: "criar-conta", component: CriarConta
    },
    {
        path: "conta-criada-sucesso", component: ContaCriadaSucesso
    },
    {
        path: "conta-criada-erro", component: ContaCriadaErro
    },
    {
        path: "recuperar-senha", component: RecuperarSenha
    },
    {
        path: "validar-codigo-otp", component: ValidarCodigoOtp
    },
    {
        path: "redefinir-senha", component: RedefinirSenha
    },
    {
        path: "senha-redefinida-sucesso", component: SenhaRedefinidaSucesso
    }


];
