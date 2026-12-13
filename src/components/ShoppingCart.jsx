
import { useSelector } from 'react-redux';
import CartItem from './CartItem';

function ShoppingCart({ onContinueShopping }) {
  const cartItems = useSelector(state => state.cart.items);

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="shopping-cart">
      <h1>Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <p>Your shopping cart is empty.</p>
      ) : (
        <>
          <p>Total plants: {totalItems}</p>

          <div className="cart-items">
            {cartItems.map(item => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <h2>
            Total: ${totalPrice.toLocaleString('es-CO')} COP
          </h2>

          <button onClick={() => alert('¡Próximamente!')}>
            Checkout
          </button>
        </>
      )}

      <button onClick={onContinueShopping}>
        Continue Shopping
      </button>
    </div>
  );
}

export default ShoppingCart;
