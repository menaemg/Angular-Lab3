import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Welcome } from './welcome/welcome';
import { AppRoutingModule } from '../app-routing-module';



@NgModule({
  declarations: [
    Welcome
  ],
  imports: [
    CommonModule,
    AppRoutingModule
  ]
})
export class HomeModule { }
