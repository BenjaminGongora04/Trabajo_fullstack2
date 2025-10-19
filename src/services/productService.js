let products = [
  { id: 1, name: "Reloj Rosa", price: 870, category: "relojes", image: "" },
  { id: 2, name: "Reloj Pesado", price: 680, category: "relojes", image: "" },
  { id: 3, name: "Reloj Manchado", price: 750, category: "relojes", image: "" },
  { id: 4, name: "Reloj Negro", price: 650, category: "relojes", image: "" },
  { id: 5, name: "iPhone 10", price: 980, category: "moviles", image: "" },
  { id: 6, name: "iPhone 11", price: 1100, category: "moviles", image: "" },
];

export const productService = {
  getProducts: () => {
    return products;
  },

  getProductById: (id) => {
    return products.find(product => product.id === parseInt(id));
  },

  getProductsByCategory: (category) => {
    return products.filter(product => product.category === category);
  },

  addProduct: (product) => {
    const newProduct = {
      ...product,
      id: Math.max(...products.map(p => p.id)) + 1
    };
    products.push(newProduct);
    return newProduct;
  },

  updateProduct: (id, updatedProduct) => {
    const index = products.findIndex(product => product.id === parseInt(id));
    if (index !== -1) {
      products[index] = { ...products[index], ...updatedProduct };
      return products[index];
    }
    return null;
  },

  deleteProduct: (id) => {
    const index = products.findIndex(product => product.id === parseInt(id));
    if (index !== -1) {
      return products.splice(index, 1)[0];
    }
    return null;
  }
};