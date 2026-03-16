import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCliente } from '../services/api';

const ClienteDetalle = () => {
  const { id } = useParams();
  const [cliente, setCliente] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    cargarCliente();
  }, [id]);

  const cargarCliente = async () => {
    try {
      setLoading(true);
      const res = await getCliente(id);
      setCliente(res.data);
      setError(null);
    } catch (error) {
      console.error('Error:', error);
      setError('No se pudo cargar la información del cliente');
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

  if (error || !cliente) {
    return (
      <div className="card">
        <div className="card-body text-center p-5">
          <h4 className="text-danger mb-3">❌ Error</h4>
          <p className="text-muted mb-4">{error || 'No se puede acceder a la información del cliente'}</p>
          <Link to="/clientes" className="btn btn-primary">
            ← Volver a Clientes
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Tarjeta de información del cliente */}
      <div className="card mb-4">
        <div className="card-header" style={{ background: '#2c3e50', color: 'white' }}>
          <h4 className="mb-0">👤 Detalle de {cliente.nombre} {cliente.apPaterno}</h4>
        </div>
        <div className="card-body">
          <div className="row">
            <div className="col-md-6">
              <p className="mb-2"><strong>ID:</strong> <span className="badge bg-secondary">{cliente.idCliente}</span></p>
              <p className="mb-2"><strong>Nombre:</strong> {cliente.nombre}</p>
              <p className="mb-2"><strong>Apellido Paterno:</strong> {cliente.apPaterno}</p>
              <p className="mb-2"><strong>Apellido Materno:</strong> {cliente.apMaterno}</p>
              <p className="mb-2"><strong>Email:</strong> {cliente.email}</p>
            </div>
            <div className="col-md-6">
              <h5 className="mb-3">📍 Dirección</h5>
              {cliente.direccion ? (
                <>
                  <p className="mb-2"><strong>Calle:</strong> {cliente.direccion.calle}</p>
                  <p className="mb-2"><strong>Número:</strong> {cliente.direccion.numero}</p>
                  <p className="mb-2"><strong>ID Dirección:</strong> {cliente.direccion.idDireccion}</p>
                </>
              ) : (
                <p className="text-muted">No tiene dirección registrada</p>
              )}
            </div>
          </div>
          <Link to="/clientes" className="btn btn-primary mt-3">
            ← Volver a Clientes
          </Link>
        </div>
      </div>

      {/* Mascotas del cliente */}
      {cliente.mascotas && cliente.mascotas.length > 0 && (
        <div className="card">
          <div className="card-header" style={{ background: '#667eea', color: 'white' }}>
            <h4 className="mb-0">🐕 Mascotas de {cliente.nombre}</h4>
          </div>
          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-striped table-hover">
                <thead className="table-dark">
                  <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Tipo</th>
                    <th>Sexo</th>
                    <th>Edad</th>
                  </tr>
                </thead>
                <tbody>
                  {cliente.mascotas.map(m => (
                    <tr key={m.idMascota}>
                      <td>{m.idMascota}</td>
                      <td>{m.nombre}</td>
                      <td>{m.tipo}</td>
                      <td>{m.sexo === 'M' ? 'Macho' : 'Hembra'}</td>
                      <td>{m.edad} años</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClienteDetalle;