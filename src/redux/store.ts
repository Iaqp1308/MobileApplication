
import { configureStore } from '@reduxjs/toolkit';
import tasksReducer from './tasksSlice';

// 1. Creamos el store, registrando el reducer de nuestro slice de tareas
export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
  },
});

// 2. Exportamos tipos para usarlos con TypeScript en toda la app
// Infiere los tipos `RootState` y `AppDispatch` del propio store
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
