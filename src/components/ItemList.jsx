import { Link } from 'react-router-dom';

export default function ItemList({ products }) {
  if (products.length === 0) return <p>No hay productos para mostrar.</p>;

  return (
    <ul>
      {products.map(product => (
        <li key={product.id}>
          <Link to={`/product/${product.id}`}>
            {product.name} - ${product.price}
          </Link>
        </li>
      ))}
    </ul>
  );
}
