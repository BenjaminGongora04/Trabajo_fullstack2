import React from 'react';

const AdminSidebar = ({ activeSection, onSectionChange }) => {
  const sections = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'products', label: 'Gestión de Productos', icon: '🛍️' },
    { id: 'orders', label: 'Pedidos', icon: '📦' },
    { id: 'users', label: 'Usuarios', icon: '👥' },
    { id: 'analytics', label: 'Analíticas', icon: '📈' }
  ];

  return (
    <div className="admin-sidebar">
      <div className="sidebar-header">
        <h3>Panel Admin</h3>
      </div>
      
      <nav className="sidebar-nav">
        {sections.map(section => (
          <button
            key={section.id}
            className={`sidebar-item ${activeSection === section.id ? 'active' : ''}`}
            onClick={() => onSectionChange(section.id)}
          >
            <span className="sidebar-icon">{section.icon}</span>
            <span className="sidebar-label">{section.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default AdminSidebar;