import { useState } from 'react';
import ItemCount from './ItemCount.jsx';

export default function ItemDetail({ product }) {
  const [quantity, setQuantity] = useState(0);

  const handleAdd = (count) => {
    setQuantity(count);
    // Aquí puedes agregar lógica para agregar al carrito
  };

  return (
    <div>
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <p>Precio: ${product.price}</p>
      <ItemCount stock={10} initial={1} onAdd={handleAdd} />
      {quantity > 0 && <p>Has agregado {quantity} unidades al carrito.</p>}
    </div>
  );
}
