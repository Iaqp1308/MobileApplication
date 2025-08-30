
import tasksReducer, { addTask, Task } from '../../src/redux/tasksSlice';

describe('tasksSlice', () => {
  // Test 1: Probar el estado inicial
  it('debería devolver el estado inicial', () => {
    // Llamamos al reducer sin estado previo y sin acción
    const initialState = {
      tasks: [],
    };
    expect(tasksReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  // Test 2: Probar la acción de agregar una tarea
  it('debería manejar la acción addTask', () => {
    // Definimos un estado inicial vacío
    const initialState = {
      tasks: [],
    };

    const taskDescription = 'Hacer prueba unitaria';

    // Ejecutamos el reducer con la acción addTask
    const newState = tasksReducer(initialState, addTask(taskDescription));

    // Verificamos los resultados
    // 1. El array de tareas ahora debe tener 1 elemento
    expect(newState.tasks.length).toBe(1);

    // 2. La descripción de la nueva tarea debe ser la que pasamos en la acción
    expect(newState.tasks[0].description).toBe(taskDescription);
  });

  // Test 3: Probar que no se modifica el estado original (inmutabilidad)
  it('debería agregar una nueva tarea sin modificar el estado original', () => {
    const originalState = {
      tasks: [{ id: '1', description: 'Tarea existente' }],
    };

    const taskDescription = 'Nueva tarea';

    // Creamos una copia del estado original para comparar después
    const originalStateCopy = JSON.parse(JSON.stringify(originalState));

    tasksReducer(originalState, addTask(taskDescription));

    // Verificamos que el estado original no haya sido mutado
    expect(originalState).toEqual(originalStateCopy);
  });
});
