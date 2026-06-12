import axios from 'axios';

const BASE_URL = 'http://localhost:8080';

// Returns Basic Auth header value from stored credentials
const getAuthHeader = () => {
  const credentials = localStorage.getItem('credentials');
  return credentials ? `Basic ${credentials}` : '';
};

const api = axios.create({ baseURL: BASE_URL });

api.interceptors.request.use((config) => {
  const auth = getAuthHeader();
  if (auth) config.headers.Authorization = auth;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('credentials');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Register: create a new user
export const register = (data) => axios.post(`${BASE_URL}/api/auth/register`, data);

// Login: verify credentials via login endpoint, then store for Basic Auth
export const login = async (username, password) => {
  await axios.post(`${BASE_URL}/api/auth/login`, { username, password });
  const encoded = btoa(`${username}:${password}`);
  localStorage.setItem('credentials', encoded);
};

// Patients
export const getPatients = () => api.get('/api/patients');
export const createPatient = (data) => api.post('/api/patients', data);
export const deletePatient = (id) => api.delete(`/api/patients/${id}`);

// Doctors
export const getDoctors = () => api.get('/api/doctors');
export const createDoctor = (data) => api.post('/api/doctors', data);
export const deleteDoctor = (id) => api.delete(`/api/doctors/${id}`);

// Appointments
export const getAppointments = () => api.get('/api/appointments');
export const createAppointment = (data) => api.post('/api/appointments', data);
export const deleteAppointment = (id) => api.delete(`/api/appointments/${id}`);

export default api;
