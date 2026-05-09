import { Link } from "react-router-dom";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  return (
    <Link to={`/products/${product.id}`} className="product-card">
      <img
        src={product.image}
        alt={product.name}
        className="product-card__image"
      />
      <div className="product-card__body">
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__description">{product.description}</p>
        <p className="product-card__price">{product.price.toFixed(2)} €</p>
      </div>
    </Link>
  );
}