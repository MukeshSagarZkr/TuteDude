import './App.css';

function ProductCards(props) {
  return (
    <div className="product-card" id={props.productId}>
      <h3>{props.productName}
        {props.isOnSale && <span className="sale-badge"> On Sale!</span>}
      </h3>
      <img src={props.productImage} alt={props.productName} 
       title={`Click to View ${props.productName} details`}/>
      <p>{props.productDescription}</p>
      <span className="price">${props.isOnSale ? (props.productPrice * 0.8).toFixed(2) : props.productPrice.toFixed(2)}</span>
      <button onClick={() => alert(`Adding ${props.productName} to cart`)}>Add to Cart</button>
    </div>
  )
}

function App() {
  return(
    <div className="App">
      <h1>Product Showcase</h1>
      <ProductCards 
        productId="CP-001"
        productName="Super Ganing Beat"
        productPrice={2499.99}
        productDescription="A high-performance gaming laptop with the latest graphics card and processor."
        isOnSale={true}
        productImage="/images/laptop001.jfif"
      />

      <ProductCards 
        productId="CP-001"
        productName="High erformance Gaming Laptop"
        productPrice={3499.99}
        productDescription="A high-performance gaming laptop."
        isOnSale={true}
        productImage="/images/laptop002.png"
      />

      <ProductCards 
        productId="CP-001"
        productName="Super Ganing Beat"
        productPrice={2099.99}
        productDescription="A high-performance gaming laptop with the latest graphics card and processor."
        isOnSale={true}
        productImage="/images/laptop003.webp"
      />
    </div>
  );
}

export default App;
