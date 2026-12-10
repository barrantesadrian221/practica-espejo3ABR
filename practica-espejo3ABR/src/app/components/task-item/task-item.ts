import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Tarea } from '../../models/task.model';

@Component({
  standalone: true,
  imports: [],
  selector: 'app-task-item',
  styleUrl: './task-item.css',
  templateUrl: './task-item.html',
})
export class TaskItemComponent {
  @Input({ required: true }) tarea!: Tarea;

  @Output() estadoCambiado = new EventEmitter<number>();

  notificarCambioEstado(): void {
    this.estadoCambiado.emit(this.tarea.id);
  }
}
