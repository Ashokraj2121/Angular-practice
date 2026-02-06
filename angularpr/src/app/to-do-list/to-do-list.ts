import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-to-do-list',
  imports: [FormsModule,CommonModule],
  templateUrl: './to-do-list.html',
  styleUrl: './to-do-list.css',
})
export class ToDoList {
  task = "";

  tasklist: { id: number, task: string }[] = [];
  

  addtask() {
    this.tasklist.push({ id: this.tasklist.length + 1, task: this.task });
    this.task = "";
    console.log(this.tasklist);
    
  }


  ondelete(taskid: number) {
    this.tasklist = this.tasklist.filter(item => item.id !== taskid);
  }
}
