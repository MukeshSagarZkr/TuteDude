import './App.css';

//Destructuring props in the function parameter list
// With Reusable CardWrapper

function Section({title, children}) {
  return (
    <section className="section">
      <h2 className="section-title">{title}</h2>
      <div className="section-content">
        {children}
      </div>
    </section>
  );
}

function Card({children, className=""}) {
  return (
    <div className={`card ${className}`}>
      {children}
    </div>
  );
}

function ProductCards({ productId, productName, productPrice, productDescription, productImage, isOnSale=false, salePrice = productPrice }) 
{
  return (
    <Card className="product-card" id={productId}>
      <h3>{productName}
        {isOnSale && <span className="sale-badge"> On Sale!</span>}
      </h3>
      <img src={productImage} alt={productName} 
       title={`Click to View ${productName} details`}/>
      <p>{productDescription}</p>
      <span className="price">
        { isOnSale ? (
          <>
          <span className="original-price">${productPrice.toFixed(2)}</span>
          <span className="sale-price">${salePrice.toFixed(2)}</span>
          </>
        ) : (
          <span className="regular-price">${productPrice.toFixed(2)}</span>
        )
      }
      </span>
      <button onClick={() => alert(`Adding ${productName} to cart`)}>Add to Cart</button>
    </Card>
  )
}

function App() {

  const products = [
    {
      productId: "CP-001",
      productName: "Super Ganing Beat",
      productPrice: 2499.99,
      productDescription: "A high-performance gaming laptop with the latest graphics card and processor.",
      isOnSale: true,
      salePrice: 1999.99,
      productImage: "/images/laptop001.jfif"
    },
    {
      productId: "CP-002",
      productName: "High Performance Gaming Laptop",
      productPrice: 3499.99,
      productDescription: "A high-performance gaming laptop.",
      isOnSale: false,
      productImage: "/images/laptop002.png"
    },
    {
      productId: "CP-003",
      productName: "Super Ganing Beat",
      productPrice: 2099.99,
      productDescription: "A high-performance gaming laptop with the latest graphics card and processor.",
      isOnSale: true,
      salePrice: 1999.99,
      productImage: "/images/laptop003.webp"
    }
  ];

  return(
    <div className="App">
      <h1>Product Showcase</h1>

      <Section title="On Sale">

      {products.filter(product => product.isOnSale).map(product => (
        <ProductCards 
          key={product.productId}
          productId={product.productId}
          productName={product.productName}
          productPrice={product.productPrice}
          productDescription={product.productDescription}
          isOnSale={product.isOnSale}
          salePrice={product.salePrice}
          productImage={product.productImage}
        />
      ))}
      </Section>

      <Section title="Regular Price">
      {products.filter(product => !product.isOnSale).map(product => (
        <ProductCards 
          key={product.productId}
          productId={product.productId}
          productName={product.productName}
          productPrice={product.productPrice}
          productDescription={product.productDescription}
          isOnSale={product.isOnSale}
          productImage={product.productImage}
        />
      ))} 
       
      </Section>

      <Section title="Regular Price">
      <ProductCards 
        productId="CP-001"
        productName="High erformance Gaming Laptop"
        productPrice={3499.99}
        productDescription="A high-performance gaming laptop."
        isOnSale={false}
        productImage="/images/laptop002.png"
      />

      <ProductCards 
        productId="CP-001"
        productName="Super Ganing Beat"
        productPrice={2099.99}
        productDescription="A high-performance gaming laptop with the latest graphics card and processor."
        isOnSale={true}
        salePrice={1999.99}
        productImage="/images/laptop003.webp"
      />
    </Section>
    </div>
  );
}

export default App;
