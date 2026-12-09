import { Injectable } from '@angular/core';
import { Tarea, TipoFiltro } from '../models/task.model';

@Injectable({
  providedIn: 'root',
})
export class TaskManagerService {
  private tareas: Tarea[] = [];
  private filtroActual: TipoFiltro = 'todas';

  getTareas(): Tarea[] {
    switch (this.filtroActual) {
      case 'pendientes':
        return this.tareas.filter((tarea) => !tarea.completada);
      case 'completadas':
        return this.tareas.filter((tarea) => tarea.completada);
      case 'todas':
      default:
        return [...this.tareas];
    }
  }

  agregarTarea(titulo: string): void {
    const tituloLimpio = titulo.trim();

    if (tituloLimpio.length === 0) {
      return;
    }

    const siguienteId =
      this.tareas.length === 0
        ? 1
        : Math.max(...this.tareas.map((tarea) => tarea.id)) + 1;

    this.tareas.push({
      id: siguienteId,
      titulo: tituloLimpio,
      completada: false,
    });
  }

  cambiarEstado(id: number): void {
    const tarea = this.tareas.find((elemento) => elemento.id === id);

    if (tarea) {
      tarea.completada = !tarea.completada;
    }
  }

  cambiarFiltro(filtro: TipoFiltro): void {
    this.filtroActual = filtro;
  }
}
