import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ClientesPage from './pages/ClientesPage';
import ClienteDetalle from './pages/ClienteDetalle';
import MascotasPage from './pages/MascotasPage';
import MascotaDetalle from './pages/MascotaDetalle';
import ServiciosPage from './pages/ServiciosPage';
import AsignarPage from './pages/AsignarPage';
import DireccionesPage from './pages/DireccionesPage';        
import DireccionDetalle from './pages/DireccionDetalle';      
import DireccionForm from './pages/DireccionForm';           
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<ClientesPage />} />
          <Route path="/clientes" element={<ClientesPage />} />
          <Route path="/cliente/:id" element={<ClienteDetalle />} />
          <Route path="/mascotas" element={<MascotasPage />} />
          <Route path="/mascota/:id" element={<MascotaDetalle />} />
          <Route path="/servicios" element={<ServiciosPage />} />
          <Route path="/asignar" element={<AsignarPage />} />
          <Route path="/direcciones" element={<DireccionesPage />} />
          <Route path="/direccion/:id" element={<DireccionDetalle />} />
          <Route path="/direccion/nueva" element={<DireccionForm />} />
          <Route path="/direccion/editar/:id" element={<DireccionForm />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;