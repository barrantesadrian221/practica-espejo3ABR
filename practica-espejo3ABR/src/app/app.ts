import { Component } from '@angular/core';
import { TaskFilterComponent } from './components/task-filter/task-filter';
import { TaskFormComponent } from './components/task-form/task-form';
import { TaskItemComponent } from './components/task-item/task-item';
import { Tarea, TipoFiltro } from './models/task.model';
import { TaskManagerService } from './services/task-manager.service';

@Component({
  standalone: true,
  imports: [
    TaskFilterComponent,
    TaskFormComponent,
    TaskItemComponent,
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class AppComponent {
  constructor(private readonly taskManager: TaskManagerService) {}

  get tareas(): Tarea[] {
    return this.taskManager.getTareas();
  }

  agregarTarea(titulo: string): void {
    this.taskManager.agregarTarea(titulo);
  }

  cambiarEstado(id: number): void {
    this.taskManager.cambiarEstado(id);
  }

  cambiarFiltro(filtro: TipoFiltro): void {
    this.taskManager.cambiarFiltro(filtro);
  }
}
