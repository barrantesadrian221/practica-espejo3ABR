export interface Task { 
    id: number; 
    titulo: string; 
    completado: boolean; }


    export type TipoFiltro = 'todas' | 'pendientes' | 'completadas';