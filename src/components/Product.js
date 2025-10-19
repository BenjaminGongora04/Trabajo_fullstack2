import React from 'react';
import { useCart } from '../context/CartContext';

const Product = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
    alert(`${product.name} agregado al carrito!`);
  };

  return (
    <div className="producto">
      <div className="producto-imagen">
        {product.name}
      </div>
      <div className="producto-info">
        <h3 className="producto-titulo">{product.name}</h3>
        <p className="producto-precio">${product.price}</p>
        <button onClick={handleAddToCart} className="boton">
          Agregar al Carrito
        </button>
      </div>
    </div>
  );
};

export default Product;