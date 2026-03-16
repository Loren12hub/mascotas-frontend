import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getClientes, getCliente, createCliente, updateCliente, deleteCliente } from '../services/api';
import './ClientesPage.css';

const ClientesPage = () => {
  const [clientes, setClientes] = useState([]);
  const [idBusqueda, setIdBusqueda] = useState('');
  const [resultadoBusqueda, setResultadoBusqueda] = useState(null);
  const [formData, setFormData] = useState({
    nombre: '',
    apPaterno: '',
    apMaterno: '',
    email: ''
  });

  const [editando, setEditando] = useState(null);
  const [editFormData, setEditFormData] = useState({
    nombre: '',
    apPaterno: '',
    apMaterno: '',
    email: ''
  });

  useEffect(() => {
    cargarClientes();
  }, []);

  const cargarClientes = async () => {
    try {
      const response = await getClientes();
      const datos = response?.data;
      setClientes(Array.isArray(datos) ? datos : []);
    } catch (error) {
      console.error('Error cargando clientes:', error);
      setClientes([]);
    }
  };

  const buscarPorId = async () => {
    if (!idBusqueda) return;
    try {
      const res = await getCliente(idBusqueda);
      setResultadoBusqueda(res.data);
    } catch (error) {
      alert('❌ Cliente no encontrado');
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
    try {
      await createCliente(formData);
      alert('✅ Cliente creado exitosamente');
      setFormData({ nombre: '', apPaterno: '', apMaterno: '', email: '' });
      cargarClientes();
    } catch (error) {
      console.error('Error creando cliente:', error);
      alert('❌ Error al crear cliente');
    }
  };

  const handleEdit = async (id) => {
    try {
      const response = await getCliente(id);
      setEditando(id);
      setEditFormData(response.data);
    } catch (error) {
      console.error('Error cargando cliente:', error);
    }
  };

  const handleCancelEdit = () => {
    setEditando(null);
    setEditFormData({ nombre: '', apPaterno: '', apMaterno: '', email: '' });
  };

  const handleUpdate = async (id) => {
    try {
      await updateCliente(id, editFormData);
      alert('✅ Cliente actualizado correctamente');
      setEditando(null);
      cargarClientes();
    } catch (error) {
      console.error('Error actualizando cliente:', error);
      alert('❌ Error al actualizar cliente');
    }
  };

  const handleEditChange = (e) => {
    setEditFormData({ ...editFormData, [e.target.name]: e.target.value });
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este cliente?')) {
      try {
        await deleteCliente(id);
        cargarClientes();
      } catch (error) {
        console.error('Error eliminando cliente:', error);
        alert('❌ No se puede eliminar: tiene mascotas asociadas');
      }
    }
  };

  const clientesAMostrar = resultadoBusqueda
    ? (Array.isArray(resultadoBusqueda) ? resultadoBusqueda : [resultadoBusqueda])
    : (Array.isArray(clientes) ? clientes : []);

  return (
    <div className="clientes-container">
      {/* Tarjeta de formulario */}
      <div className="form-card">
        <div className="form-header">
          <h4>➕ Nuevo Cliente</h4>
        </div>
        <div className="form-body">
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
                  placeholder="Ej: Juan"
                />
              </div>
              <div className="form-group">
                <label>Apellido Paterno</label>
                <input
                  type="text"
                  name="apPaterno"
                  value={formData.apPaterno}
                  onChange={handleChange}
                  required
                  placeholder="Ej: Pérez"
                />
              </div>
              <div className="form-group">
                <label>Apellido Materno</label>
                <input
                  type="text"
                  name="apMaterno"
                  value={formData.apMaterno}
                  onChange={handleChange}
                  required
                  placeholder="Ej: García"
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="ejemplo@email.com"
                />
              </div>
            </div>
            <button type="submit" className="btn-submit">
              💾 Guardar Cliente
            </button>
          </form>
        </div>
      </div>

      {/* Buscador por ID - CON CLASES PERSONALIZADAS */}
      <div className="header-with-search">
        <h4>📋 Lista de Clientes</h4>
        <div className="search-group">
          <input
            type="number"
            className="search-input"
            placeholder="Buscar por ID..."
            value={idBusqueda}
            onChange={(e) => setIdBusqueda(e.target.value)}
          />
          <button className="btn-custom btn-custom-primary" onClick={buscarPorId}>
            🔍 Buscar
          </button>
          {resultadoBusqueda && (
            <button className="btn-custom btn-custom-secondary" onClick={limpiarBusqueda}>
              ✖ Limpiar
            </button>
          )}
        </div>
      </div>

      {/* Tarjeta de tabla */}
      <div className="table-card">
        <div className="table-header">
          <h4>Lista de Clientes</h4>
          <span className="total-badge">Total: {clientes.length}</span>
        </div>
        <div className="table-responsive">
          <table className="clientes-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Apellido Paterno</th>
                <th>Apellido Materno</th>
                <th>Email</th>
                <th>Dirección</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {clientesAMostrar.length === 0 ? (
                <tr>
                  <td colSpan="7" className="empty-state">
                    No hay clientes registrados
                  </td>
                </tr>
              ) : (
                clientesAMostrar.map(cliente => (
                  <tr key={cliente?.idCliente || Math.random()}>
                    <td><span className="id-badge">{cliente?.idCliente}</span></td>

                    {editando === cliente?.idCliente ? (
                      // MODO EDICIÓN
                      <>
                        <td>
                          <input
                            type="text"
                            name="nombre"
                            value={editFormData.nombre || ''}
                            onChange={handleEditChange}
                            className="form-control"
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            name="apPaterno"
                            value={editFormData.apPaterno || ''}
                            onChange={handleEditChange}
                            className="form-control"
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            name="apMaterno"
                            value={editFormData.apMaterno || ''}
                            onChange={handleEditChange}
                            className="form-control"
                          />
                        </td>
                        <td>
                          <input
                            type="email"
                            name="email"
                            value={editFormData.email || ''}
                            onChange={handleEditChange}
                            className="form-control"
                          />
                        </td>
                        <td>
                          <span className="text-muted">En edición</span>
                        </td>
                        <td>
                          <div className="action-buttons">
                            <button
                              className="btn-custom btn-custom-success"
                              onClick={() => handleUpdate(cliente.idCliente)}
                            >
                              💾 Guardar
                            </button>
                            <button
                              className="btn-custom btn-custom-secondary"
                              onClick={handleCancelEdit}
                            >
                              ❌ Cancelar
                            </button>
                          </div>
                        </td>
                      </>
                    ) : (
                      // MODO VISTA NORMAL
                      <>
                        <td><strong>{cliente?.nombre}</strong></td>
                        <td>{cliente?.apPaterno}</td>
                        <td>{cliente?.apMaterno}</td>
                        <td>
                          <a href={`mailto:${cliente?.email}`} className="email-link">
                            {cliente?.email}
                          </a>
                        </td>
                        <td>
                          {cliente?.direccion ? (
                            <span className="direccion-badge">
                              {cliente.direccion.calle} {cliente.direccion.numero}
                            </span>
                          ) : (
                            <span className="direccion-badge empty">Sin dirección</span>
                          )}
                        </td>
                        <td>
                          <div className="action-buttons">
                            <Link
                              to={`/cliente/${cliente?.idCliente}`}
                              className="btn-custom btn-custom-info"
                              title="Ver detalles"
                            >
                              👁️
                            </Link>
                            <button
                              className="btn-custom btn-custom-warning"
                              onClick={() => handleEdit(cliente?.idCliente)}
                              title="Editar"
                            >
                              ✏️
                            </button>
                            <button
                              className="btn-custom btn-custom-danger"
                              onClick={() => handleDelete(cliente?.idCliente)}
                              title="Eliminar"
                            >
                              🗑️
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

export default ClientesPage;