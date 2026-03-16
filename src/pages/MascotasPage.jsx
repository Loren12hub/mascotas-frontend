import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMascotas, getMascota, getClientes, createMascota, updateMascota, deleteMascota } from '../services/api';

const MascotasPage = () => {
  const [mascotas, setMascotas] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [idBusqueda, setIdBusqueda] = useState('');
  const [resultadoBusqueda, setResultadoBusqueda] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [formData, setFormData] = useState({
    nombre: '',
    sexo: 'M',
    tipo: '',
    edad: '',
    enPeligro: false,
    cliente: { idCliente: '' }
  });

  const [editando, setEditando] = useState(null);
  const [editFormData, setEditFormData] = useState({
    nombre: '',
    sexo: 'M',
    tipo: '',
    edad: '',
    enPeligro: false,
    cliente: { idCliente: '' }
  });

  useEffect(() => {
    cargarMascotas();
    cargarClientes();
  }, []);

  // 🔹 FUNCIÓN CORREGIDA: Asegura que mascotas sea un array
  const cargarMascotas = async () => {
    try {
      setCargando(true);
      const res = await getMascotas();
      console.log('📦 Mascotas - Respuesta:', res.data);
      
      // Validar y convertir a array
      let mascotasArray = [];
      if (Array.isArray(res.data)) {
        mascotasArray = res.data;
      } else if (res.data && typeof res.data === 'object') {
        // Si es un objeto (ej: { "1": {...}, "2": {...} })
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
    } finally {
      setCargando(false);
    }
  };

  // 🔹 FUNCIÓN CORREGIDA: Asegura que clientes sea un array
  const cargarClientes = async () => {
    try {
      const res = await getClientes();
      console.log('👥 Clientes - Respuesta:', res.data);
      
      if (Array.isArray(res.data)) {
        setClientes(res.data);
      } else if (res.data && typeof res.data === 'object') {
        setClientes(Object.values(res.data));
      } else {
        setClientes([]);
      }
    } catch (error) {
      console.error('Error cargando clientes:', error);
      setClientes([]);
    }
  };

  const buscarPorId = async () => {
    if (!idBusqueda) return;
    try {
      const res = await getMascota(idBusqueda);
      setResultadoBusqueda(res.data);
    } catch (error) {
      alert('❌ Mascota no encontrada');
      setResultadoBusqueda(null);
    }
  };

  const limpiarBusqueda = () => {
    setResultadoBusqueda(null);
    setIdBusqueda('');
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === 'idCliente') {
      setFormData({ ...formData, cliente: { idCliente: parseInt(value) || '' } });
    } else {
      setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createMascota(formData);
      alert('✅ Mascota creada');
      setFormData({
        nombre: '',
        sexo: 'M',
        tipo: '',
        edad: '',
        enPeligro: false,
        cliente: { idCliente: '' }
      });
      cargarMascotas();
    } catch (error) {
      console.error('Error creando mascota:', error);
      alert('❌ Error al crear mascota');
    }
  };

  const handleEdit = async (id) => {
    if (!id) return;
    try {
      const response = await getMascota(id);
      setEditando(id);
      setEditFormData({
        ...response.data,
        cliente: { idCliente: response.data.cliente?.idCliente || '' }
      });
    } catch (error) {
      console.error('Error cargando mascota:', error);
      alert('❌ No se pudo cargar la mascota');
    }
  };

  const handleCancelEdit = () => {
    setEditando(null);
    setEditFormData({
      nombre: '',
      sexo: 'M',
      tipo: '',
      edad: '',
      enPeligro: false,
      cliente: { idCliente: '' }
    });
  };

  const handleUpdate = async (id) => {
    if (!id) return;
    try {
      await updateMascota(id, editFormData);
      alert('✅ Mascota actualizada correctamente');
      setEditando(null);
      cargarMascotas();
    } catch (error) {
      console.error('Error actualizando mascota:', error);
      alert('❌ Error al actualizar mascota');
    }
  };

  const handleEditChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === 'idCliente') {
      setEditFormData({ ...editFormData, cliente: { idCliente: parseInt(value) || '' } });
    } else {
      setEditFormData({ ...editFormData, [name]: type === 'checkbox' ? checked : value });
    }
  };

  const handleDelete = async (id) => {
    if (!id) return;
    if (window.confirm('¿Eliminar mascota?')) {
      try {
        await deleteMascota(id);
        alert('✅ Mascota eliminada');
        cargarMascotas();
      } catch (error) {
        console.error('Error eliminando mascota:', error);
        alert('❌ No se puede eliminar: la mascota tiene servicios asignados');
      }
    }
  };

  // Determinar qué mascotas mostrar
  const mascotasAMostrar = resultadoBusqueda
    ? (Array.isArray(resultadoBusqueda) ? resultadoBusqueda : [resultadoBusqueda])
    : mascotas;

  if (cargando) {
    return (
      <div className="text-center p-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
        <p className="mt-3">Cargando mascotas...</p>
      </div>
    );
  }

  return (
    <div>
      {/* Formulario */}
      <div className="card">
        <div className="card-header success">
          <h4>➕ Nueva Mascota</h4>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label>Nombre</label>
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                  placeholder="Ej: Rex"
                />
              </div>
              <div className="form-group">
                <label>Sexo</label>
                <select name="sexo" value={formData.sexo} onChange={handleChange} className="select-custom">
                  <option value="M">Macho</option>
                  <option value="F">Hembra</option>
                </select>
              </div>
              <div className="form-group">
                <label>Tipo</label>
                <input
                  type="text"
                  name="tipo"
                  value={formData.tipo}
                  onChange={handleChange}
                  required
                  placeholder="Ej: Perro, Gato"
                />
              </div>
              <div className="form-group">
                <label>Edad</label>
                <input
                  type="number"
                  name="edad"
                  value={formData.edad}
                  onChange={handleChange}
                  required
                  placeholder="Ej: 3"
                />
              </div>
              <div className="form-group">
                <label>Dueño</label>
                <select name="idCliente" value={formData.cliente.idCliente} onChange={handleChange} required className="select-custom">
                  <option value="">Seleccionar dueño</option>
                  {Array.isArray(clientes) && clientes.map(c => (
                    <option key={c?.idCliente} value={c?.idCliente}>
                      {c?.nombre} {c?.apPaterno}
                    </option>
                  ))}
                </select>
              </div>
              <div className="checkbox-group">
                <input
                  type="checkbox"
                  name="enPeligro"
                  checked={formData.enPeligro}
                  onChange={handleChange}
                  id="enPeligro"
                />
                <label htmlFor="enPeligro">¿Está en peligro?</label>
              </div>
            </div>
            <button type="submit" className="btn btn-success">
              💾 Guardar Mascota
            </button>
          </form>
        </div>
      </div>

      {/* Buscador por ID */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>📋 Lista de Mascotas</h4>
        <div className="d-flex gap-2">
          <input
            type="number"
            className="form-control"
            placeholder="Buscar por ID..."
            style={{ width: '180px' }}
            value={idBusqueda}
            onChange={(e) => setIdBusqueda(e.target.value)}
          />
          <button className="btn btn-primary" onClick={buscarPorId}>
            🔍 Buscar
          </button>
          {resultadoBusqueda && (
            <button className="btn btn-secondary" onClick={limpiarBusqueda}>
              ✖ Limpiar
            </button>
          )}
        </div>
      </div>

      {/* Tabla */}
      <div className="card">
        <div className="card-header" style={{ background: '#2c3e50' }}>
          <h4 style={{ margin: 0, color: 'white' }}>Lista de Mascotas</h4>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Sexo</th>
                  <th>Tipo</th>
                  <th>Edad</th>
                  <th>Dueño</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {!Array.isArray(mascotasAMostrar) || mascotasAMostrar.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="empty-state">
                      No hay mascotas registradas
                    </td>
                  </tr>
                ) : (
                  mascotasAMostrar.map(m => (
                    <tr key={m?.idMascota || Math.random()}>
                      <td><span className="badge">{m?.idMascota}</span></td>

                      {editando === m?.idMascota ? (
                        // MODO EDICIÓN
                        <>
                          <td>
                            <input
                              type="text"
                              name="nombre"
                              value={editFormData.nombre || ''}
                              onChange={handleEditChange}
                              className="form-control"
                              style={{ width: '100px' }}
                            />
                          </td>
                          <td>
                            <select name="sexo" value={editFormData.sexo} onChange={handleEditChange} className="form-control" style={{ width: '80px' }}>
                              <option value="M">Macho</option>
                              <option value="F">Hembra</option>
                            </select>
                          </td>
                          <td>
                            <input
                              type="text"
                              name="tipo"
                              value={editFormData.tipo || ''}
                              onChange={handleEditChange}
                              className="form-control"
                              style={{ width: '100px' }}
                            />
                          </td>
                          <td>
                            <input
                              type="number"
                              name="edad"
                              value={editFormData.edad || ''}
                              onChange={handleEditChange}
                              className="form-control"
                              style={{ width: '60px' }}
                            />
                          </td>
                          <td>
                            <select name="idCliente" value={editFormData.cliente?.idCliente || ''} onChange={handleEditChange} className="form-control" style={{ width: '100px' }}>
                              <option value="">Dueño</option>
                              {Array.isArray(clientes) && clientes.map(c => (
                                <option key={c?.idCliente} value={c?.idCliente}>
                                  {c?.nombre}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td>
                            <input
                              type="checkbox"
                              name="enPeligro"
                              checked={editFormData.enPeligro || false}
                              onChange={handleEditChange}
                            />
                          </td>
                          <td>
                            <button
                              className="btn btn-success btn-sm me-2"
                              onClick={() => handleUpdate(m.idMascota)}
                            >
                              💾
                            </button>
                            <button
                              className="btn btn-secondary btn-sm"
                              onClick={handleCancelEdit}
                            >
                              ❌
                            </button>
                          </td>
                        </>
                      ) : (
                        // MODO VISTA NORMAL
                        <>
                          <td><strong>{m?.nombre}</strong></td>
                          <td>{m?.sexo === 'M' ? 'Macho' : 'Hembra'}</td>
                          <td>{m?.tipo}</td>
                          <td>{m?.edad} años</td>
                          <td>{m?.cliente?.nombre} {m?.cliente?.apPaterno}</td>
                          <td>
                            <span className={m?.enPeligro ? 'peligro-badge' : 'seguro-badge'}>
                              {m?.enPeligro ? '⚠️ Peligro' : '✅ Seguro'}
                            </span>
                          </td>
                          <td>
                            <Link to={`/mascota/${m?.idMascota}`} className="btn btn-info btn-sm me-2">
                              👁️ Ver
                            </Link>
                            <button
                              className="btn btn-warning btn-sm me-2"
                              onClick={() => handleEdit(m?.idMascota)}
                            >
                              ✏️
                            </button>
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => handleDelete(m?.idMascota)}
                            >
                              🗑️
                            </button>
                          </td>
                        </>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MascotasPage;