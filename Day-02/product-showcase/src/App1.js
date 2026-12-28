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
  const productId ="CP-001";
  const productName = "Super Ganing Beat";
  const productPrice = 2499.99;
  const productDescription = "A high-performance gaming laptop with the latest graphics card and processor.";
  const isOnSale = true;
  const productImage = "/images/laptop001.jfif";

  return(
    <div className="App">
      <h1>Product Showcase</h1>
      <ProductCards 
        productId={productId}
        productName={productName}
        productPrice={productPrice}
        productDescription={productDescription}
        isOnSale={isOnSale}
        productImage={productImage}
      />
    </div>
  );
}

export default App;
