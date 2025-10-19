import React, { useState } from 'react';

const Subscription = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      alert('Por favor, ingresa un correo electrónico válido.');
      return;
    }
    alert('¡Gracias por suscribirte! Te hemos enviado un correo de confirmación.');
    setEmail('');
  };

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  return (
    <section className="suscripcion">
      <div className="contenedor">
        <h2 className="suscripcion-titulo">SUSCRÍBETE AHORA</h2>
        <p className="suscripcion-texto">
          Recibe las últimas noticias, actualizaciones y ofertas directamente en tu correo.
        </p>
        <form className="formulario-suscripcion" onSubmit={handleSubmit}>
          <input 
            type="email" 
            placeholder="Tu correo electrónico aquí" 
            className="campo-email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required 
          />
          <button type="submit" className="boton-suscripcion">
            SUSCRIBIRSE
          </button>
        </form>
      </div>
    </section>
  );
};

export default Subscription;