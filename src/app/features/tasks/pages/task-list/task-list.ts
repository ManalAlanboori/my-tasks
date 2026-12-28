import { Component, inject } from '@angular/core';
import { TaskService } from '../../../../core/task-service';
import { TaskCard } from '../../components/task-card/task-card';
@Component({
imports: [TaskCard],
selector: 'app-task-list',
styleUrl: './task-list.css',
templateUrl: './task-list.html',
})
export class TaskList {
taskService = inject(TaskService);
}