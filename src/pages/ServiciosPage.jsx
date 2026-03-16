import React, { useState, useEffect } from 'react';
import { getServicios, getServicio, createServicio, updateServicio, deleteServicio } from '../services/api';
import './ServiciosPage.css';

const ServiciosPage = () => {
  const [servicios, setServicios] = useState([]);
  const [idBusqueda, setIdBusqueda] = useState('');
  const [resultadoBusqueda, setResultadoBusqueda] = useState(null);
  const [formData, setFormData] = useState({ descripcion: '', precio: '' });
  const [editando, setEditando] = useState(null);
  const [editFormData, setEditFormData] = useState({ descripcion: '', precio: '' });
  const [mensaje, setMensaje] = useState({ texto: '', tipo: '' });

  useEffect(() => {
    cargarServicios();
  }, []);

  const cargarServicios = async () => {
    try {
      const res = await getServicios();
      setServicios(res.data);
    } catch (error) {
      console.error('Error cargando servicios:', error);
    }
  };

  const mostrarMensaje = (texto, tipo) => {
    setMensaje({ texto, tipo });
    setTimeout(() => setMensaje({ texto: '', tipo: '' }), 3000);
  };

  const buscarPorId = async () => {
    if (!idBusqueda) return;
    try {
      const res = await getServicio(idBusqueda);
      setResultadoBusqueda(res.data);
    } catch (error) {
      alert('❌ Servicio no encontrado');
      setResultadoBusqueda(null);
    }
  };

  const limpiarBusqueda = () => {
    setResultadoBusqueda(null);
    setIdBusqueda('');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.descripcion || !formData.precio) {
      mostrarMensaje('❌ Completa todos los campos', 'danger');
      return;
    }
    try {
      await createServicio(formData);
      mostrarMensaje('✅ Servicio creado', 'success');
      setFormData({ descripcion: '', precio: '' });
      cargarServicios();
    } catch (error) {
      mostrarMensaje('❌ Error al crear servicio', 'danger');
    }
  };

  const handleEdit = (servicio) => {
    setEditando(servicio.idServicio);
    setEditFormData({
      descripcion: servicio.descripcion,
      precio: servicio.precio
    });
  };

  const handleCancelEdit = () => {
    setEditando(null);
    setEditFormData({ descripcion: '', precio: '' });
  };

  const handleUpdate = async (id) => {
    try {
      await updateServicio(id, editFormData);
      mostrarMensaje('✅ Servicio actualizado', 'success');
      setEditando(null);
      cargarServicios();
    } catch (error) {
      mostrarMensaje('❌ Error al actualizar', 'danger');
    }
  };

  const handleDelete = async (id, descripcion) => {
    if (window.confirm(`¿Eliminar servicio "${descripcion}"?`)) {
      try {
        await deleteServicio(id);
        mostrarMensaje('✅ Servicio eliminado', 'success');
        cargarServicios();
      } catch (error) {
        mostrarMensaje('❌ No se puede eliminar: tiene asignaciones', 'danger');
      }
    }
  };

  const handleEditChange = (e) => {
    setEditFormData({ ...editFormData, [e.target.name]: e.target.value });
  };

  const serviciosAMostrar = resultadoBusqueda ? [resultadoBusqueda] : servicios;

  return (
    <div className="servicios-container">
      
      {mensaje.texto && (
        <div className={`alert alert-${mensaje.tipo}`}>
          {mensaje.texto}
        </div>
      )}

      <div className="form-card">
        <div className="form-header">
          <h4>➕ Nuevo Servicio</h4>
        </div>
        <div className="form-body">
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Descripción del servicio</label>
                <input
                  type="text"
                  name="descripcion"
                  value={formData.descripcion}
                  onChange={handleChange}
                  placeholder="Ej: Baño medicado, Corte de uñas, Vacuna..."
                  required
                />
              </div>
              <div className="form-group">
                <label>Precio ($)</label>
                <input
                  type="number"
                  step="0.01"
                  name="precio"
                  value={formData.precio}
                  onChange={handleChange}
                  placeholder="0.00"
                  required
                />
              </div>
            </div>
            <button type="submit" className="btn-submit">
              💾 Guardar Servicio
            </button>
          </form>
        </div>
      </div>

      {/* Buscador por ID */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>📋 Lista de Servicios</h4>
        <div className="d-flex gap-2">
          <input
            type="number"
            className="form-control"
            placeholder="Buscar por ID..."
            style={{ width: '150px' }}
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

      <div className="table-card">
        <div className="table-header">
          <h4>Lista de Servicios</h4>
          <span className="total-badge">Total: {servicios.length}</span>
        </div>
        <div className="table-responsive">
          <table className="servicios-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Descripción</th>
                <th>Precio</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {serviciosAMostrar.length === 0 ? (
                <tr>
                  <td colSpan="4" className="empty-state">
                    No hay servicios registrados
                  </td>
                </tr>
              ) : (
                serviciosAMostrar.map(servicio => (
                  <tr key={servicio.idServicio}>
                    <td>
                      <span className="id-badge">{servicio.idServicio}</span>
                    </td>
                    
                    {editando === servicio.idServicio ? (
                      <>
                        <td>
                          <input
                            type="text"
                            className="edit-input"
                            name="descripcion"
                            value={editFormData.descripcion}
                            onChange={handleEditChange}
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            step="0.01"
                            className="edit-input"
                            style={{ width: '100px' }}
                            name="precio"
                            value={editFormData.precio}
                            onChange={handleEditChange}
                          />
                        </td>
                        <td>
                          <button
                            className="btn-save"
                            onClick={() => handleUpdate(servicio.idServicio)}
                          >
                            💾 Guardar
                          </button>
                          <button
                            className="btn-cancel"
                            onClick={handleCancelEdit}
                          >
                            ❌ Cancelar
                          </button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td><strong>{servicio.descripcion}</strong></td>
                        <td>${servicio.precio}</td>
                        <td>
                          <div className="action-buttons">
                            <button
                              className="btn-edit"
                              onClick={() => handleEdit(servicio)}
                            >
                              ✏️ Editar
                            </button>
                            <button
                              className="btn-delete"
                              onClick={() => handleDelete(servicio.idServicio, servicio.descripcion)}
                            >
                              🗑️ Eliminar
                            </button>
                          </div>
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
  );
};

export default ServiciosPage;