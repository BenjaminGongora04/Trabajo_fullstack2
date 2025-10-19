import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';

const Cart = () => {
  const { items, total, itemCount, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="contenedor cart-page">
        <div className="cart-empty">
          <h1>🛒 Carrito de Compras</h1>
          <p>Tu carrito está vacío</p>
          <Link to="/" className="boton">
            Continuar Comprando
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="contenedor cart-page">
      <h1>🛒 Carrito de Compras</h1>
      <p>Revisa y gestiona tus productos</p>
      
      <div className="cart-content">
        <div className="cart-items">
          <div className="cart-header">
            <span>Producto</span>
            <span>Precio</span>
            <span>Cantidad</span>
            <span>Subtotal</span>
            <span>Eliminar</span>
          </div>
          
          {items.map(item => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        <div className="cart-summary">
          <h3>📋 Resumen del Pedido</h3>
          <div className="summary-row">
            <span>Productos ({itemCount}):</span>
            <span>${total}</span>
          </div>
          <div className="summary-row">
            <span>Envío:</span>
            <span>🚚 Gratis</span>
          </div>
          <div className="summary-row total">
            <span>Total:</span>
            <span>${total}</span>
          </div>
          
          <div className="cart-actions">
            <Link to="/checkout" className="boton">
              💳 Proceder al Pago
            </Link>
            <button onClick={clearCart} className="boton secondary">
              🗑️ Vaciar Carrito
            </button>
            <Link to="/" className="boton secondary">
              🏠 Seguir Comprando
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;