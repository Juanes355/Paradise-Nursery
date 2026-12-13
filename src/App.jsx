
import { useState } from 'react';
import { useSelector } from 'react-redux';

import AboutUs from './components/AboutUs';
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
        <AboutUs onStart={() => setCurrentPage('products')} />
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

      {currentPage === 'products' && (
        <ProductList />
      )}

      {currentPage === 'cart' && (
        <ShoppingCart
          onContinueShopping={() => setCurrentPage('products')}
        />
      )}

    </div>
  );
}

export default App;
