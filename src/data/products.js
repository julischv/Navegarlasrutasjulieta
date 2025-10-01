const products = [
  { id: '1', name: 'Producto A', category: 'categoria1', description: 'Descripción A', price: 100 },
  { id: '2', name: 'Producto B', category: 'categoria2', description: 'Descripción B', price: 200 },
  { id: '3', name: 'Producto C', category: 'categoria1', description: 'Descripción C', price: 150 },
];

export function getProducts() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(products), 500);
  });
}

export function getProductsByCategory(categoryId) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(products.filter(p => p.category === categoryId)), 500);
  });
}

export function getProductById(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const product = products.find(p => p.id === id);
      if (product) resolve(product);
      else reject('Producto no encontrado');
    }, 500);
  });
}
