
import { useDispatch, useSelector } from 'react-redux';
import { useState } from 'react';
import { addToCart } from '../redux/CartSlice';

const plants = [
  // LOW LIGHT PLANTS
  { id: 1, name: 'Snake Plant', price: 45000, category: 'Low Light Plants', image: '/images/snake-plant.jpg' },
  { id: 2, name: 'Peace Lily', price: 55000, category: 'Low Light Plants', image: '/images/peace-lily.jpg' },
  { id: 7, name: 'ZZ Plant', price: 60000, category: 'Low Light Plants', image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=600' },
  { id: 8, name: 'Pothos', price: 40000, category: 'Low Light Plants', image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600' },
  { id: 9, name: 'Chinese Evergreen', price: 65000, category: 'Low Light Plants', image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=600' },
  { id: 10, name: 'Cast Iron Plant', price: 70000, category: 'Low Light Plants', image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=600' },

  // TROPICAL PLANTS
  { id: 3, name: 'Monstera Deliciosa', price: 85000, category: 'Tropical Plants', image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600' },
  { id: 4, name: 'Areca Palm', price: 75000, category: 'Tropical Plants', image: '/images/areca-palm.jpg' },
  { id: 11, name: 'Bird of Paradise', price: 95000, category: 'Tropical Plants', image: 'https://images.unsplash.com/photo-1597055181300-dc4c8e4f5e3c?w=600' },
  { id: 12, name: 'Calathea', price: 68000, category: 'Tropical Plants', image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=600' },
  { id: 13, name: 'Rubber Plant', price: 72000, category: 'Tropical Plants', image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=600' },
  { id: 14, name: 'Philodendron', price: 58000, category: 'Tropical Plants', image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600' },

  // SUCCULENTS
  { id: 5, name: 'Aloe Vera', price: 35000, category: 'Succulents', image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=600' },
  { id: 6, name: 'Echeveria', price: 30000, category: 'Succulents', image: '/images/echeveria.jpg' },
  { id: 15, name: 'Jade Plant', price: 38000, category: 'Succulents', image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=600' },
  { id: 16, name: 'Haworthia', price: 32000, category: 'Succulents', image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600' },
  { id: 17, name: 'String of Pearls', price: 42000, category: 'Succulents', image: 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=600' },
  { id: 18, name: 'Kalanchoe', price: 36000, category: 'Succulents', image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=600' }
];

function ProductList({ onNavigate }) {
  const dispatch = useDispatch();

  const [addedToCart, setAddedToCart] = useState({});

  const cartItems = useSelector(state => state.cart.items);

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const categories = [...new Set(plants.map(plant => plant.category))];

  return (
  <div className="product-page">

    <header className="navbar">
      <h2>Paradise Nursery</h2>

      <nav>
        <button onClick={() => onNavigate('home')}>
          Home
        </button>

        <button onClick={() => onNavigate('products')}>
          Plants
        </button>

        <button onClick={() => onNavigate('cart')}>
          🛒 Cart ({totalItems})
        </button>
      </nav>
    </header>

    <h1>Our Indoor Plants</h1>

      {categories.map(category => (
        <section key={category} className="plant-category">
          <h2>{category}</h2>

          <div className="product-grid">
            {plants
              .filter(plant => plant.category === category)
              .map(plant => (
                <div className="product-card" key={plant.id}>
                  <img src={plant.image} alt={plant.name} />

                  <h3>{plant.name}</h3>

                  <p>
                    ${plant.price.toLocaleString('es-CO')} COP
                  </p>

                  <button
  disabled={addedToCart[plant.name]}
  onClick={() => {
    dispatch(addToCart(plant));
    setAddedToCart(prev => ({
      ...prev,
      [plant.name]: true
    }));
  }}
>
  {addedToCart[plant.name] ? 'Added to Cart' : 'Add to Cart'}
</button>
                </div>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default ProductList;
