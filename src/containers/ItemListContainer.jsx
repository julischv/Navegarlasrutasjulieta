import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProducts, getProductsByCategory } from '../data/products.js';
import ItemList from '../components/ItemList.jsx';
import CategoryMenu from '../components/CategoryMenu.jsx';

export default function ItemListContainer() {
  const { categoryId } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const fetch = categoryId ? getProductsByCategory(categoryId) : getProducts();
    fetch.then(data => setProducts(data)).finally(() => setLoading(false));
  }, [categoryId]);

  return (
    <div>
      <CategoryMenu />
      {loading ? <p>Cargando productos...</p> : <ItemList products={products} />}
    </div>
  );
}
