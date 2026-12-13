
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/CartSlice';

const plants = [
  {
    id: 1,
    name: 'Snake Plant',
    price: 45000,
    category: 'Low Light Plants',
    image: '/images/snake-plant.jpg'
  },
  {
    id: 2,
    name: 'Peace Lily',
    price: 55000,
    category: 'Low Light Plants',
    image: '/images/peace-lily.jpg'
  },
  {
    id: 3,
    name: 'Monstera Deliciosa',
    price: 85000,
    category: 'Tropical Plants',
    image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600&auto=format&fit=crop'
  },
  {
    id: 4,
    name: 'Areca Palm',
    price: 75000,
    category: 'Tropical Plants',
    image: '/images/areca-palm.jpg'
  },
  {
    id: 5,
    name: 'Aloe Vera',
    price: 35000,
    category: 'Succulents',
    image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=600&auto=format&fit=crop'
  },
  {
    id: 6,
    name: 'Echeveria',
    price: 30000,
    category: 'Succulents',
    image: '/images/echeveria.jpg'
  }
];

function ProductList() {
  const dispatch = useDispatch();

  const categories = [...new Set(plants.map(plant => plant.category))];

  return (
    <div className="product-page">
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

                  <button onClick={() => dispatch(addToCart(plant))}>
                    Add to Cart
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
