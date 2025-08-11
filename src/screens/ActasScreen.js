import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { getActas } from '../services/api';

export default function ActasScreen() {
  const [actas, setActas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchActas = async () => {
      try {
        const response = await getActas();
        // El backend responde con { success, data: [...], pagination }
        if (response && response.success && Array.isArray(response.data)) {
          setActas(response.data);
        } else {
          setActas([]);
        }
      } catch (error) {
        console.error(error);
        setActas([]);
      } finally {
        setLoading(false);
      }
    };
    fetchActas();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={actas}
        keyExtractor={(item, index) => {
          // Usar cve_actas como key si existe, si no el índice
          if (item.cve_actas !== undefined && item.cve_actas !== null) {
            return item.cve_actas.toString();
          }
          if (item.id !== undefined && item.id !== null) {
            return item.id.toString();
          }
          return index.toString();
        }}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.title}>
              {/* Mostrar nombre del sacramento de forma robusta y segura */}
              {(() => {
                if (item.tipoActa && typeof item.tipoActa === 'object') {
                  if (typeof item.tipoActa.nombre_sacramento === 'string') return item.tipoActa.nombre_sacramento;
                  if (typeof item.tipoActa.nombre === 'string') return item.tipoActa.nombre;
                  return 'Sin sacramento';
                }
                if (typeof item.tipoActa === 'string') return item.tipoActa;
                if (typeof item.tipo_acta === 'string') return item.tipo_acta;
                return String(item.tipoActa ?? item.tipo_acta ?? 'Sin sacramento');
              })()}
            </Text>
            <Text>Número: {item.numero_consecutivo ?? item.numero ?? ''}</Text>
            <Text>Fecha: {item.fecha}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  item: {
    backgroundColor: '#f9f9f9',
    padding: 15,
    marginBottom: 10,
    borderRadius: 5,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});