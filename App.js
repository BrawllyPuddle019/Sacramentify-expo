import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from './src/screens/LoginScreen';
import ActasScreen from './src/screens/ActasScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ title: 'Iniciar sesión' }}
        />
        <Stack.Screen 
          name="Actas" 
          component={ActasScreen} 
          options={{ title: 'Actas Sacramentales' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}