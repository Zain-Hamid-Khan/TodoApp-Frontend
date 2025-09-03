import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-form.component.html',
  styleUrl: './todo-form.component.css'
})
export class TodoFormComponent {
  @Output() taskAdded = new EventEmitter<string>();
  taskTitle: string = '';

  addTask() {
    if (this.taskTitle.trim() === '') return;
    this.taskAdded.emit(this.taskTitle);
    this.taskTitle = '';
  }
}