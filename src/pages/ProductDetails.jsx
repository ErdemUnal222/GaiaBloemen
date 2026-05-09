import { useParams, Link } from "react-router-dom";
import products from "../api/products";

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <section className="container">
        <h1>Produit introuvable</h1>
        <p>Ce produit n'existe pas ou n'est plus disponible.</p>
        <Link to="/shop">Retour à la boutique</Link>
      </section>
    );
  }

  return (
    <article className="container">
      <img src={product.image} alt={product.name} />
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <p>{product.price.toFixed(2)} €</p>
      <Link to="/shop">← Retour à la boutique</Link>
    </article>
  );
}