

import { CartList } from './CartItem';

function ShoppingCart({ onContinueShopping }) {
  return (
    <CartList onContinueShopping={onContinueShopping} />
  );
}

export default ShoppingCart;
