import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import { CartProvider } from './context/CartContext';
import { getProducts } from './services/productService';

function App() {
  const products = getProducts();

  return (
    <CartProvider>
      <div className="app-theme-task-5-ecommerce">
        <div className="page">
          <Navbar />
          <ProductList products={products} />
        </div>
      </div>
    </CartProvider>
  );
}

export default App;
