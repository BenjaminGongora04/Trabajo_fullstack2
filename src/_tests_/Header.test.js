import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import Header from '../components/Header';

jest.mock('../context/CartContext', () => ({
  useCart: () => ({
    itemCount: 3
  })
}));

describe('Header Component', () => {
  test('debe renderizar el logo correctamente', () => {
    render(
      <Router>
        <Header />
      </Router>
    );
    
    const logoElement = screen.getByText('Level-Up Gamer');
    expect(logoElement).toBeInTheDocument();
  });

  test('debe renderizar los enlaces de navegación', () => {
    render(
      <Router>
        <Header />
      </Router>
    );
    
    expect(screen.getByText('INICIO')).toBeInTheDocument();
    expect(screen.getByText('CATEGORÍAS')).toBeInTheDocument();
    expect(screen.getByText('CARRITO (3)')).toBeInTheDocument();
    expect(screen.getByText('ADMIN')).toBeInTheDocument();
  });

  test('debe mostrar la cantidad correcta de items en el carrito', () => {
    render(
      <Router>
        <Header />
      </Router>
    );
    
    const cartButton = screen.getByText('CARRITO (3)');
    expect(cartButton).toBeInTheDocument();
  });
});