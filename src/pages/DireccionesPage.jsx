import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  getDirecciones, 
  getDireccion, 
  createDireccion, 
  updateDireccion, 
  deleteDireccion,
  getClientes 
} from '../services/api';
import './DireccionesPage.css';

const DireccionesPage = () => {
  const [direcciones, setDirecciones] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [idBusqueda, setIdBusqueda] = useState('');
  const [resultadoBusqueda, setResultadoBusqueda] = useState(null);
  
  // Estado para el formulario
  const [formData, setFormData] = useState({
    calle: '',
    numero: '',
    cliente: { idCliente: '' }
  });

  // Estado para edición
  const [editando, setEditando] = useState(null);
  const [editFormData, setEditFormData] = useState({
    calle: '',
    numero: '',
    cliente: { idCliente: '' }
  });

  // Mensajes de feedback
  const [mensaje, setMensaje] = useState({ texto: '', tipo: '' });

  useEffect(() => {
    cargarDirecciones();
    cargarClientes();
  }, []);

  const cargarDirecciones = async () => {
    try {
      const res = await getDirecciones();
      setDirecciones(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error('Error cargando direcciones:', error);
      setDirecciones([]);
    }
  };

  const cargarClientes = async () => {
    try {
      const res = await getClientes();
      setClientes(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error('Error cargando clientes:', error);
      setClientes([]);
    }
  };

  const mostrarMensaje = (texto, tipo) => {
    setMensaje({ texto, tipo });
    setTimeout(() => setMensaje({ texto: '', tipo: '' }), 3000);
  };

  // ===== BÚSQUEDA =====
  const buscarPorId = async () => {
    if (!idBusqueda) return;
    try {
      const res = await getDireccion(idBusqueda);
      setResultadoBusqueda(res.data);
      mostrarMensaje('✅ Dirección encontrada', 'success');
    } catch (error) {
      alert('❌ Dirección no encontrada');
      setResultadoBusqueda(null);
    }
  };

  const limpiarBusqueda = () => {
    setResultadoBusqueda(null);
    setIdBusqueda('');
  };

  // ===== CREAR =====
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleClienteChange = (e) => {
    setFormData({
      ...formData,
      cliente: { idCliente: parseInt(e.target.value) }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.cliente.idCliente) {
      alert('❌ Debes seleccionar un cliente');
      return;
    }

    try {
      await createDireccion(formData);
      mostrarMensaje('✅ Dirección creada exitosamente', 'success');
      setFormData({ calle: '', numero: '', cliente: { idCliente: '' } });
      cargarDirecciones();
    } catch (error) {
      console.error('Error creando dirección:', error);
      mostrarMensaje('❌ Error al crear dirección', 'danger');
    }
  };

  // ===== EDITAR =====
  const handleEdit = async (id) => {
    try {
      const response = await getDireccion(id);
      const direccion = response.data;
      setEditando(id);
      setEditFormData({
        calle: direccion.calle || '',
        numero: direccion.numero || '',
        cliente: { idCliente: direccion.cliente?.idCliente || '' }
      });
    } catch (error) {
      console.error('Error cargando dirección:', error);
    }
  };

  const handleCancelEdit = () => {
    setEditando(null);
    setEditFormData({ calle: '', numero: '', cliente: { idCliente: '' } });
  };

  const handleEditChange = (e) => {
    setEditFormData({
      ...editFormData,
      [e.target.name]: e.target.value
    });
  };

  const handleEditClienteChange = (e) => {
    setEditFormData({
      ...editFormData,
      cliente: { idCliente: parseInt(e.target.value) }
    });
  };

  const handleUpdate = async (id) => {
    try {
      await updateDireccion(id, editFormData);
      mostrarMensaje('✅ Dirección actualizada correctamente', 'success');
      setEditando(null);
      cargarDirecciones();
    } catch (error) {
      console.error('Error actualizando dirección:', error);
      mostrarMensaje('❌ Error al actualizar dirección', 'danger');
    }
  };

  // ===== ELIMINAR =====
  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta dirección?')) {
      try {
        await deleteDireccion(id);
        mostrarMensaje('✅ Dirección eliminada', 'success');
        cargarDirecciones();
      } catch (error) {
        console.error('Error eliminando dirección:', error);
        mostrarMensaje('❌ Error al eliminar', 'danger');
      }
    }
  };

  // Determinar qué direcciones mostrar
  const direccionesAMostrar = resultadoBusqueda
    ? (Array.isArray(resultadoBusqueda) ? resultadoBusqueda : [resultadoBusqueda])
    : direcciones;

  return (
    <div className="direcciones-container">
      {/* Mensaje de feedback */}
      {mensaje.texto && (
        <div className={`alert alert-${mensaje.tipo} alert-dismissible fade show`} style={{ marginBottom: '1rem' }}>
          {mensaje.texto}
          <button type="button" className="btn-close" onClick={() => setMensaje({ texto: '', tipo: '' })}></button>
        </div>
      )}

      {/* Tarjeta de formulario para nueva dirección */}
      <div className="form-card">
        <div className="form-header">
          <h4>➕ Nueva Dirección</h4>
        </div>
        <div className="form-body">
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label>Cliente</label>
                <select
                  name="clienteId"
                  value={formData.cliente.idCliente}
                  onChange={handleClienteChange}
                  required
                >
                  <option value="">Seleccionar cliente...</option>
                  {clientes.map(cliente => (
                    <option key={cliente.idCliente} value={cliente.idCliente}>
                      {cliente.nombre} {cliente.apPaterno} {cliente.apMaterno}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Calle</label>
                <input
                  type="text"
                  name="calle"
                  value={formData.calle}
                  onChange={handleChange}
                  required
                  placeholder="Ej: Av. Principal"
                />
              </div>
              <div className="form-group">
                <label>Número</label>
                <input
                  type="text"
                  name="numero"
                  value={formData.numero}
                  onChange={handleChange}
                  required
                  placeholder="Ej: 123"
                />
              </div>
            </div>
            <button type="submit" className="btn-submit">
              💾 Guardar Dirección
            </button>
          </form>
        </div>
      </div>

      {/* Buscador por ID */}
      <div className="search-box">
        <input
          type="number"
          placeholder="Buscar dirección por ID..."
          value={idBusqueda}
          onChange={(e) => setIdBusqueda(e.target.value)}
        />
        <button onClick={buscarPorId}>🔍 Buscar</button>
        {resultadoBusqueda && (
          <button className="secondary" onClick={limpiarBusqueda}>
            ✖ Limpiar
          </button>
        )}
      </div>

      {/* Tarjeta de tabla */}
      <div className="table-card">
        <div className="table-header">
          <h4>📍 Lista de Direcciones</h4>
          <span className="total-badge">Total: {direcciones.length}</span>
        </div>
        <div className="table-responsive">
          <table className="direcciones-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Cliente</th>
                <th>Calle</th>
                <th>Número</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {direccionesAMostrar.length === 0 ? (
                <tr>
                  <td colSpan="5" className="empty-state">
                    No hay direcciones registradas
                  </td>
                </tr>
              ) : (
                direccionesAMostrar.map(direccion => (
                  <tr key={direccion?.idDireccion || Math.random()}>
                    <td>
                      <span className="id-badge">{direccion?.idDireccion}</span>
                    </td>

                    {editando === direccion?.idDireccion ? (
                      // MODO EDICIÓN
                      <>
                        <td>
                          <select
                            value={editFormData.cliente.idCliente}
                            onChange={handleEditClienteChange}
                            className="form-control"
                            required
                          >
                            <option value="">Seleccionar...</option>
                            {clientes.map(c => (
                              <option key={c.idCliente} value={c.idCliente}>
                                {c.nombre} {c.apPaterno}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td>
                          <input
                            type="text"
                            name="calle"
                            value={editFormData.calle}
                            onChange={handleEditChange}
                            className="form-control"
                            required
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            name="numero"
                            value={editFormData.numero}
                            onChange={handleEditChange}
                            className="form-control"
                            required
                          />
                        </td>
                        <td>
                          <button
                            className="btn btn-success btn-sm me-2"
                            onClick={() => handleUpdate(direccion.idDireccion)}
                          >
                            💾 Guardar
                          </button>
                          <button
                            className="btn btn-secondary btn-sm"
                            onClick={handleCancelEdit}
                          >
                            ❌ Cancelar
                          </button>
                        </td>
                      </>
                    ) : (
                      // MODO VISTA NORMAL
                      <>
                        <td>
                          <Link to={`/cliente/${direccion?.cliente?.idCliente}`} className="cliente-badge">
                            {direccion?.cliente ? (
                              `${direccion.cliente.nombre} ${direccion.cliente.apPaterno}`
                            ) : (
                              'Sin cliente'
                            )}
                          </Link>
                        </td>
                        <td><strong>{direccion?.calle}</strong></td>
                        <td>{direccion?.numero}</td>
                        <td>
                          <button
                            className="btn-icon edit"
                            onClick={() => handleEdit(direccion?.idDireccion)}
                            title="Editar"
                          >
                            ✏️
                          </button>
                          <button
                            className="btn-icon delete"
                            onClick={() => handleDelete(direccion?.idDireccion)}
                            title="Eliminar"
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
  );
};

export default DireccionesPage;