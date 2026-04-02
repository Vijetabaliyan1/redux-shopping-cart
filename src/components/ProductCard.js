import { useDispatch } from 'react-redux';
import { addToCart } from '../features/cart/cartSlice';
import { Button, Card, CardContent } from '@mui/material';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <Card sx={{ margin: 2 }}>
      <CardContent>
        <h3>{product.name}</h3>
        <p>₹{product.price}</p>

        <Button
          variant="contained"
          onClick={() => dispatch(addToCart(product))}
        >
          Add to Cart
        </Button>
      </CardContent>
    </Card>
  );
}