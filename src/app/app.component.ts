import { Component } from '@angular/core';
import { TodoFormComponent } from './components/todo-form/todo-form.component';
import { TodoListComponent } from './components/todo-list/todo-list.component';
import { Task } from './models/task.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, TodoFormComponent, TodoListComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  tasks: Task[] = [];
  filter: 'all' | 'active' | 'completed' = 'all';

  selectedTask: Task | null = null;
  editTitle = '';
  editCompleted = false;

  get filteredTasks(): Task[] {
    switch (this.filter) {
      case 'active':
        return this.tasks.filter(t => !t.completed);
      case 'completed':
        return this.tasks.filter(t => t.completed);
      default:
        return this.tasks;
    }
  }

  get completedCount(): number {
    return this.tasks.reduce((acc, t) => acc + (t.completed ? 1 : 0), 0);
  }

  addTask(title: string) {
    const newTask: Task = {
      id: Date.now(),
      title: title.trim(),
      completed: false
    };
    this.tasks = [newTask, ...this.tasks];
  }

  toggleTask(taskId: number) {
    this.tasks = this.tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t);
    if (this.selectedTask && this.selectedTask.id === taskId) {
      const updated = this.tasks.find(t => t.id === taskId);
      if (updated) {
        this.selectedTask = updated;
        this.editCompleted = updated.completed;
      }
    }
  }

  deleteTask(taskId: number) {
    this.tasks = this.tasks.filter(t => t.id !== taskId);
    if (this.selectedTask?.id === taskId) {
      this.closeDetails();
    }
  }

  selectTask(taskId: number) {
    const task = this.tasks.find(t => t.id === taskId) || null;
    this.selectedTask = task;
    if (task) {
      this.editTitle = task.title;
      this.editCompleted = task.completed;
    }
  }

  closeDetails() {
    this.selectedTask = null;
    this.editTitle = '';
    this.editCompleted = false;
  }

  applyEdit() {
    if (!this.selectedTask) return;
    const id = this.selectedTask.id;
    this.tasks = this.tasks.map(t => t.id === id ? { ...t, title: this.editTitle.trim() || t.title, completed: this.editCompleted } : t);
    const updated = this.tasks.find(t => t.id === id);
    if (updated) {
      this.selectedTask = updated;
    }
  }
}
