import React from 'react';
import { Link } from 'react-router-dom';

const Banner = () => {
  return (
    <section className="banner">
      <div className="contenedor">
        <h1 className="banner-titulo">TUS PRODUCTOS GAMER SON GENIALES.</h1>
        <p className="banner-texto">
          Encuentra todo lo que necesitas para tu setup gamer al mejor precio. 
          Desde consolas hasta sillas gamers, todo en un solo lugar.
        </p>
        <Link to="/productos" className="boton">VER PRODUCTOS</Link>
      </div>
    </section>
  );
};

export default Banner;