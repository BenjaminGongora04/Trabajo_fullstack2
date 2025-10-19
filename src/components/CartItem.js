import React from 'react';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (newQuantity) => {
    updateQuantity(item.id, newQuantity);
  };

  const subtotal = item.price * item.quantity;

  return (
    <div className="cart-item">
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        <div className="cart-item-image">
          {item.name.split(' ').map(word => word[0]).join('')}
        </div>
        <div className="cart-item-details">
          <h4 className="cart-item-name">{item.name}</h4>
          <p className="cart-item-price">${item.price}</p>
        </div>
      </div>
      
      <div className="cart-item-price">${item.price}</div>
      
      <div className="cart-item-quantity">
        <button 
          onClick={() => handleQuantityChange(item.quantity - 1)}
          className="quantity-btn"
        >
          -
        </button>
        <span className="quantity">{item.quantity}</span>
        <button 
          onClick={() => handleQuantityChange(item.quantity + 1)}
          className="quantity-btn"
        >
          +
        </button>
      </div>
      
      <div className="cart-item-subtotal">${subtotal}</div>
      
      <button 
        onClick={() => removeFromCart(item.id)}
        className="remove-btn"
        title="Eliminar producto"
      >
        🗑️
      </button>
    </div>
  );
};

export default CartItem;