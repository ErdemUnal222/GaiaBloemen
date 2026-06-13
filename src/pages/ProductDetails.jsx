import { useParams, Link } from 'react-router-dom';
import products from '../api/products.js';

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return (
      <div className="container" style={{ paddingBlock: '4rem', textAlign: 'center' }}>
        <p style={{ fontSize: '3rem' }}>🌾</p>
        <h1 style={{ marginTop: '1rem' }}>Produit introuvable</h1>
        <p className="text-muted" style={{ margin: '0.75rem 0 2rem' }}>Ce produit n'existe pas ou n'est plus disponible.</p>
        <Link to="/shop" className="btn btn-outline">← Retour à la boutique</Link>
      </div>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <Link to="/shop" style={{ fontFamily: 'var(--font-ui)', fontSize: '0.9rem', color: 'var(--muted)' }}>
          ← Retour à la boutique
        </Link>

        <div className="grid-2" style={{ marginTop: '2rem', alignItems: 'flex-start' }}>
          <img
            src={product.image}
            alt={product.name}
            style={{ borderRadius: 'var(--radius)', width: '100%', aspectRatio: '1/1', objectFit: 'cover' }}
          />
          <div>
            <h1 style={{ marginBottom: '0.5rem' }}>{product.name}</h1>
            <p style={{ fontSize: '1.7rem', fontWeight: 700, color: 'var(--color-wine)', marginBottom: '1.25rem' }}>
              {product.price.toFixed(2)} €
            </p>
            <hr className="divider" />
            <p style={{ marginTop: '1.25rem', lineHeight: 1.7 }}>{product.description}</p>
            <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn-primary">Commander</Link>
              <Link to="/shop" className="btn btn-outline">Voir plus</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
