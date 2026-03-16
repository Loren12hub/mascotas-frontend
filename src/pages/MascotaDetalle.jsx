import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMascota } from '../services/api';

const MascotaDetalle = () => {
  const { id } = useParams();
  const [mascota, setMascota] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    cargarMascota();
  }, [id]);

  const cargarMascota = async () => {
    try {
      setLoading(true);
      const res = await getMascota(id);
      setMascota(res.data);
      setError(null);
    } catch (error) {
      console.error('Error:', error);
      setError('No se pudo cargar la información de la mascota');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center p-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
        <p className="mt-3">Cargando información...</p>
      </div>
    );
  }

  if (error || !mascota) {
    return (
      <div className="card">
        <div className="card-body text-center p-5">
          <h4 className="text-danger mb-3">❌ Error</h4>
          <p className="text-muted mb-4">{error || 'No se puede acceder a la información de la mascota'}</p>
          <Link to="/mascotas" className="btn btn-primary">
            ← Volver a Mascotas
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="card mb-4">
        <div className="card-header" style={{ background: '#2c3e50', color: 'white' }}>
          <h4 className="mb-0">🐕 Detalle de {mascota.nombre}</h4>
        </div>
        <div className="card-body">
          <div className="row">
            <div className="col-md-6">
              <p className="mb-2"><strong>ID:</strong> <span className="badge bg-secondary">{mascota.idMascota}</span></p>
              <p className="mb-2"><strong>Nombre:</strong> {mascota.nombre}</p>
              <p className="mb-2"><strong>Tipo:</strong> {mascota.tipo}</p>
              <p className="mb-2"><strong>Sexo:</strong> {mascota.sexo === 'M' ? 'Macho' : 'Hembra'}</p>
            </div>
            <div className="col-md-6">
              <p className="mb-2"><strong>Edad:</strong> {mascota.edad} años</p>
              <p className="mb-2">
                <strong>Estado:</strong> 
                <span className={`ms-2 ${mascota.enPeligro ? 'peligro-badge' : 'seguro-badge'}`}>
                  {mascota.enPeligro ? '⚠️ En peligro' : '✅ Seguro'}
                </span>
              </p>
              <p className="mb-2"><strong>Dueño:</strong> {mascota.cliente?.nombre} {mascota.cliente?.apPaterno}</p>
              <p className="mb-2"><strong>Email:</strong> {mascota.cliente?.email || 'No registrado'}</p>
            </div>
          </div>
          <Link to="/mascotas" className="btn btn-primary mt-3">
            ← Volver a Mascotas
          </Link>
        </div>
      </div>

      <div className="card">
        <div className="card-header" style={{ background: '#667eea', color: 'white' }}>
          <h4 className="mb-0">📋 Historial de Servicios</h4>
        </div>
        <div className="card-body">
          {!mascota.mascotaServicios || mascota.mascotaServicios.length === 0 ? (
            <div className="text-center py-4">
              <p className="text-muted mb-3">Esta mascota no tiene servicios registrados</p>
              <Link to="/asignar" className="btn btn-success">
                ➕ Asignar Servicio
              </Link>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped table-hover">
                <thead className="table-dark">
                  <tr>
                    <th>Fecha</th>
                    <th>Nota</th>
                  </tr>
                </thead>
                <tbody>
                  {mascota.mascotaServicios.map((item, index) => (
                    <tr key={item.idMascotaServicio || index}>
                      <td>{new Date(item.fecha).toLocaleDateString()}</td>
                      <td>{item.nota || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MascotaDetalle;