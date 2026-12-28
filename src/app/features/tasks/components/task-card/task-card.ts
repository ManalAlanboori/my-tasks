import { Component, input, output } from '@angular/core';
import { Task } from '../../../../shared/task.model';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-task-card',
  styleUrl: './task-card.css',
  templateUrl: './task-card.html',
})
export class TaskCard {
  
  task= input.required<Task>();
  removed= output<Task>();
   toggled = output<Task>();
  remove(){

    this.removed.emit(this.task());
  }
  toggle() {

   this.toggled.emit(this.task());
  }
  
}
