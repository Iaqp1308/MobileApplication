
import React from 'react';
import { render, fireEvent, screen, waitFor } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import tasksReducer, { addTask } from '../../src/redux/tasksSlice';
import TasksScreen from '../../src/screens/TasksScreen';

// Función auxiliar para renderizar componentes con un store de Redux simulado
const renderWithProviders = (component, { preloadedState } = {}) => {
  const store = configureStore({ reducer: { tasks: tasksReducer }, preloadedState });
  return render(<Provider store={store}>{component}</Provider>);
};

describe('TasksScreen', () => {
  // Test 1: Verifica que las tareas iniciales se muestren
  it('debería renderizar las tareas de un estado precargado', () => {
    const initialState = {
      tasks: {
        tasks: [{ id: '1', description: 'Tarea de prueba inicial' }],
      },
    };
    renderWithProviders(<TasksScreen />, { preloadedState: initialState });

    expect(screen.getByText('Tarea de prueba inicial')).toBeTruthy();
  });

  // Test 2: Verifica que el modal se abre
  it('debería mostrar el modal al presionar "Agregar Nuevo Task"', () => {
    renderWithProviders(<TasksScreen />);

    // Simula el clic en el botón
    fireEvent.press(screen.getByText('Agregar Nuevo Task'));

    // Verifica que el título del modal esté visible
    expect(screen.getByText('Nueva Tarea')).toBeTruthy();
  });

  // Test 3: Verifica que se puede agregar una nueva tarea
  it('debería despachar la acción addTask al guardar una nueva tarea', async () => {
    // Usamos un store real para espiar su método dispatch
    const store = configureStore({ reducer: { tasks: tasksReducer } });
    const mockDispatch = jest.spyOn(store, 'dispatch');

    render(
      <Provider store={store}>
        <TasksScreen />
      </Provider>
    );

    // 1. Abrir el modal
    fireEvent.press(screen.getByText('Agregar Nuevo Task'));

    // 2. Escribir en el input
    const descriptionInput = screen.getByPlaceholderText('Descripción de la tarea');
    fireEvent.changeText(descriptionInput, 'Completar el reto');

    // 3. Presionar el botón de guardar
    fireEvent.press(screen.getByText('Guardar'));

    // 4. Verificar que la acción correcta fue despachada
    // Usamos waitFor para dar tiempo a que se ejecuten las acciones asíncronas del modal
    await waitFor(() => {
      // Verificamos que dispatch fue llamado con la acción addTask y el payload correcto
      expect(mockDispatch).toHaveBeenCalledWith(addTask('Completar el reto'));
    });

    // 5. (Opcional) Verificar que el modal se cerró
    expect(screen.queryByText('Nueva Tarea')).toBeNull();
  });

  // Test 4: Verifica la validación del campo vacío
  it('no debería despachar addTask si el input está vacío', () => {
    const store = configureStore({ reducer: { tasks: tasksReducer } });
    const mockDispatch = jest.spyOn(store, 'dispatch');

    render(
      <Provider store={store}>
        <TasksScreen />
      </Provider>
    );

    fireEvent.press(screen.getByText('Agregar Nuevo Task'));
    fireEvent.press(screen.getByText('Guardar'));

    // Verificamos que dispatch NUNCA fue llamado
    expect(mockDispatch).not.toHaveBeenCalled();
  });
});
