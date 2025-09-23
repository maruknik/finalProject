import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE_URL = 'http://192.168.0.181:3000';

const getAuthToken = async () => {
  return null;
};

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  async (config) => {
    // Наразі токен не використовується, оскільки повна автентифікація відключена
    // const token = await getAuthToken();
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const findUserByEmail = async (email) => {
  try {
    const response = await api.get('/users');
    return response.data.find(user => user.email === email);
  } catch (error) {
    console.error('API Error (findUserByEmail):', error);
    throw error;
  }
};

export const registerUser = async (email) => {
  try {
    const response = await api.post('/users', { name: email, email });
   
    return response.data;
  } catch (error) {
    console.error('API Error (registerUser):', error);
    throw error;
  }
};

export const loginUser = async (email) => {
  try {
    const user = await findUserByEmail(email);
    if (user) {
      // Імітація успішного входу
      console.log(`User ${email} logged in successfully (simulated).`);
      return { user };
    } else {
      throw new Error('User not found');
    }
  } catch (error) {
    console.error('API Error (loginUser):', error);
    throw error;
  }
};


export const fetchViolations = async () => {
  try {
    const response = await api.get('/violations');
    return response.data;
  } catch (error) {
    console.error('API Error (fetchViolations):', error);
    throw error;
  }
};

export const fetchViolationById = async (id) => {
  try {
    const response = await api.get(`/violations/${id}`);
    return response.data;
  } catch (error) {
    console.error('API Error (fetchViolationById):', error);
    throw error;
  }
};

export const fetchViolationsByDate = async (date) => {
  try {
    const response = await api.get(`/violations/date/${date}`);
    return response.data;
  } catch (error) {
    console.error('API Error (fetchViolationsByDate):', error);
    throw error;
  }
};

export const createViolation = async (violationData) => {
  try {
    const response = await api.post('/violations', violationData);
    return response.data;
  } catch (error) {
    console.error('API Error (createViolation):', error);
    throw error;
  }
};

export const updateViolation = async (id, violationData) => {
  try {
    const response = await api.patch(`/violations/${id}`, violationData);
    return response.data;
  } catch (error) {
    console.error('API Error (updateViolation):', error);
    throw error;
  }
};

export const deleteViolation = async (id) => {
  try {
    const response = await api.delete(`/violations/${id}`);
    return response.data;
  } catch (error) {
    console.error('API Error (deleteViolation):', error);
    throw error;
  }
};

export const syncViolationsToServer = async (unsyncedViolations) => {
  try {
    for (const violation of unsyncedViolations) {
      await createViolation(violation);
    }
    return { success: true };
  } catch (error) {
    console.error('API Error (syncViolationsToServer):', error);
    throw error;
  }
};
