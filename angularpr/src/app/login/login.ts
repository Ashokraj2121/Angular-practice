import { CommonModule } from '@angular/common';
import { Component, } from '@angular/core';
import {  FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToasteService } from '../service/toaste-service';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule,],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
  
export class Login {
  successMessage: string = '';
  showSuccess: boolean = false;

  loginData = new FormGroup({
    email: new FormControl(null, [Validators.required, Validators.email]),
    password: new FormControl(null, [Validators.required, Validators.minLength(6)]),
  })
 
  userObject: any = {
    email: 'ashokraj@1',
    password: '123456'
  }
  
  constructor(private router: Router, private toaste: ToasteService) { }
  ngOnInit() {
   
  }


  onLogin() {
    // const formValues = this.loginData;
    // console.log(formValues);
    // if (this.userObject.email === formValues.value.email && this.userObject.password === formValues.value.password) {
      
    //   this.router.navigate(['/dashboard']);
    // } else {
      
    //   alert('Please enter valid data');
    // }

    console.log(this.loginData.value);
    const formValues = this.loginData;
    if (this.userObject.email === formValues.value.email && this.userObject.password === formValues.value.password) {

      this.router.navigate(['/dashboard']);
      this.toaste.success('Login successful!', 'Success');
      this.showSuccess = true;
      }

    // Optional: Hide the message automatically after a few seconds
    setTimeout(() => {
      this.showSuccess = false;
      this.successMessage = '';
    }, 3000); 
  }
  }


