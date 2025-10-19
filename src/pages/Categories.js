import React, { useState } from 'react';
import ProductList from '../components/ProductList';
import { productService } from '../services/productService';

const Categories = () => {
  const [selectedCategory, setSelectedCategory] = useState('relojes');
  
  const categories = [
    { id: 'relojes', name: 'Relojes Inteligentes' },
    { id: 'moviles', name: 'Productos Móviles' },
    { id: 'consolas', name: 'Consolas' },
    { id: 'accesorios', name: 'Accesorios Gamer' }
  ];

  const products = productService.getProductsByCategory(selectedCategory);

  return (
    <div className="contenedor">
      <h1 className="seccion-titulo">CATEGORÍAS</h1>
      
      {/* Filtros de categorías */}
      <div className="categorias-filtro">
        {categories.map(category => (
          <button
            key={category.id}
            className={`boton-categoria ${selectedCategory === category.id ? 'activo' : ''}`}
            onClick={() => setSelectedCategory(category.id)}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Lista de productos de la categoría seleccionada */}
      <ProductList 
        products={products} 
        title={categories.find(cat => cat.id === selectedCategory)?.name} 
      />
    </div>
  );
};

export default Categories;