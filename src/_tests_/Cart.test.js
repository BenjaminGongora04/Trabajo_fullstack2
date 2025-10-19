import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import Cart from '../pages/Cart';

// Mock del contexto del carrito
const mockClearCart = jest.fn();
const mockUseCart = {
  items: [
    {
      id: 1,
      name: 'Reloj Rosa',
      price: 870,
      quantity: 2
    },
    {
      id: 2,
      name: 'iPhone 11',
      price: 1100,
      quantity: 1
    }
  ],
  total: 2840,
  itemCount: 3,
  clearCart: mockClearCart
};

jest.mock('../context/CartContext', () => ({
  useCart: () => mockUseCart
}));

describe('Cart Component', () => {
  beforeEach(() => {
    mockClearCart.mockClear();
  });

  test('debe renderizar el carrito con productos', () => {
    render(
      <Router>
        <Cart />
      </Router>
    );
    
    expect(screen.getByText('🛒 Carrito de Compras')).toBeInTheDocument();
    expect(screen.getByText('Reloj Rosa')).toBeInTheDocument();
    expect(screen.getByText('iPhone 11')).toBeInTheDocument();
    expect(screen.getByText('$2840')).toBeInTheDocument();
  });

  test('debe mostrar el resumen correcto del pedido', () => {
    render(
      <Router>
        <Cart />
      </Router>
    );
    
    expect(screen.getByText('Productos (3):')).toBeInTheDocument();
    expect(screen.getByText('$2840')).toBeInTheDocument();
    expect(screen.getByText('Envío:')).toBeInTheDocument();
    expect(screen.getByText('Gratis')).toBeInTheDocument();
  });

  test('debe llamar a clearCart cuando se hace clic en Vaciar Carrito', () => {
    render(
      <Router>
        <Cart />
      </Router>
    );
    
    const clearButton = screen.getByText('🗑️ Vaciar Carrito');
    fireEvent.click(clearButton);
    
    expect(mockClearCart).toHaveBeenCalledTimes(1);
  });

  test('debe mostrar carrito vacío cuando no hay productos', () => {
    // Mock para carrito vacío
    jest.spyOn(require('../context/CartContext'), 'useCart')
      .mockImplementation(() => ({
        items: [],
        total: 0,
        itemCount: 0,
        clearCart: mockClearCart
      }));
    
    render(
      <Router>
        <Cart />
      </Router>
    );
    
    expect(screen.getByText('Tu carrito está vacío')).toBeInTheDocument();
    expect(screen.getByText('Continuar Comprando')).toBeInTheDocument();
  });
});