import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TaskService } from '../../../../core/task-service';

@Component({
  imports:[FormsModule,RouterLink],
  selector: 'app-add-task',
  styleUrl: './add-task.css',
  templateUrl: './add-task.html',
})
export class AddTask {
  taskService = inject(TaskService);

  title = signal('');
  note = signal('');
  savedTitle = signal('');

  save() {
this.taskService.add(this.title(), this.note());
this.savedTitle.set(this.title());
this.title.set('');
this.note.set('');
}
}
