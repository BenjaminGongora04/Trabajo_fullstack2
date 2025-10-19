import { renderHook, act } from '@testing-library/react-hooks';
import { ProductProvider, useProducts } from '../context/ProductContext';

jest.mock('../services/productService', () => ({
  productService: {
    getProducts: jest.fn(() => [
      { id: 1, name: 'Product 1', price: 100 },
      { id: 2, name: 'Product 2', price: 200 }
    ]),
    addProduct: jest.fn((product) => ({ ...product, id: 3 })),
    updateProduct: jest.fn((id, product) => ({ id, ...product })),
    deleteProduct: jest.fn()
  }
}));

describe('ProductContext', () => {
  const wrapper = ({ children }) => <ProductProvider>{children}</ProductProvider>;
  
  test('debe cargar productos al inicializar', async () => {
    const { result, waitForNextUpdate } = renderHook(() => useProducts(), { wrapper });
    
    await waitForNextUpdate();
    
    expect(result.current.products).toHaveLength(2);
    expect(result.current.loading).toBe(false);
  });

  test('debe agregar nuevo producto', async () => {
    const { result } = renderHook(() => useProducts(), { wrapper });
    
    const newProduct = { name: 'New Product', price: 300 };
    
    await act(async () => {
      await result.current.addProduct(newProduct);
    });
    
    expect(result.current.products).toHaveLength(3);
  });

  test('debe seleccionar producto para edición', () => {
    const { result } = renderHook(() => useProducts(), { wrapper });
    
    const product = { id: 1, name: 'Product 1', price: 100 };
    
    act(() => {
      result.current.selectProduct(product);
    });
    
    expect(result.current.selectedProduct).toEqual(product);
  });
});