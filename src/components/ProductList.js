import React from 'react';
import Product from './Product';

const ProductList = ({ products, title }) => {
  return (
    <section className="contenedor">
      <h2 className="seccion-titulo">{title}</h2>
      <div className="productos">
        {products.map(product => (
          <Product key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductList;