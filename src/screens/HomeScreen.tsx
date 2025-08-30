
import React from 'react';
import { View, Button, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';

// Usamos NativeStackScreenProps para darle tipado a las props de navegación
// Le decimos que esta pantalla (`Home`) pertenece a nuestro `RootStackParamList`
type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const HomeScreen = ({ navigation }: Props) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.buttonContainer}>
        <Button
          title="Ir a Tareas"
          onPress={() => navigation.navigate('Tasks')} // Navega a la pantalla 'Tasks'
        />
      </View>
      <View style={styles.buttonContainer}>
        <Button
          title="Ir a Listado"
          onPress={() => navigation.navigate('List')} // Navega a la pantalla 'List'
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonContainer: {
    marginVertical: 10,
    width: '60%',
  },
});

export default HomeScreen;
