
import { useDispatch } from 'react-redux';
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart
} from '../redux/CartSlice';

function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} />

      <div className="cart-item-info">
        <h3>{item.name}</h3>

        <p>
          Precio unitario: ${item.price.toLocaleString('es-CO')} COP
        </p>

        <p>
          Subtotal: ${(item.price * item.quantity).toLocaleString('es-CO')} COP
        </p>

        <div className="quantity-controls">
          <button onClick={() => dispatch(decreaseQuantity(item.id))}>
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

export default CartItem;
