import './ProductCard.css';
import Card from '../Card/Card.js';

export function ProductCard({ productId, productName, productPrice, productDescription, productImage, isOnSale=false, salePrice = productPrice }) 
{
  return (
    <Card className="product-card" id={productId}>
      <img src={productImage} alt={productName} />
      <div className="product-info">
      <h3>{productName}
        {isOnSale && <span className="sale-badge"> On Sale!</span>}
      </h3>
      
      <p>{productDescription}</p>
      <span className="price-section">
        { isOnSale ? (
          <>
          <span className="original-price">${productPrice.toFixed(2)}</span>
          <span className="sale-price">${salePrice.toFixed(2)}</span>
          </>
        ) : (
          <span className="price">${productPrice.toFixed(2)}</span>
        )
      }
      </span>
      <button className="add-to-cart-btn" onClick={() => alert(`Adding ${productName} to cart`)}>Add to Cart</button>
      </div>
    </Card>
  )
}

export default ProductCard;

