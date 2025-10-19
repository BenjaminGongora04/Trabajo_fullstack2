import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import CartItem from '../components/CartItem';

const mockUpdateQuantity = jest.fn();
const mockRemoveFromCart = jest.fn();

jest.mock('../context/CartContext', () => ({
  useCart: () => ({
    updateQuantity: mockUpdateQuantity,
    removeFromCart: mockRemoveFromCart
  })
}));

describe('CartItem Component', () => {
  const mockItem = {
    id: 1,
    name: 'Reloj Rosa',
    price: 870,
    quantity: 2
  };

  beforeEach(() => {
    mockUpdateQuantity.mockClear();
    mockRemoveFromCart.mockClear();
  });

  test('debe renderizar el item del carrito correctamente', () => {
    render(<CartItem item={mockItem} />);
    
    expect(screen.getByText('Reloj Rosa')).toBeInTheDocument();
    expect(screen.getByText('$870')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('$1740')).toBeInTheDocument();
  });

  test('debe incrementar cantidad cuando se hace clic en +', () => {
    render(<CartItem item={mockItem} />);
    
    const incrementButton = screen.getByText('+');
    fireEvent.click(incrementButton);
    
    expect(mockUpdateQuantity).toHaveBeenCalledWith(1, 3);
  });

  test('debe decrementar cantidad cuando se hace clic en -', () => {
    render(<CartItem item={mockItem} />);
    
    const decrementButton = screen.getByText('-');
    fireEvent.click(decrementButton);
    
    expect(mockUpdateQuantity).toHaveBeenCalledWith(1, 1);
  });

  test('debe eliminar producto cuando se hace clic en el botón eliminar', () => {
    render(<CartItem item={mockItem} />);
    
    const removeButton = screen.getByTitle('Eliminar producto');
    fireEvent.click(removeButton);
    
    expect(mockRemoveFromCart).toHaveBeenCalledWith(1);
  });
});