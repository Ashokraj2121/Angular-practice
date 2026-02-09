import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { User } from '../models/user.model';

@Component({
  selector: 'app-infor',
  imports: [FormsModule, CommonModule, ReactiveFormsModule,],
  templateUrl: './infor.html',
  styleUrl: './infor.css',
})
export class Infor {
  users: User[] = [];
  
  editIndex: number | null = null;
  editUserForm!: FormGroup;

    constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.editUserForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      userName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      city: ['', Validators.required],
      state: ['', Validators.required],
      zip: ['', Validators.required],
    });

    const storedUsers = localStorage.getItem('users');
    if (storedUsers) {
      this.users = JSON.parse(storedUsers);
    }
  }
    
  openDialog(user?: User, index?: number): void {
    this.editIndex = index ?? null;
    

    if (user) {
      this.editUserForm.patchValue(user);
    } else {
      this.editUserForm.reset();
    }
  }

  onSubmit() {
    if (this.editUserForm.invalid) {
      this.editUserForm.markAllAsTouched();
      return;
    }

  }


}
