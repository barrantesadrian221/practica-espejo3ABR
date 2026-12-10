import { Injectable } from '@angular/core';
import { Tarea, TipoFiltro } from '../models/task.model';

@Injectable({
  providedIn: 'root',
})
export class TaskManagerService {
  private tareas: Tarea[] = [];
  private filtroActual: TipoFiltro = 'todas';

  getTareas(): Tarea[] {
    let tareasFiltradas: Tarea[];

    switch (this.filtroActual) {
      case 'pendientes':
        tareasFiltradas = this.tareas.filter((tarea) => !tarea.completada);
        break;
      case 'completadas':
        tareasFiltradas = this.tareas.filter((tarea) => tarea.completada);
        break;
      case 'todas':
      default:
        tareasFiltradas = this.tareas;
        break;
    }

    return tareasFiltradas.map((tarea) => ({ ...tarea }));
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

    const nuevaTarea: Tarea = {
      id: siguienteId,
      titulo: tituloLimpio,
      completada: false,
    };

    this.tareas = [...this.tareas, nuevaTarea];
  }

  cambiarEstado(id: number): void {
    this.tareas = this.tareas.map((tarea) =>
      tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea,
    );
  }

  cambiarFiltro(filtro: TipoFiltro): void {
    this.filtroActual = filtro;
  }
}
