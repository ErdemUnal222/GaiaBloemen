import { Link } from 'react-router-dom';
import Hero from '../components/Hero.jsx';
import products from '../api/products.js';

export default function Home() {
  const featured = products.slice(0, 3);

  return (
    <>
      <Hero />

      {/* Featured */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
            <div>
              <h2>Produits en vedette</h2>
              <hr className="divider" />
            </div>
            <Link to="/shop" className="btn btn-outline">Voir tout</Link>
          </div>
          <div className="grid-auto">
            {featured.map(p => (
              <Link key={p.id} to={`/products/${p.id}`} className="product-card">
                <img src={p.image} alt={p.name} className="product-card__image" />
                <div className="product-card__body">
                  <p className="product-card__name">{p.name}</p>
                  <p className="product-card__description">{p.description}</p>
                  <p className="product-card__price">{p.price.toFixed(2)} €</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="section section-alt">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h2>Pourquoi Gaia Bloemen ?</h2>
            <hr className="divider" style={{ margin: '0.75rem auto' }} />
          </div>
          <div className="grid-2">
            {[
              { icon: '🌱', title: 'Naturel & durable', text: 'Fleurs séchées de saison, sans traitement chimique.' },
              { icon: '✋', title: 'Fait main', text: 'Chaque composition est assemblée à la main, avec soin.' },
              { icon: '🎁', title: 'Idéal en cadeau', text: 'Emballage soigné, message personnalisé sur demande.' },
              { icon: '🚚', title: 'Livraison Belgique', text: 'Expédition rapide, emballage protecteur inclus.' },
            ].map(({ icon, title, text }) => (
              <div key={title} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '2rem', lineHeight: 1 }}>{icon}</span>
                <div>
                  <h3 style={{ marginBottom: '0.3rem' }}>{title}</h3>
                  <p className="text-muted" style={{ fontSize: '0.9rem' }}>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container text-center">
          <h2>Un arrangement sur mesure ?</h2>
          <p className="text-muted" style={{ margin: '0.75rem auto 1.75rem', maxWidth: '520px' }}>
            Contactez-nous pour un bouquet personnalisé, un cadeau d'entreprise ou une décoration d'événement.
          </p>
          <Link to="/contact" className="btn btn-primary">Nous contacter</Link>
        </div>
      </section>
    </>
  );
}
