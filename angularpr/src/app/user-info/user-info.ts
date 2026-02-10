import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { User } from '../models/user.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-info',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-info.html',
  styleUrl: './user-info.css',
})
export class UserInfo implements OnInit {

  users: User[] = [];
  isModalOpen = false;
  editIndex: number | null = null;
  userForm!: FormGroup;

  constructor(
    private fb: FormBuilder, private router: Router
  ) { }

  ngOnInit(): void {

    const storedUsers = localStorage.getItem('users');
    if (storedUsers) {
      this.users = JSON.parse(storedUsers);
    }
  }

  openDialog(user?: User, index?: number): void {
    this.editIndex = index ?? null;
    this.isModalOpen = true;

    this.userForm = this.fb.group({
      firstName: [user?.firstName ?? '', [Validators.required, Validators.pattern(/^[a-zA-Z\s]+$/)]],
      lastName: [user?.lastName ?? '', [Validators.required, Validators.pattern(/^[a-zA-Z\s]+$/)]],
      userName: [user?.userName ?? '', [Validators.required, Validators.pattern(/^[a-zA-Z\s]+$/)]],
      email: [user?.email ?? '', [Validators.required, Validators.email]],
      phone: [user?.phone ?? '',  [Validators.required, Validators.pattern(/^\d{10}$/)] ],
      city: [user?.city ?? '', [Validators.required, Validators.pattern(/^[a-zA-Z\s]+$/)]],
      state: [user?.state ?? '', [Validators.required, Validators.pattern(/^[a-zA-Z\s]+$/)]],
      zip: [user?.zip ?? '', [Validators.required, Validators.pattern(/^\d{5}$/)]],
    });
  }

  onSubmit(): void {

    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }
    const user: User = this.userForm.value;

    if (this.editIndex !== null) {
      this.users[this.editIndex] = user;
      this.editIndex = null;
    } else {
      this.users.push(user);
    }
    this.save();
    this.closeModal();

  }


  save() {
    localStorage.setItem("users", JSON.stringify(this.users));
  }
  

  onEdit(user: User, index: number): void {
    this.router.navigate(['/infor', index]);
  }

  onDelete(index: number): void {
    this.users.splice(index, 1);
    alert("Are you sure you want to delete this user?");
    this.save();
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.userForm.reset();
  }

}
