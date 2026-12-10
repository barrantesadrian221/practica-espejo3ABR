import { Component, EventEmitter, Output } from '@angular/core';
import { TipoFiltro } from '../../models/task.model';

@Component({
  standalone: true,
  imports: [],
  selector: 'app-task-filter',
  styleUrl: './task-filter.css',
  templateUrl: './task-filter.html',
})
export class TaskFilterComponent {
  @Output() filtroCambiado = new EventEmitter<TipoFiltro>();

  filtroSeleccionado: TipoFiltro = 'todas';

  seleccionarFiltro(filtro: TipoFiltro): void {
    this.filtroSeleccionado = filtro;
    this.filtroCambiado.emit(filtro);
  }
}
