import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  isSubmitted = false;

  user = {
    email: '',
    password: ''
  };


  login(form: any) {
    this.isSubmitted = true;
    if (form.valid) {
      console.log(form.value);
    }
  }
}
