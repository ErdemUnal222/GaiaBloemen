import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__content">
        <h1>Dried Flowers,<br />Living Beauty</h1>
        <p>Handcrafted arrangements that last — for your home, your table, your special moments.</p>
        <Link to="/shop" className="hero__cta">Shop the Collection</Link>
      </div>
    </section>
  );
}