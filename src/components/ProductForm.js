import React, { useState, useEffect } from 'react';

const ProductForm = ({ product, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'relojes',
    description: '',
    image: ''
  });

  const categories = [
    { value: 'relojes', label: 'Relojes Inteligentes' },
    { value: 'moviles', label: 'Productos Móviles' },
    { value: 'consolas', label: 'Consolas' },
    { value: 'accesorios', label: 'Accesorios Gamer' }
  ];

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || '',
        price: product.price || '',
        category: product.category || 'relojes',
        description: product.description || '',
        image: product.image || ''
      });
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      price: parseFloat(formData.price)
    });
  };

  return (
    <div className="product-form">
      <h3>{product ? 'Editar Producto' : 'Agregar Nuevo Producto'}</h3>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nombre del Producto:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="form-control"
          />
        </div>

        <div className="form-group">
          <label>Precio:</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            min="0"
            step="0.01"
            required
            className="form-control"
          />
        </div>

        <div className="form-group">
          <label>Categoría:</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
            className="form-control"
          >
            {categories.map(cat => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Descripción:</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            className="form-control"
          />
        </div>

        <div className="form-group">
          <label>URL de Imagen:</label>
          <input
            type="url"
            name="image"
            value={formData.image}
            onChange={handleChange}
            className="form-control"
            placeholder="https://ejemplo.com/imagen.jpg"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="boton">
            {product ? 'Actualizar' : 'Agregar'} Producto
          </button>
          <button type="button" onClick={onCancel} className="boton secondary">
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;