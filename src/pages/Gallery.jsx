import products from '../api/products.js';

export default function Gallery() {
  return (
    <>
      <section className="hero" style={{ minHeight: '36vh' }}>
        <div className="hero__content">
          <h1>Galerie</h1>
          <p>Un aperçu de nos créations — compositions, couronnes et bouquets.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="gallery-grid">
            {products.map(p => (
              <figure key={p.id} style={{ margin: 0 }}>
                <img
                  src={p.image}
                  alt={p.name}
                  style={{
                    width: '100%', aspectRatio: '1/1', objectFit: 'cover',
                    borderRadius: 'var(--radius)',
                    border: '1px solid var(--border)',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'scale(1.03)';
                    e.currentTarget.style.boxShadow = '0 8px 24px var(--shadow)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = '';
                    e.currentTarget.style.boxShadow = '';
                  }}
                />
                <figcaption style={{
                  marginTop: '0.5rem', fontSize: '0.85rem',
                  color: 'var(--muted)', fontFamily: 'var(--font-ui)', textAlign: 'center',
                }}>
                  {p.name}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
