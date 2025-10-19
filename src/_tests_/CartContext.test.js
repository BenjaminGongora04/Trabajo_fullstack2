import { renderHook, act } from '@testing-library/react-hooks';
import { CartProvider, useCart } from '../context/CartContext';

describe('CartContext', () => {
  const wrapper = ({ children }) => <CartProvider>{children}</CartProvider>;
  
  test('debe agregar producto al carrito', () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    
    const product = { id: 1, name: 'Test Product', price: 100 };
    
    act(() => {
      result.current.addToCart(product);
    });
    
    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].name).toBe('Test Product');
    expect(result.current.itemCount).toBe(1);
    expect(result.current.total).toBe(100);
  });

  test('debe incrementar cantidad si el producto ya existe', () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    
    const product = { id: 1, name: 'Test Product', price: 100 };
    
    act(() => {
      result.current.addToCart(product);
      result.current.addToCart(product);
    });
    
    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].quantity).toBe(2);
    expect(result.current.itemCount).toBe(2);
    expect(result.current.total).toBe(200);
  });

  test('debe remover producto del carrito', () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    
    const product = { id: 1, name: 'Test Product', price: 100 };
    
    act(() => {
      result.current.addToCart(product);
      result.current.removeFromCart(1);
    });
    
    expect(result.current.items).toHaveLength(0);
    expect(result.current.itemCount).toBe(0);
    expect(result.current.total).toBe(0);
  });

  test('debe actualizar cantidad del producto', () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    
    const product = { id: 1, name: 'Test Product', price: 100 };
    
    act(() => {
      result.current.addToCart(product);
      result.current.updateQuantity(1, 5);
    });
    
    expect(result.current.items[0].quantity).toBe(5);
    expect(result.current.itemCount).toBe(5);
    expect(result.current.total).toBe(500);
  });
});