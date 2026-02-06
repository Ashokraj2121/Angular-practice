import { CommonModule } from '@angular/common';
import { Component, TemplateRef, ViewChild, viewChild } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-user-info',
  standalone: true,
  imports: [CommonModule,FormsModule,],
  templateUrl: './user-info.html',
  styleUrl: './user-info.css',
})
export class UserInfo {
  @ViewChild('addEditUser') addEditUser!: TemplateRef<any>;
 
  isModalOpen = false;
  userForm!: FormGroup;  
  
  constructor(private fb: FormBuilder, ) { }

  userObj = {
    firstName: '',
    lastName: '',
    email: '',
    userName: '',
    city: '',
    state: '',
    zip: '',
    phone: '',
  }

  onsave() {
    const formValues = this.userObj;
    console.log(this.userObj);
    this.closeModal();

  }

  openDialog(data?: any) {

    this.isModalOpen = true;
    this.userForm = this.fb.group({
      id: [data?.id || 0],
      firstName: [data?.firstName || '', ],
      lastName: [data?.lastName || '', ],  
      email: [data?.email || '', ],
      userName: [data?.userName || '', ],
      city: [data?.city || '', ],
      state: [data?.state || '', ],
      zip: [data?.zip || '', [Validators.pattern('^[0-9]{5}(?:-[0-9]{4})?$')]],
      phone: [data?.phone || '', [Validators.pattern('^\\+?[1-9]\\d{1,14}$')]],
    });

  }


  closeModal() {
    this.isModalOpen = false;
  }
}
