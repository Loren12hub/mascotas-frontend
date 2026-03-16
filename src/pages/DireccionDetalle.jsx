import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getDireccion, updateDireccion, deleteDireccion } from '../services/api';

const DireccionDetalle = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [direccion, setDireccion] = useState(null);
  const [editando, setEditando] = useState(false);
  const [formData, setFormData] = useState({ calle: '', numero: '' });
  const [loading, setLoading] = useState(true);
  const [mensaje, setMensaje] = useState({ texto: '', tipo: '' });

  useEffect(() => {
    cargarDireccion();
  }, [id]);

  const cargarDireccion = async () => {
    try {
      setLoading(true);
      const res = await getDireccion(id);
      setDireccion(res.data);
      setFormData({ calle: res.data.calle, numero: res.data.numero });
    } catch (error) {
      console.error('Error:', error);
      setMensaje({ texto: 'Error cargando dirección', tipo: 'danger' });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    try {
      await updateDireccion(id, formData);
      setMensaje({ texto: '✅ Dirección actualizada', tipo: 'success' });
      setEditando(false);
      cargarDireccion();
    } catch (error) {
      console.error('Error:', error);
      setMensaje({ texto: '❌ Error al actualizar', tipo: 'danger' });
    }
  };

  const handleDelete = async () => {
    if (window.confirm('¿Eliminar dirección?')) {
      try {
        await deleteDireccion(id);
        navigate('/direcciones');
      } catch (error) {
        console.error('Error:', error);
        setMensaje({ texto: '❌ Error al eliminar', tipo: 'danger' });
      }
    }
  };

  if (loading) {
    return (
      <div className="text-center p-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
        <p className="mt-3">Cargando dirección...</p>
      </div>
    );
  }

  if (!direccion) {
    return (
      <div className="card">
        <div className="card-body text-center p-5">
          <h4 className="text-danger">❌ Error</h4>
          <p>Dirección no encontrada</p>
          <Link to="/direcciones" className="btn btn-primary">Volver</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="card">
        <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
          <h4 className="mb-0">📍 Detalle de Dirección #{id}</h4>
          <Link to="/direcciones" className="btn btn-light btn-sm">← Volver</Link>
        </div>
        <div className="card-body">
          
          {mensaje.texto && (
            <div className={`alert alert-${mensaje.tipo} alert-dismissible fade show`}>
              {mensaje.texto}
              <button type="button" className="btn-close" onClick={() => setMensaje({ texto: '', tipo: '' })}></button>
            </div>
          )}

          <div className="row mb-4">
            <div className="col-md-6">
              <h5>Información de la dirección</h5>
              <table className="table">
                <tbody>
                  <tr>
                    <th>ID Dirección:</th>
                    <td>{direccion.idDireccion}</td>
                  </tr>
                  <tr>
                    <th>Calle:</th>
                    <td>
                      {editando ? (
                        <input
                          type="text"
                          name="calle"
                          className="form-control"
                          value={formData.calle}
                          onChange={handleChange}
                        />
                      ) : (
                        direccion.calle
                      )}
                    </td>
                  </tr>
                  <tr>
                    <th>Número:</th>
                    <td>
                      {editando ? (
                        <input
                          type="text"
                          name="numero"
                          className="form-control"
                          value={formData.numero}
                          onChange={handleChange}
                        />
                      ) : (
                        direccion.numero
                      )}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="col-md-6">
              <h5>Cliente asociado</h5>
              {direccion.cliente ? (
                <table className="table">
                  <tbody>
                    <tr>
                      <th>ID Cliente:</th>
                      <td>
                        <Link to={`/cliente/${direccion.cliente.idCliente}`}>
                          {direccion.cliente.idCliente}
                        </Link>
                      </td>
                    </tr>
                    <tr>
                      <th>Nombre:</th>
                      <td>{direccion.cliente.nombre} {direccion.cliente.apPaterno}</td>
                    </tr>
                    <tr>
                      <th>Email:</th>
                      <td>{direccion.cliente.email}</td>
                    </tr>
                  </tbody>
                </table>
              ) : (
                <p className="text-muted">Sin cliente asociado</p>
              )}
            </div>
          </div>

          <div className="d-flex gap-2">
            {editando ? (
              <>
                <button className="btn btn-success" onClick={handleUpdate}>
                  💾 Guardar Cambios
                </button>
                <button className="btn btn-secondary" onClick={() => setEditando(false)}>
                  ❌ Cancelar
                </button>
              </>
            ) : (
              <button className="btn btn-warning" onClick={() => setEditando(true)}>
                ✏️ Editar Dirección
              </button>
            )}
            <button className="btn btn-danger" onClick={handleDelete}>
              🗑️ Eliminar Dirección
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// 👇 ¡ESTA LÍNEA ES LA QUE FALTA!
export default DireccionDetalle;