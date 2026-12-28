import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { email } from '@angular/forms/signals';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {


  login1 = new FormControl('',[Validators.required, Validators.minLength(3)]);
  pwd1 = new FormControl('', [Validators.required, Validators.pattern('^(?=.*[A-Za-z])(?=.*\\d)[A-Za-z\\d]{8,}$')]);

  save(){
    console.log(this.login1)
  }

  formLogin= new FormGroup({

    login: new FormControl('',[Validators.required, Validators.minLength(3)]),
    pwd: new FormControl('', [Validators.required, Validators.pattern('^(?=.*[A-Za-z])(?=.*\\d)[A-Za-z\\d]{8,}$')]),
    tel: new FormControl('', [Validators.required, Validators.pattern('^\\+?\\d{10,15}$')]),
    email : new FormControl('', [Validators.required, Validators.email]),
    adresse:  new FormControl('', [Validators.required]),
  })
}
