import { Routes } from '@angular/router';
import { AddTask } from './features/tasks/pages/add-task/add-task';
import { TaskList } from './features/tasks/pages/task-list/task-list';
import { Home } from './features/home/home';
import { NotFound } from './features/not-found/not-found';
import { TaskDetails } from './features/tasks/pages/task-details/task-details';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: Home },
{ path: 'tasks', component: TaskList },
{ path: 'tasks/:id', component: TaskDetails },
{ path: 'add', component: AddTask },
{ path: '**', component: NotFound },
];
