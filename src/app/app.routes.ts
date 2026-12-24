import { Routes } from '@angular/router';

import { CriarConta } from './pages/criar-conta/criar-conta';
import { Login } from './pages/login/login';
import { ContaCriadaSucesso } from './pages/conta-criada-sucesso/conta-criada-sucesso';
import { ContaCriadaErro } from './pages/conta-criada-erro/conta-criada-erro';
import { RecuperarSenha } from './pages/recuperar-senha/recuperar-senha';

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
    }

];
