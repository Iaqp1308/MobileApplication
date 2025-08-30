
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Importamos nuestro mapa de rutas
import { RootStackParamList } from './types';

// Importamos las pantallas
import HomeScreen from '../screens/HomeScreen';
import TasksScreen from '../screens/TasksScreen';
import ListScreen from '../screens/ListScreen';

// Creamos el navegador stack, pasándole nuestro mapa de tipos
const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Inicio' }} />
        <Stack.Screen name="Tasks" component={TasksScreen} options={{ title: 'Tareas' }} />
        <Stack.Screen name="List" component={ListScreen} options={{ title: 'Listado Remoto' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
