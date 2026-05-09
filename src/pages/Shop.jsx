import products from "../api/products";
import ProductCard from "../components/ProductCard";
import "./Shop.css";

export default function Shop() {
  return (
    <section className="shop">
      <header className="shop__header">
        <h1 className="shop__title">Notre boutique</h1>
        <p className="shop__subtitle">
          Fleurs séchées, compositions durables, faites à la main.
        </p>
      </header>

      <div className="shop__grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}