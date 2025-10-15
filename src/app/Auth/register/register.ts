import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';



@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  isSubmitted = false;

  registerForm: any;

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      name: ['', Validators.required],
      username: ['', [Validators.required, Validators.pattern('^[a-zA-Z0-9_]+$')]],
      password: ['', [Validators.required,  Validators.minLength(8),
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[*@%$#]).{8,}$/)
      ]],
      confirmPassword: ['', [Validators.required]]
    }, {validator: this.checkIfMatchingPasswords('password', 'confirmPassword')});
  }

  checkIfMatchingPasswords(password: string, confirmPassword: string) {
    return (group: FormGroup) => {
      let passwordInput = group.controls[password],
        confirmPasswordInput = group.controls[confirmPassword];
      if (passwordInput.value !== confirmPasswordInput.value) {
        return confirmPasswordInput.setErrors({ notMatch: true });
      }
      else {
        return confirmPasswordInput.setErrors(null);
      }
    }
  }


  register() {
    this.isSubmitted = true;
    if (this.registerForm.valid) {
      console.log(this.registerForm.value);
    }
    else {
      console.log("Form not valid");
    }
  }
}
