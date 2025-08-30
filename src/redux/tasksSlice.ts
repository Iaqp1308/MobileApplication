
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// 1. Definimos la estructura de una tarea individual
export interface Task {
  id: string;
  description: string;
}

// 2. Definimos la estructura del estado que manejará este slice
interface TasksState {
  tasks: Task[];
}

// 3. Establecemos el estado inicial (comienza con una lista de tareas vacía)
const initialState: TasksState = {
  tasks: [],
};

// 4. Creamos el slice
const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    // 5. Definimos la acción "addTask". Redux Toolkit se encarga de la inmutabilidad.
    addTask: (state, action: PayloadAction<string>) => {
      const newTask: Task = {
        id: new Date().toISOString(), // Usamos la fecha como ID simple y único
        description: action.payload, // El payload de la acción es la descripción
      };
      state.tasks.push(newTask);
    },
  },
});

// 6. Exportamos la acción para poder usarla en los componentes
export const { addTask } = tasksSlice.actions;

// 7. Exportamos el reducer para agregarlo a nuestro store
export default tasksSlice.reducer;
