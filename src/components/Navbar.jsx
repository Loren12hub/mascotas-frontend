import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  
  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar-container">
      <div className="navbar-content">
        <Link className="navbar-brand" to="/">
          🐾 VetMascotas
        </Link>
        <ul className="navbar-menu">
          <li className="nav-item">
            <Link to="/clientes" className={`nav-link ${isActive('/clientes')}`}>
              👥 Clientes
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/mascotas" className={`nav-link ${isActive('/mascotas')}`}>
              🐕 Mascotas
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/servicios" className={`nav-link ${isActive('/servicios')}`}>
              💊 Servicios
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/direcciones" className={`nav-link ${isActive('/direcciones')}`}>
              📍 Direcciones
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/asignar" className={`nav-link ${isActive('/asignar')}`}>
              📌 Asignar
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;