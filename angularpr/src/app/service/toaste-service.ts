import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ToasteService {
  constructor(private toastr: ToasteService) { }


  success(message: string, title: string = 'Success') {
    this.toastr.success(message, title);
  }

  error(message: string, title: string = 'Error') {
    this.toastr.error(message, title);
  }

  warning(message: string, title: string = 'Warning') {
    this.toastr.warning(message, title);
  }

  info(message: string, title: string = 'Info') {
    this.toastr.info(message, title);
  }

  

  clear() {
    this.toastr.clear();
  }
  
}
