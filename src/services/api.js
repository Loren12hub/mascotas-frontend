import axios from 'axios';

// API URL backend
const API_URL = 'https://mascotas-backend-8bbn.onrender.com';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

// ========== CLIENTES ==========
export const getClientes = () => api.get('/cliente');
export const getCliente = (id) => api.get(`/cliente/${id}`);
export const createCliente = (data) => api.post('/cliente', data);
export const updateCliente = (id, data) => api.put(`/cliente/${id}`, data);
export const deleteCliente = (id) => api.delete(`/cliente/${id}`);

// ========== MASCOTAS ==========
export const getMascotas = () => api.get('/mascota');
export const getMascota = (id) => api.get(`/mascota/${id}`);
export const createMascota = (data) => api.post('/mascota', data);
export const updateMascota = (id, data) => api.put(`/mascota/${id}`, data);
export const deleteMascota = (id) => api.delete(`/mascota/${id}`);

// ========== SERVICIOS ==========
export const getServicios = () => api.get('/servicio');
export const getServicio = (id) => api.get(`/servicio/${id}`);
export const createServicio = (data) => api.post('/servicio', data);
export const updateServicio = (id, data) => api.put(`/servicio/${id}`, data);
export const deleteServicio = (id) => api.delete(`/servicio/${id}`);

// ========== DIRECCIONES ==========
export const getDirecciones = () => api.get('/direccion');
export const getDireccion = (id) => api.get(`/direccion/${id}`);
export const createDireccion = (data) => api.post('/direccion', data);
export const updateDireccion = (id, data) => api.put(`/direccion/${id}`, data);
export const deleteDireccion = (id) => api.delete(`/direccion/${id}`);

// ========== ASIGNACIONES ==========
export const getAsignaciones = () => api.get('/mascotaservicio');
export const getAsignacion = (id) => api.get(`/mascotaservicio/${id}`);
export const createAsignacion = (data) => api.post('/mascotaservicio', data);
export const updateAsignacion = (id, data) => api.put(`/mascotaservicio/${id}`, data);
export const deleteAsignacion = (id) => api.delete(`/mascotaservicio/${id}`);

// ========== HISTORIAL POR MASCOTA ==========
export const getHistorialMascota = (idMascota) => api.get(`/mascotaservicio/mascota/${idMascota}`);

export default api;