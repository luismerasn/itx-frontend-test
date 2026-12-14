import { Link } from 'react-router-dom';
import './ProductCard.css';

export const ProductCard = ({ product }) => {
  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <div className="product-image-wrapper">
        <img
          src={product.imgUrl}
          alt={`${product.brand} ${product.model}`}
          loading="lazy"
        />
      </div>

      <div className="product-info">
        <span className="product-brand">{product.brand}</span>
        <h2 className="product-model">{product.model}</h2>
        <p className="product-price">
          {product.price ? `${product.price} €` : 'Consultar precio'}
        </p>
      </div>
    </Link>
  );
};