import React, { useState, useEffect } from 'react';
import { getMascotas, getServicios, getMascota, getServicio, createAsignacion } from '../services/api';
import './AsignarPage.css';

const AsignarPage = () => {
  const [mascotas, setMascotas] = useState([]);
  const [servicios, setServicios] = useState([]);
  const [idMascotaBusqueda, setIdMascotaBusqueda] = useState('');
  const [idServicioBusqueda, setIdServicioBusqueda] = useState('');
  const [resultadoMascota, setResultadoMascota] = useState(null);
  const [resultadoServicio, setResultadoServicio] = useState(null);
  const [formData, setFormData] = useState({
    fecha: new Date().toISOString().split('T')[0],
    nota: '',
    mascota: { idMascota: '' },
    servicio: { idServicio: '' }
  });
  const [mensaje, setMensaje] = useState({ texto: '', tipo: '' });
  const [cargando, setCargando] = useState({ mascotas: true, servicios: true });

  useEffect(() => {
    cargarMascotas();
    cargarServicios();
  }, []);

  // 🔹 Asegura que mascotas sea un array
  const cargarMascotas = async () => {
    try {
      setCargando(prev => ({ ...prev, mascotas: true }));
      const res = await getMascotas();
      console.log('📦 Respuesta mascotas:', res.data);
      
      // Validar y convertir a array
      let mascotasArray = [];
      if (Array.isArray(res.data)) {
        mascotasArray = res.data;
      } else if (res.data && typeof res.data === 'object') {
        
        mascotasArray = Object.values(res.data);
        console.log('🔄 Convertido a array:', mascotasArray);
      } else {
        console.warn('⚠️ Respuesta no esperada:', res.data);
        mascotasArray = [];
      }
      
      setMascotas(mascotasArray);
    } catch (error) {
      console.error('Error cargando mascotas:', error);
      setMascotas([]);
      mostrarMensaje('❌ Error al cargar mascotas', 'danger');
    } finally {
      setCargando(prev => ({ ...prev, mascotas: false }));
    }
  };

  
  const cargarServicios = async () => {
    try {
      setCargando(prev => ({ ...prev, servicios: true }));
      const res = await getServicios();
      console.log('📦 Respuesta servicios:', res.data);
      
      // Validar y convertir a array
      let serviciosArray = [];
      if (Array.isArray(res.data)) {
        serviciosArray = res.data;
      } else if (res.data && typeof res.data === 'object') {
        serviciosArray = Object.values(res.data);
        console.log('🔄 Convertido a array:', serviciosArray);
      } else {
        console.warn('⚠️ Respuesta no esperada:', res.data);
        serviciosArray = [];
      }
      
      setServicios(serviciosArray);
    } catch (error) {
      console.error('Error cargando servicios:', error);
      setServicios([]);
      mostrarMensaje('❌ Error al cargar servicios', 'danger');
    } finally {
      setCargando(prev => ({ ...prev, servicios: false }));
    }
  };

  const mostrarMensaje = (texto, tipo) => {
    setMensaje({ texto, tipo });
    setTimeout(() => setMensaje({ texto: '', tipo: '' }), 3000);
  };

  const buscarMascotaPorId = async () => {
    if (!idMascotaBusqueda) {
      mostrarMensaje('❌ Ingresa un ID de mascota', 'warning');
      return;
    }
    try {
      const res = await getMascota(idMascotaBusqueda);
      setResultadoMascota(res.data);
      setFormData(prev => ({ ...prev, mascota: { idMascota: res.data.idMascota } }));
      mostrarMensaje('✅ Mascota encontrada', 'success');
    } catch (error) {
      console.error('Error:', error);
      mostrarMensaje('❌ Mascota no encontrada', 'danger');
      setResultadoMascota(null);
    }
  };

  const buscarServicioPorId = async () => {
    if (!idServicioBusqueda) {
      mostrarMensaje('❌ Ingresa un ID de servicio', 'warning');
      return;
    }
    try {
      const res = await getServicio(idServicioBusqueda);
      setResultadoServicio(res.data);
      setFormData(prev => ({ ...prev, servicio: { idServicio: res.data.idServicio } }));
      mostrarMensaje('✅ Servicio encontrado', 'success');
    } catch (error) {
      console.error('Error:', error);
      mostrarMensaje('❌ Servicio no encontrado', 'danger');
      setResultadoServicio(null);
    }
  };

  const limpiarBusquedaMascota = () => {
    setResultadoMascota(null);
    setIdMascotaBusqueda('');
    setFormData(prev => ({ ...prev, mascota: { idMascota: '' } }));
  };

  const limpiarBusquedaServicio = () => {
    setResultadoServicio(null);
    setIdServicioBusqueda('');
    setFormData(prev => ({ ...prev, servicio: { idServicio: '' } }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'idMascota') {
      setFormData({ ...formData, mascota: { idMascota: parseInt(value) || '' } });
    } else if (name === 'idServicio') {
      setFormData({ ...formData, servicio: { idServicio: parseInt(value) || '' } });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.mascota.idMascota) {
      mostrarMensaje('❌ Por favor, selecciona una mascota', 'danger');
      return;
    }
    if (!formData.servicio.idServicio) {
      mostrarMensaje('❌ Por favor, selecciona un servicio', 'danger');
      return;
    }

    try {
      await createAsignacion(formData);
      mostrarMensaje('✅ Servicio asignado correctamente', 'success');
      setFormData({
        fecha: new Date().toISOString().split('T')[0],
        nota: '',
        mascota: { idMascota: '' },
        servicio: { idServicio: '' }
      });
      setResultadoMascota(null);
      setResultadoServicio(null);
      
     
      cargarMascotas();
      cargarServicios();
    } catch (error) {
      console.error('Error:', error);
      mostrarMensaje('❌ Error al asignar el servicio', 'danger');
    }
  };

  // Verificar si está cargando
  if (cargando.mascotas || cargando.servicios) {
    return (
      <div className="asignar-container">
        <div className="text-center p-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
          <p className="mt-3">Cargando datos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="asignar-container">
      
      {mensaje.texto && (
        <div className={`alert alert-${mensaje.tipo}`}>
          <span>{mensaje.texto}</span>
        </div>
      )}

      <div className="asignar-card">
        <div className="asignar-header">
          <h4>
            <span>📌</span> Asignar Servicio a Mascota
          </h4>
        </div>
        <div className="asignar-body">
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              
              {/* PRIMERA FILA - MASCOTA Y SERVICIO */}
              
              {/* Mascota con buscador */}
              <div className="form-group">
                <label>
                  <span>🐕</span> Mascota
                </label>
                <div className="d-flex gap-2 mb-2">
                  <input
                    type="number"
                    className="form-control"
                    placeholder="ID Mascota"
                    value={idMascotaBusqueda}
                    onChange={(e) => setIdMascotaBusqueda(e.target.value)}
                  />
                  <button type="button" className="btn btn-primary" onClick={buscarMascotaPorId}>
                    🔍
                  </button>
                  {resultadoMascota && (
                    <button type="button" className="btn btn-secondary" onClick={limpiarBusquedaMascota}>
                      ✖
                    </button>
                  )}
                </div>
                <select
                  className="form-control"
                  name="idMascota"
                  value={formData.mascota.idMascota}
                  onChange={handleChange}
                  required
                >
                  <option value="">-- Seleccione una mascota --</option>
                  {resultadoMascota ? (
                    <option value={resultadoMascota.idMascota}>
                      {resultadoMascota.nombre} ({resultadoMascota.tipo}) - Dueño: {resultadoMascota.cliente?.nombre || 'N/A'}
                    </option>
                  ) : (
                    Array.isArray(mascotas) && mascotas.length > 0 ? (
                      mascotas.map(m => (
                        <option key={m.idMascota} value={m.idMascota}>
                          {m.nombre} ({m.tipo}) - Dueño: {m.cliente?.nombre || 'N/A'}
                        </option>
                      ))
                    ) : (
                      <option value="" disabled>No hay mascotas disponibles</option>
                    )
                  )}
                </select>
              </div>

              {/* Servicio con buscador */}
              <div className="form-group">
                <label>
                  <span>💊</span> Servicio
                </label>
                <div className="d-flex gap-2 mb-2">
                  <input
                    type="number"
                    className="form-control"
                    placeholder="ID Servicio"
                    value={idServicioBusqueda}
                    onChange={(e) => setIdServicioBusqueda(e.target.value)}
                  />
                  <button type="button" className="btn btn-primary" onClick={buscarServicioPorId}>
                    🔍
                  </button>
                  {resultadoServicio && (
                    <button type="button" className="btn btn-secondary" onClick={limpiarBusquedaServicio}>
                      ✖
                    </button>
                  )}
                </div>
                <select
                  className="form-control"
                  name="idServicio"
                  value={formData.servicio.idServicio}
                  onChange={handleChange}
                  required
                >
                  <option value="">-- Seleccione un servicio --</option>
                  {resultadoServicio ? (
                    <option value={resultadoServicio.idServicio}>
                      {resultadoServicio.descripcion} - ${resultadoServicio.precio}
                    </option>
                  ) : (
                    Array.isArray(servicios) && servicios.length > 0 ? (
                      servicios.map(s => (
                        <option key={s.idServicio} value={s.idServicio}>
                          {s.descripcion} - ${s.precio}
                        </option>
                      ))
                    ) : (
                      <option value="" disabled>No hay servicios disponibles</option>
                    )
                  )}
                </select>
              </div>

              {/* SEGUNDA FILA - FECHA Y NOTA */}
              
              {/* Fecha */}
              <div className="form-group">
                <label>
                  <span>📅</span> Fecha
                </label>
                <input
                  type="date"
                  className="form-control"
                  name="fecha"
                  value={formData.fecha}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Nota */}
              <div className="form-group">
                <label>
                  <span>📝</span> Nota (opcional)
                </label>
                <input
                  type="text"
                  className="form-control"
                  name="nota"
                  value={formData.nota}
                  onChange={handleChange}
                  placeholder="Ej: Baño completo, Corte de uñas..."
                />
              </div>
            </div>

            <button type="submit" className="btn-asignar">
              <span>➕</span> Asignar Servicio
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AsignarPage;