import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// ============================================
// CORRECT CONFIGURATION
// ============================================

// Option 1 (Recommended):
const INFINITYFREE_URL = 'https://aksagensetservices.co.ke'; // No /demo here
const DEMO_BASE_URL = `${INFINITYFREE_URL}/demo`; // /demo added here

console.log('🔗 Demo API Base URL:', DEMO_BASE_URL);

// ============================================
// AXIOS INSTANCE
// ============================================

const demoApi = axios.create({
  baseURL: DEMO_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  timeout: 15000,
});

// Request interceptor for logging
demoApi.interceptors.request.use(
  (config) => {
    console.log(`🚀 ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for logging
demoApi.interceptors.response.use(
  (response) => {
    console.log(`✅ ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('❌ Response error:', {
      url: error.config?.url,
      status: error.response?.status,
      message: error.message,
    });
    
    // Handle common errors
    if (error.code === 'ECONNABORTED') {
      console.error('⏰ Request timeout - check your internet connection');
    }
    
    if (error.response?.status === 404) {
      console.error('🔍 Endpoint not found - check backend files');
    }
    
    return Promise.reject(error);
  }
);

// ============================================
// SIMPLIFIED API SERVICE (Remove unused endpoints for now)
// ============================================

export const demoApiService = {
  // ========== DATABASE SETUP ==========
  setupDatabase: () => demoApi.get('/setup.php'),
  
  // ========== AUTHENTICATION ==========
  register: (userData: any) => demoApi.post('/register.php', userData),
  login: (credentials: any) => demoApi.post('/login.php', credentials),
  
  // ========== USERS ==========
  getUsers: () => demoApi.get('/users.php'),
  
  // ========== TEST CONNECTION ==========
  testConnection: async () => {
    try {
      const response = await demoApi.get('/setup.php');
      return {
        success: true,
        message: 'Connected to API',
        data: response.data
      };
    } catch (error: any) {
      throw new Error(`Cannot connect to ${DEMO_BASE_URL}: ${error.message}`);
    }
  },
  
  // ========== LOCAL STORAGE ==========
  clearLocalData: async () => {
    await AsyncStorage.removeItem('demoUser');
    return { success: true, message: 'Local data cleared' };
  },
  
  isLoggedIn: async () => {
    const userData = await AsyncStorage.getItem('demoUser');
    return !!userData;
  },
  
  getCurrentUser: async () => {
    const userData = await AsyncStorage.getItem('demoUser');
    return userData ? JSON.parse(userData) : null;
  },
  
  logout: async () => {
    await AsyncStorage.removeItem('demoUser');
    return { success: true, message: 'Logged out successfully' };
  },
};

// ============================================
// HELPER FUNCTIONS
// ============================================

export const formatCurrency = (amount: number): string => {
  return `KSh ${amount.toLocaleString('en-KE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-KE', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export default demoApiService;