import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Welcome } from './Home/welcome/welcome';

const routes: Routes = [
  { path: '', component: Welcome },
  { path: 'auth', loadChildren: () => import('./Auth/auth-module').then(m => m.AuthModule) }

  // { path: 'login', component: Login },
  // { path: 'register', component: Register }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
