import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  imports: [FormsModule],
  selector: 'app-task-form',
  styleUrl: './task-form.css',
  templateUrl: './task-form.html',
})
export class TaskFormComponent {
  @Output() tareaCreada = new EventEmitter<string>();

  titulo = '';

  onSubmit(event: SubmitEvent): void {
    event.preventDefault();

    const tituloLimpio = this.titulo.trim();
    if (!tituloLimpio) {
      return;
    }

    this.tareaCreada.emit(tituloLimpio);
    this.titulo = '';
  }
}
