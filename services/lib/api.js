import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE = 'https://nodebe-production.up.railway.app';

export const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000, // 10 second timeout
});

// Add response interceptor for better error handling
api.interceptors.response.use(
  (response) => {
    console.log('✅ API Response:', response.config.url, response.status);
    return response;
  },
  (error) => {
    console.log('❌ API Error:', {
      url: error.config?.url,
      method: error.config?.method,
      status: error.response?.status,
      message: error.message,
      code: error.code
    });
    return Promise.reject(error);
  }
);

// Add token to requests
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  console.log('📤 API Request:', config.method?.toUpperCase(), config.url);
  return config;
});

export const authAPI = {
  register: (userData) => {
    console.log('📝 Registering user:', userData.email);
    return api.post('/api/register', userData);
  },
  login: (credentials) => {
    console.log('🔐 Logging in user:', credentials.email);
    return api.post('/api/login', credentials);
  },
  getProfile: () => api.get('/api/profile'),
};