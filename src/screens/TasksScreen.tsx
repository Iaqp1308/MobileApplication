
import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Button,
  Modal,
  TextInput,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector, useDispatch } from 'react-redux';
import { addTask } from '../redux/tasksSlice';
import type { RootState, AppDispatch } from '../redux/store';

const TasksScreen = () => {
  // --- ESTADO DEL COMPONENTE ---
  // Estado para controlar la visibilidad del modal
  const [modalVisible, setModalVisible] = useState(false);
  // Estado para guardar el texto del input para la nueva tarea
  const [newTaskDescription, setNewTaskDescription] = useState('');

  // --- CONEXIÓN CON REDUX ---
  // useDispatch es el "despachador" de acciones. Lo usamos para enviar nuestras solicitudes de cambio al store.
  const dispatch: AppDispatch = useDispatch();

  // useSelector nos permite leer datos del store. Aquí, seleccionamos la lista de tareas.
  // Usamos RootState para que TypeScript sepa la forma exacta de nuestro estado global.
  const tasks = useSelector((state: RootState) => state.tasks.tasks);

  // --- MANEJADORES DE EVENTOS ---
  const handleAddTask = () => {
    // 1. Validación: No permitir tareas vacías (quitamos espacios en blanco para verificar)
    if (newTaskDescription.trim() === '') {
      // 2. Usar Alert.alert para una experiencia nativa
      Alert.alert(
        'Atención',
        'La descripción de la tarea no puede estar vacía.',
        [{ text: 'OK' }]
      );
      return;
    }

    // 3. Despachar la acción: Enviamos la acción `addTask` con la descripción como payload.
    dispatch(addTask(newTaskDescription));

    // 4. Limpiar y cerrar: Reseteamos el input y cerramos el modal para la siguiente vez.
    setNewTaskDescription('');
    setModalVisible(false);
  };

  // --- RENDERIZADO DEL COMPONENTE ---
  return (
    <SafeAreaView style={styles.container}>
      {/* Listado de tareas renderizado con FlatList */}
      <FlatList
        data={tasks}
        renderItem={({ item }) => (
          <View style={styles.taskItem}>
            <Text>{item.description}</Text>
          </View>
        )}
        keyExtractor={item => item.id}
        ListEmptyComponent={<Text style={styles.emptyText}>No hay tareas aún. ¡Añade una!</Text>}
      />

      {/* Botón para abrir el modal de agregar tarea */}
      <Button title="Agregar Nuevo Task" onPress={() => setModalVisible(true)} />

      {/* Modal para el formulario de nueva tarea */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.modalView}>
            <Text style={styles.modalTitle}>Nueva Tarea</Text>
            <TextInput
              style={styles.input}
              placeholder="Descripción de la tarea"
              value={newTaskDescription}
              onChangeText={setNewTaskDescription}
            />
            <View style={styles.modalButtons}>
              <Button title="Cancelar" onPress={() => setModalVisible(false)} color="red" />
              <Button title="Guardar" onPress={handleAddTask} />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

// --- ESTILOS ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  taskItem: {
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: 'gray',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)', // Fondo semitransparente
  },
  modalView: {
    width: '80%',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  input: {
    width: '100%',
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
});

export default TasksScreen;
