import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { productService } from '../services/productService';

const ProductContext = createContext();

const initialState = {
  products: [],
  loading: false,
  error: null,
  selectedProduct: null
};

const productReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    
    case 'SET_PRODUCTS':
      return { ...state, products: action.payload, loading: false, error: null };
    
    case 'ADD_PRODUCT':
      return { 
        ...state, 
        products: [...state.products, action.payload],
        loading: false 
      };
    
    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map(product =>
          product.id === action.payload.id ? action.payload : product
        ),
        loading: false,
        selectedProduct: null
      };
    
    case 'DELETE_PRODUCT':
      return {
        ...state,
        products: state.products.filter(product => product.id !== action.payload),
        loading: false
      };
    
    case 'SELECT_PRODUCT':
      return { ...state, selectedProduct: action.payload };
    
    case 'CLEAR_SELECTED':
      return { ...state, selectedProduct: null };
    
    default:
      return state;
  }
};

export const ProductProvider = ({ children }) => {
  const [state, dispatch] = useReducer(productReducer, initialState);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const products = productService.getProducts();
      dispatch({ type: 'SET_PRODUCTS', payload: products });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
    }
  };

  const addProduct = (productData) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const newProduct = productService.addProduct(productData);
      dispatch({ type: 'ADD_PRODUCT', payload: newProduct });
      return newProduct;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
      throw error;
    }
  };

  const updateProduct = (id, productData) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const updatedProduct = productService.updateProduct(id, productData);
      dispatch({ type: 'UPDATE_PRODUCT', payload: updatedProduct });
      return updatedProduct;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
      throw error;
    }
  };

  const deleteProduct = (id) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      productService.deleteProduct(id);
      dispatch({ type: 'DELETE_PRODUCT', payload: id });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
      throw error;
    }
  };

  const selectProduct = (product) => {
    dispatch({ type: 'SELECT_PRODUCT', payload: product });
  };

  const clearSelected = () => {
    dispatch({ type: 'CLEAR_SELECTED' });
  };

  const value = {
    ...state,
    loadProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    selectProduct,
    clearSelected
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts debe usarse dentro de un ProductProvider');
  }
  return context;
};