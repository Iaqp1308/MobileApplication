
import React from 'react';
import { render, waitFor, screen } from '@testing-library/react-native';
import ListScreen from '../../src/screens/ListScreen';

// Mock de la función fetch global
global.fetch = jest.fn();

describe('ListScreen', () => {
  // Limpiamos los mocks antes de cada prueba
  beforeEach(() => {
    (fetch as jest.Mock).mockClear();
  });

  it('debería mostrar el indicador de carga inicialmente', () => {
    render(<ListScreen />);
    expect(screen.getByText('Cargando datos...')).toBeTruthy();
  });

  it('debería mostrar una lista de elementos en un fetch exitoso', async () => {
    const mockData = [
      { id: '1', name: 'Elemento de Prueba 1', username: 'user1' },
    ];

    // Corregimos el mock para que devuelva una estructura de respuesta válida
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: jest.fn().mockResolvedValue(mockData),
    });

    render(<ListScreen />);

    // waitFor espera a que la UI se actualice
    await waitFor(() => {
      expect(screen.getByText('Elemento de Prueba 1')).toBeTruthy();
    });

    // Verificamos que el indicador de carga haya desaparecido
    expect(screen.queryByText('Cargando datos...')).toBeNull();
  });

  it('debería mostrar un mensaje de error si el fetch falla', async () => {
    // Simulamos un error de red
    (fetch as jest.Mock).mockRejectedValueOnce(new Error('Error de red simulado'));

    render(<ListScreen />);

    // Esperamos a que aparezca el mensaje de error
    await waitFor(() => {
      expect(screen.getByText('Ocurrió un error al obtener los datos.')).toBeTruthy();
    });
  });
});
