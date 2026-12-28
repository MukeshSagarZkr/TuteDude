import './App.css';
import ProductCard from './components/ProductCard/ProductCard';
import { products } from './data/products';

//Destructuring props in the function parameter list
// With Reusable CardWrapper

function App() {  
  return(
    <div className="App">
      <header>
        <h1>Product Showcase</h1>
        <p>Discover Our Amazing Products</p>
    </header>

      <main className = "products-grid">
        {products.map(product => (
          <ProductCard 
            key={product.productId}
            {...product}  // Map all product properties as props to ProductCard
          />
        ))}
      </main>
    </div>
  );
}

export default App;
