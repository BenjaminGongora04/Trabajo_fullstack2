import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Header = () => {
  const { itemCount } = useCart();

  return (
    <header className="encabezado contenedor">
      <Link to="/" className="logo">Level-Up Gamer</Link>
      <nav className="navegacion">
        <Link to="/" className="navegacion-enlace">INICIO</Link>
        <Link to="/categorias" className="navegacion-enlace">CATEGORÍAS</Link>
        <Link to="/carrito" className="navegacion-enlace">
          CARRITO ({itemCount})
        </Link>
        <Link to="/admin" className="navegacion-enlace">
          ADMIN
        </Link>
      </nav>
    </header>
  );
};

export default Header;