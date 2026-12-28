import { Service, computed, signal } from '@angular/core';
import { Task } from '../shared/task.model';
@Service()
export class TaskService {
tasks = signal<Task[]>([

{ id: 1, title: 'Buy bread', note: 'From the bakery near home', done: false },
{ id: 2, title: 'Call my mother', note: 'After the class', done: true },
{ id: 3, title: 'Study Angular', note: 'Signals and routing', done: false },
]);
doneCount = computed(() => this.tasks().filter((t) => t.done).length);
nextId = 4;
getTask(id: number) {
return this.tasks().find((t) => t.id === id);
}
add(title: string, note: string) {
const newTask: Task = { id: this.nextId, title: title, note: note, done: false };
this.nextId = this.nextId + 1;
this.tasks.update((list) => [...list, newTask]);
}

remove(task: Task) {
this.tasks.update((list) => list.filter((t) => t.id !== task.id));
}
toggle(task: Task) {
this.tasks.update((list) =>
list.map((t) => {
if (t.id === task.id) {
return { ...t, done: !t.done };
}
return t;
   }),
  );


   }
}