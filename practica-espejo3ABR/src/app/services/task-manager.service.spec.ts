import { TaskManagerService } from './task-manager.service';

describe('TaskManagerService', () => {
  let service: TaskManagerService;

  beforeEach(() => {
    service = new TaskManagerService();
  });

  it('adds a trimmed pending task and returns defensive copies', () => {
    service.agregarTarea('  Estudiar Angular  ');

    const tareas = service.getTareas();
    expect(tareas).toEqual([
      { id: 1, titulo: 'Estudiar Angular', completada: false },
    ]);

    tareas[0].completada = true;
    expect(service.getTareas()[0].completada).toBe(false);
  });

  it('filters tasks and changes their completion state', () => {
    service.agregarTarea('Pendiente');
    service.agregarTarea('Por completar');
    service.cambiarEstado(2);

    service.cambiarFiltro('pendientes');
    expect(service.getTareas().map((tarea) => tarea.titulo)).toEqual([
      'Pendiente',
    ]);

    service.cambiarFiltro('completadas');
    expect(service.getTareas().map((tarea) => tarea.titulo)).toEqual([
      'Por completar',
    ]);

    service.cambiarEstado(2);
    expect(service.getTareas()).toEqual([]);
  });

  it('does not add a task with a blank title', () => {
    service.agregarTarea('   ');

    expect(service.getTareas()).toEqual([]);
  });
});
