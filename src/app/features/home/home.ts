import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TaskService } from '../../core/task-service';
@Component({
imports: [RouterLink],
selector: 'app-home',
styleUrl: './home.css',
templateUrl: './home.html',
})
export class Home {
taskService = inject(TaskService);
}