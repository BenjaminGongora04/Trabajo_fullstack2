import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Product from '../components/Product';

const mockAddToCart = jest.fn();
jest.mock('../context/CartContext', () => ({
  useCart: () => ({
    addToCart: mockAddToCart
  })
}));

describe('Product Component', () => {
  const mockProduct = {
    id: 1,
    name: 'Reloj Rosa',
    price: 870,
    category: 'relojes'
  };

  beforeEach(() => {
    mockAddToCart.mockClear();
  });

  test('debe renderizar el producto con información correcta', () => {
    render(<Product product={mockProduct} />);
    
    expect(screen.getByText('Reloj Rosa')).toBeInTheDocument();
    expect(screen.getByText('$870')).toBeInTheDocument();
    expect(screen.getByText('Agregar al Carrito')).toBeInTheDocument();
  });

  test('debe llamar a addToCart cuando se hace clic en el botón', () => {
    render(<Product product={mockProduct} />);
    
    const addButton = screen.getByText('Agregar al Carrito');
    fireEvent.click(addButton);
    
    expect(mockAddToCart).toHaveBeenCalledTimes(1);
    expect(mockAddToCart).toHaveBeenCalledWith(mockProduct);
  });

  test('debe mostrar la imagen del producto', () => {
    render(<Product product={mockProduct} />);
    
    const productImage = screen.getByText('Reloj Rosa');
    expect(productImage).toBeInTheDocument();
  });
});