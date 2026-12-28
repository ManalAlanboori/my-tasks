import { Component } from '@angular/core';
//import { TaskList } from '../../features/tasks/pages/task-list/task-list';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterLink, RouterOutlet,RouterLinkActive,],
  selector: 'app-main-layout',
  styleUrl: './main-layout.css',
  templateUrl: './main-layout.html',
})
export class MainLayout {}
