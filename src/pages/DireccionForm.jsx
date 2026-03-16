import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getDireccion, createDireccion, updateDireccion, getClientes } from '../services/api';

const DireccionForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const [formData, setFormData] = useState({
    calle: '',
    numero: '',
    cliente: { idCliente: '' }
  });
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [mensaje, setMensaje] = useState({ texto: '', tipo: '' });

  useEffect(() => {
    cargarClientes();
    if (isEditMode) {
      cargarDireccion();
    }
  }, [id]);

  const cargarClientes = async () => {
    try {
      const res = await getClientes();
      setClientes(res.data);
    } catch (error) {
      console.error('Error cargando clientes:', error);
    }
  };

  const cargarDireccion = async () => {
    try {
      setLoading(true);
      const res = await getDireccion(id);
      setFormData({
        calle: res.data.calle,
        numero: res.data.numero,
        cliente: { idCliente: res.data.cliente?.idCliente || '' }
      });
    } catch (error) {
      console.error('Error:', error);
      setMensaje({ texto: 'Error cargando dirección', tipo: 'danger' });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'idCliente') {
      setFormData({ ...formData, cliente: { idCliente: parseInt(value) || '' } });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.calle || !formData.numero || !formData.cliente.idCliente) {
      setMensaje({ texto: '❌ Completa todos los campos', tipo: 'danger' });
      return;
    }

    try {
      if (isEditMode) {
        await updateDireccion(id, formData);
        setMensaje({ texto: '✅ Dirección actualizada', tipo: 'success' });
      } else {
        await createDireccion(formData);
        setMensaje({ texto: '✅ Dirección creada', tipo: 'success' });
      }
      
      setTimeout(() => navigate('/direcciones'), 1500);
    } catch (error) {
      console.error('Error:', error);
      setMensaje({ texto: '❌ Error al guardar', tipo: 'danger' });
    }
  };

  if (loading) return <div className="text-center p-5">Cargando...</div>;

  return (
    <div className="container mt-4">
      <div className="card">
        <div className="card-header bg-dark text-white">
          <h4 className="mb-0">{isEditMode ? '✏️ Editar Dirección' : '➕ Nueva Dirección'}</h4>
        </div>
        <div className="card-body">
          
          {mensaje.texto && (
            <div className={`alert alert-${mensaje.tipo} alert-dismissible fade show`}>
              {mensaje.texto}
              <button type="button" className="btn-close" onClick={() => setMensaje({ texto: '', tipo: '' })}></button>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Calle</label>
                <input
                  type="text"
                  className="form-control"
                  name="calle"
                  value={formData.calle}
                  onChange={handleChange}
                  required
                  placeholder="Ej: Av. Reforma"
                />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">Número</label>
                <input
                  type="text"
                  className="form-control"
                  name="numero"
                  value={formData.numero}
                  onChange={handleChange}
                  required
                  placeholder="Ej: 123"
                />
              </div>
              <div className="col-md-12 mb-3">
                <label className="form-label">Cliente</label>
                <select
                  className="form-control"
                  name="idCliente"
                  value={formData.cliente.idCliente}
                  onChange={handleChange}
                  required
                >
                  <option value="">Seleccionar cliente</option>
                  {clientes.map(c => (
                    <option key={c.idCliente} value={c.idCliente}>
                      {c.nombre} {c.apPaterno} - {c.email}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary">
                {isEditMode ? '💾 Actualizar' : '💾 Guardar'}
              </button>
              <Link to="/direcciones" className="btn btn-secondary">
                Cancelar
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

// 👇 ¡ESTA LÍNEA ES LA QUE FALTA!
export default DireccionForm;