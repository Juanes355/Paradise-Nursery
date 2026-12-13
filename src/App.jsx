
import { useState } from 'react';
import { useSelector } from 'react-redux';
import ProductList from './components/ProductList';
import ShoppingCart from './components/ShoppingCart';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const cartItems = useSelector(state => state.cart.items);

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="app">

      {currentPage === 'home' && (
        <div className="landing-page">
          <div className="landing-content">
            <h1>Welcome to Paradise Nursery</h1>

            <h2>Bring Nature Into Your Home</h2>

            <p>
              Welcome to Paradise Nursery, your destination for beautiful
              indoor plants. We believe that plants bring life, peace
              and happiness to every space.
            </p>

            <p>
              Discover our collection of indoor plants and find
              the perfect green companion for your home.
            </p>

            <button onClick={() => setCurrentPage('products')}>
              Get Started
            </button>
          </div>
        </div>
      )}

      {currentPage !== 'home' && (
        <header className="navbar">
          <h2>Paradise Nursery</h2>

          <nav>
            <button onClick={() => setCurrentPage('home')}>
              Home
            </button>

            <button onClick={() => setCurrentPage('products')}>
              Plants
            </button>

            <button onClick={() => setCurrentPage('cart')}>
              🛒 Cart ({totalItems})
            </button>
          </nav>
        </header>
      )}

      {currentPage === 'products' && <ProductList />}

      {currentPage === 'cart' && (
        <ShoppingCart
          onContinueShopping={() => setCurrentPage('products')}
        />
      )}

    </div>
  );
}

export default App;
