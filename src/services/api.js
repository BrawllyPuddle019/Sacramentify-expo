import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const api = axios.create({
  baseURL: 'https://sacramentify-2.onrender.com/api',
});

// Interceptor para añadir el token a cada petición
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  config.headers.Accept = 'application/json';
  return config;
});

// Login de usuario
export const login = async (email, password) => {
  try {
    const response = await api.post('/mobile/login', { email, password });
    if (response.data && response.data.token) {
      await AsyncStorage.setItem('auth_token', response.data.token);
    }
    if (response.data && response.data.user) {
      await AsyncStorage.setItem('userName', response.data.user.name || '');
      await AsyncStorage.setItem('userEmail', response.data.user.email || '');
    }
    return response.data;
  } catch (error) {
    // Manejo de errores más robusto
    if (error.response && error.response.data) {
      throw error.response.data;
    } else {
      throw { message: 'Error de red o servidor no disponible' };
    }
  }
};

// Obtener actas (requiere token)
export const getActas = async () => {
  try {
    const response = await api.get('/mobile/actas');
    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      throw error.response.data;
    } else {
      throw { message: 'Error de red o servidor no disponible' };
    }
  }
};

// Logout (requiere token)
export const logout = async () => {
  try {
    await api.post('/mobile/logout');
    await AsyncStorage.removeItem('auth_token');
    return true;
  } catch (error) {
    await AsyncStorage.removeItem('auth_token');
    return false;
  }
};

// Cambiar contraseña (requiere token)
export const changePassword = async (currentPassword, newPassword) => {
  try {
    const response = await api.post('/mobile/change-password', {
      current_password: currentPassword,
      new_password: newPassword,
      new_password_confirmation: newPassword // El backend requiere confirmación
    });
    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      throw error.response.data;
    } else {
      throw { message: 'Error de red o servidor no disponible' };
    }
  }
};