import React from 'react';
import { useCart } from '../context/CartContext';

const Checkout = () => {
  const { items, total } = useCart();

  return (
    <div className="contenedor">
      <h1>Checkout - Proceso de Pago</h1>
      <div className="checkout-content">
        <div className="checkout-items">
          <h3>Resumen de tu compra:</h3>
          {items.map(item => (
            <div key={item.id} className="checkout-item">
              <span>{item.name} x {item.quantity}</span>
              <span>${item.price * item.quantity}</span>
            </div>
          ))}
          <div className="checkout-total">
            <strong>Total: ${total}</strong>
          </div>
        </div>
        <div className="checkout-form">
          <h3>Información de envío</h3>
          <p>Formulario de checkout en desarrollo...</p>
        </div>
      </div>
    </div>
  );
};

export default Checkout;