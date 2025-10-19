import React, { useState } from 'react';
import { useProducts } from '../context/ProductContext';
import ProductForm from './ProductForm';

const ProductManagement = () => {
  const { products, loading, deleteProduct, selectProduct, clearSelected, addProduct, updateProduct } = useProducts();
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddProduct = () => {
    clearSelected();
    setShowForm(true);
  };

  const handleEditProduct = (product) => {
    selectProduct(product);
    setShowForm(true);
  };

  const handleFormSubmit = async (productData) => {
    try {
      if (products.selectedProduct) {
        await updateProduct(products.selectedProduct.id, productData);
      } else {
        await addProduct(productData);
      }
      setShowForm(false);
      clearSelected();
    } catch (error) {
      alert('Error al guardar el producto: ' + error.message);
    }
  };

  const handleFormCancel = () => {
    setShowForm(false);
    clearSelected();
  };

  const handleDeleteProduct = async (id, name) => {
    if (window.confirm(`¿Estás seguro de que quieres eliminar "${name}"?`)) {
      try {
        await deleteProduct(id);
      } catch (error) {
        alert('Error al eliminar el producto: ' + error.message);
      }
    }
  };

  if (showForm) {
    return (
      <ProductForm
        product={products.selectedProduct}
        onSubmit={handleFormSubmit}
        onCancel={handleFormCancel}
      />
    );
  }

  return (
    <div className="product-management">
      <div className="management-header">
        <h2>Gestión de Productos</h2>
        <button onClick={handleAddProduct} className="boton">
          + Agregar Producto
        </button>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Buscar productos por nombre o categoría..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {loading ? (
        <div className="loading">Cargando productos...</div>
      ) : (
        <div className="products-table">
          <div className="table-header">
            <span>Producto</span>
            <span>Categoría</span>
            <span>Precio</span>
            <span>Acciones</span>
          </div>
          
          {filteredProducts.map(product => (
            <div key={product.id} className="table-row">
              <div className="product-info">
                <div className="product-image">
                  {product.name.charAt(0)}
                </div>
                <div className="product-details">
                  <strong>{product.name}</strong>
                  {product.description && (
                    <small>{product.description}</small>
                  )}
                </div>
              </div>
              <span className="category-badge">{product.category}</span>
              <span className="price">${product.price}</span>
              <div className="actions">
                <button 
                  onClick={() => handleEditProduct(product)}
                  className="action-btn edit"
                >
                  ✏️
                </button>
                <button 
                  onClick={() => handleDeleteProduct(product.id, product.name)}
                  className="action-btn delete"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {filteredProducts.length === 0 && !loading && (
        <div className="no-products">
          No se encontraron productos
        </div>
      )}
    </div>
  );
};

export default ProductManagement;