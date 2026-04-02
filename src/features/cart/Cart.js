import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity, clearCart } from './cartSlice';
import { Button } from '@mui/material';

export default function Cart() {
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>🛒 Cart</h2>

      {cartItems.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          {cartItems.map(item => (
            <div key={item.id} style={{ marginBottom: "10px" }}>
              <strong>{item.name}</strong> - ₹{item.price} × {item.quantity}

              <input
                type="number"
                value={item.quantity}
                min="1"
                style={{ marginLeft: "10px", width: "50px" }}
                onChange={(e) =>
                  dispatch(updateQuantity({
                    id: item.id,
                    quantity: Number(e.target.value),
                  }))
                }
              />

              <Button
                variant="outlined"
                color="error"
                onClick={() => dispatch(removeFromCart(item.id))}
                style={{ marginLeft: "10px" }}
              >
                Remove
              </Button>
            </div>
          ))}

          <h3>Total: ₹{totalPrice}</h3>

          <Button
            variant="contained"
            color="secondary"
            onClick={() => dispatch(clearCart())}
          >
            Clear Cart
          </Button>
        </>
      )}
    </div>
  );
}