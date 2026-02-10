import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { User } from '../models/user.model';
import { ActivatedRoute } from '@angular/router';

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

  constructor(private fb: FormBuilder, private route: ActivatedRoute) { }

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

    this.editIndex = Number(this.route.snapshot.paramMap.get('index'));

 
    const storedUsers = localStorage.getItem('users');
    if (!storedUsers) return;

    this.users = JSON.parse(storedUsers);

    const selectedUser = this.users[this.editIndex];
    if (selectedUser) {
      this.editUserForm.patchValue(selectedUser);
      console.log(selectedUser);
    }
  }
    
  openDialog(user: User, index: number) {
    this.editIndex = index;

    this.editUserForm.patchValue({
      firstName: user.firstName,
      lastName: user.lastName,
      userName: user.userName,
      email: user.email,
      phone: user.phone,
      city: user.city,
      state: user.state,
      zip: user.zip,
    });
  }
  
  onSubmit() {
    if (this.editUserForm.invalid) {
      this.editUserForm.markAllAsTouched();
      return;
    }
    const updatedUser: User = this.editUserForm.value;
    if (this.editIndex !== null) {
      this.users[this.editIndex] = updatedUser;
      localStorage.setItem('users', JSON.stringify(this.users));
      alert('User information updated successfully!');
      console.log('sssssss',this.users);
      
    }
    

  }
  onedit() {
   
  }



}
