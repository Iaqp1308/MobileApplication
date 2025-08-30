
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const API_URL = 'https://6172cfe5110a740017222e2b.mockapi.io/elements';

// 1. Actualizamos la interfaz para incluir los campos opcionales
interface ApiElement {
  id: string;
  name: string;
  avatar: string; // Lo mantenemos por si la API lo requiere, pero no lo usaremos
  username?: string; // El ? indica que es opcional
  password?: string;
}

const ListScreen = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<ApiElement[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const json: ApiElement[] = await response.json();
        setData(json);
      } catch (e) {
        setError('Ocurrió un error al obtener los datos.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Cargando datos...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={data}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            <View style={styles.infoContainer}>
              <Text style={styles.itemName}>{item.name || '(Sin nombre)'}</Text>
              {/* 2. Renderizado condicional: solo muestra el texto si el dato existe */}
              {item.username && <Text style={styles.itemDetails}>Usuario: {item.username}</Text>}
              {item.password && <Text style={styles.itemDetails}>Contraseña: {item.password}</Text>}
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

// 3. Estilos actualizados
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: 'red',
    fontSize: 16,
  },
  itemContainer: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  infoContainer: {
    flex: 1,
  },
  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  itemDetails: {
    fontSize: 14,
    color: 'gray',
    marginTop: 4,
  },
});

export default ListScreen;
