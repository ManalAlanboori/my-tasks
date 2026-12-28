import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TaskService } from '../../../../core/task-service';
@Component({
imports: [RouterLink],
selector: 'app-task-details',
styleUrl: './task-details.css',
templateUrl: './task-details.html',
})
export class TaskDetails {
taskService = inject(TaskService);
id = input.required<string>();
task = computed(() => this.taskService.getTask(Number(this.id())));
}