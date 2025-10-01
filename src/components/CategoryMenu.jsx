import { NavLink } from 'react-router-dom';

const categories = [
  { id: 'categoria1', name: 'Categoría 1' },
  { id: 'categoria2', name: 'Categoría 2' },
];

export default function CategoryMenu() {
  return (
    <nav>
      <NavLink to="/" end style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}>
        Todos
      </NavLink>
      {categories.map(cat => (
        <NavLink
          key={cat.id}
          to={`/category/${cat.id}`}
          style={({ isActive }) => ({ marginLeft: 10, fontWeight: isActive ? 'bold' : 'normal' })}
        >
          {cat.name}
        </NavLink>
      ))}
    </nav>
  );
}
