
import { useDispatch, useSelector } from 'react-redux';
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart
} from '../redux/CartSlice';

// Componente que muestra cada producto
function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div className="cart-item">
      <img
        className="cart-item-image"
        src={item.image}
        alt={item.name}
      />

      <div className="cart-item-info">
        <h3 className="cart-item-name">{item.name}</h3>

        <p className="cart-item-price">
          Precio unitario: ${item.price.toLocaleString('es-CO')} COP
        </p>

        <p>
          Subtotal: ${(item.price * item.quantity).toLocaleString('es-CO')} COP
        </p>

        <div className="quantity-controls">
          <button
            onClick={() => {
              if (item.quantity === 1) {
                dispatch(removeFromCart(item.id));
              } else {
                dispatch(decreaseQuantity(item.id));
              }
            }}
          >
            -
          </button>

          <span>{item.quantity}</span>

          <button onClick={() => dispatch(increaseQuantity(item.id))}>
            +
          </button>
        </div>

        <button
          className="remove-button"
          onClick={() => dispatch(removeFromCart(item.id))}
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}

// Componente que administra la lista completa del carrito
export function CartList({ onContinueShopping }) {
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

export default CartItem;
