export interface Tarea {
  id: number;
  titulo: string;
  completada: boolean;
}

export type TipoFiltro = 'todas' | 'pendientes' | 'completadas';