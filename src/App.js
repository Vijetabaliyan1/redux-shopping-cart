import ProductList from './components/ProductList';
import Cart from './features/cart/Cart';

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Redux Shopping Cart</h1>
      <ProductList />
      <Cart />
    </div>
  );
}

export default App;
