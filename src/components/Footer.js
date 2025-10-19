import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="pie-pagina">
      <div className="contenedor">
        <div className="pie-pagina-contenido">
          <div className="pie-pagina-seccion">
            <h3>Level-Up Gamer</h3>
          </div>
          <div className="pie-pagina-seccion">
            <h3>ENLACES RÁPIDOS</h3>
            <Link to="/" className="pie-pagina-enlace">INICIO</Link>
            <Link to="/acerca" className="pie-pagina-enlace">ACERCA DE</Link>
            <Link to="/tienda" className="pie-pagina-enlace">TIENDA</Link>
            <Link to="/blogs" className="pie-pagina-enlace">BLOGS</Link>
            <Link to="/contacto" className="pie-pagina-enlace">CONTACTO</Link>
          </div>
          <div className="pie-pagina-seccion">
            <h3>AYUDA E INFORMACIÓN</h3>
            <Link to="/rastrear" className="pie-pagina-enlace">RASTREA TU PEDIDO</Link>
            <Link to="/devoluciones" className="pie-pagina-enlace">POLÍTICAS DE DEVOLUCIÓN</Link>
            <Link to="/envio" className="pie-pagina-enlace">ENVÍO Y ENTREGA</Link>
            <Link to="/contacto" className="pie-pagina-enlace">CONTÁCTANOS</Link>
            <Link to="/faq" className="pie-pagina-enlace">PREGUNTAS FRECUENTES</Link>
          </div>
          <div className="pie-pagina-seccion">
            <h3>CONTÁCTANOS</h3>
            <p className="pie-pagina-texto">¿Tienes alguna consulta o sugerencia?</p>
            <p className="pie-pagina-texto">info@levelupgamer.cl</p>
            <p className="pie-pagina-texto">¿Necesitas soporte? Solo llámanos.</p>
            <p className="pie-pagina-texto">+56 9 1234 5678</p>
          </div>
        </div>
        <div className="pie-pagina-inferior">
          <p>Enviamos con: <strong>www</strong></p>
          <p>Opciones de pago: <strong>wifi</strong></p>
          <p>© Copyright 2023 Level-Up Gamer. Diseñado por TemplatesJungle. Distribuido por ThemeWagon</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;