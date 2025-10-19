import React, { useState } from 'react';
import AdminSidebar from '../components/AdminSidebar';
import AdminDashboard from '../components/AdminDashboard';
import ProductManagement from '../components/ProductManagement';

const Admin = () => {
  const [activeSection, setActiveSection] = useState('dashboard');

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return <AdminDashboard />;
      case 'products':
        return <ProductManagement />;
      case 'orders':
        return (
          <div className="admin-section">
            <h2>Gestión de Pedidos</h2>
            <p>Módulo de pedidos en desarrollo...</p>
          </div>
        );
      case 'users':
        return (
          <div className="admin-section">
            <h2>Gestión de Usuarios</h2>
            <p>Módulo de usuarios en desarrollo...</p>
          </div>
        );
      case 'analytics':
        return (
          <div className="admin-section">
            <h2>Analíticas</h2>
            <p>Módulo de analíticas en desarrollo...</p>
          </div>
        );
      default:
        return <AdminDashboard />;
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-container">
        <AdminSidebar 
          activeSection={activeSection} 
          onSectionChange={setActiveSection} 
        />
        
        <div className="admin-main">
          <div className="admin-header">
            <h1>Panel de Administración</h1>
            <p>Bienvenido al sistema de gestión de Level-Up Gamer</p>
          </div>
          
          <div className="admin-content">
            {renderSection()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;