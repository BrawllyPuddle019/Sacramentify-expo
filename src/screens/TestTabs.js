import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

function TestScreen1() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Pantalla de Actas de Prueba</Text>
      <Text style={styles.subtext}>Si ves esta pantalla y las pestañas abajo, ¡funciona!</Text>
    </View>
  );
}

function TestScreen2() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Pantalla de Perfil de Prueba</Text>
      <Text style={styles.subtext}>Si ves esta pantalla y las pestañas abajo, ¡funciona!</Text>
    </View>
  );
}

export default function TestTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Actas') {
            iconName = 'document-text-outline';
          } else if (route.name === 'Perfil') {
            iconName = 'person-circle-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#32465b',
        tabBarInactiveTintColor: 'gray',
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 2,
          borderTopColor: '#32465b',
          height: 70,
          paddingBottom: 10,
          paddingTop: 10,
        },
      })}
    >
      <Tab.Screen name="Actas" component={TestScreen1} />
      <Tab.Screen name="Perfil" component={TestScreen2} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    paddingBottom: 70,
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#32465b',
    marginBottom: 16,
    textAlign: 'center',
  },
  subtext: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
});
