import React from 'react';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';

const AdminDashboard = () => {
  const { products } = useProducts();
  const { items: cartItems } = useCart();

  const stats = {
    totalProducts: products.length,
    totalCategories: new Set(products.map(p => p.category)).size,
    totalValue: products.reduce((sum, product) => sum + product.price, 0),
    activeCarts: cartItems.length > 0 ? 1 : 0
  };

  const categoryStats = products.reduce((acc, product) => {
    acc[product.category] = (acc[product.category] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="admin-dashboard">
      <h2>Dashboard Administrativo</h2>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">🛍️</div>
          <div className="stat-info">
            <h3>{stats.totalProducts}</h3>
            <p>Productos Totales</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">📁</div>
          <div className="stat-info">
            <h3>{stats.totalCategories}</h3>
            <p>Categorías</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-info">
            <h3>${stats.totalValue.toLocaleString()}</h3>
            <p>Valor Total Inventario</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">🛒</div>
          <div className="stat-info">
            <h3>{stats.activeCarts}</h3>
            <p>Carritos Activos</p>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="recent-products">
          <h3>Productos Recientes</h3>
          {products.slice(0, 5).map(product => (
            <div key={product.id} className="recent-product">
              <span>{product.name}</span>
              <span>${product.price}</span>
            </div>
          ))}
        </div>

        <div className="category-distribution">
          <h3>Distribución por Categoría</h3>
          {Object.entries(categoryStats).map(([category, count]) => (
            <div key={category} className="category-item">
              <span>{category}</span>
              <span>{count} productos</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;