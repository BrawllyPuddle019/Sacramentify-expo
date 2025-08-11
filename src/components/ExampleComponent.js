// Ejemplo de cómo usar el tema global en componentes

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { colors, typography, spacing, globalStyles } from '../styles/theme';

const ExampleComponent = () => {
  return (
    <View style={globalStyles.container}>
      {/* Usando estilos del tema */}
      <View style={globalStyles.card}>
        <Text style={globalStyles.titleMedium}>Título del Componente</Text>
        <Text style={globalStyles.bodyMedium}>
          Este es un ejemplo de cómo usar el tema global de la aplicación.
        </Text>
        
        {/* Botón con estilos del tema */}
        <TouchableOpacity style={globalStyles.primaryButton}>
          <Text style={globalStyles.primaryButtonText}>Botón Principal</Text>
        </TouchableOpacity>
        
        {/* Usando colores directamente */}
        <View style={{
          backgroundColor: colors.primaryLight,
          padding: spacing.md,
          borderRadius: 8,
          marginTop: spacing.md
        }}>
          <Text style={{
            ...typography.body2,
            color: colors.primary
          }}>
            Texto con color primario
          </Text>
        </View>
      </View>
    </View>
  );
};

export default ExampleComponent;
