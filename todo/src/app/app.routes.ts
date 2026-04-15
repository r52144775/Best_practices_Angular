import { Routes } from '@angular/router';
import { CreateAccount } from './components/create-account/create-account';
import { Authentification } from './components/authentification/authentification';
import { Todolist } from './components/todolist/todolist';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [


  { path : 'create-account' , component : CreateAccount},
    { path : '' , redirectTo : 'create-account' , pathMatch : 'full'},
      { path : 'auth' , component : Authentification},
      { path : 'todo' , component : Todolist , canActivate :[authGuard]}






];
