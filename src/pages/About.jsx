export default function About() {
  return (
    <>
      <section className="hero" style={{ minHeight: '40vh' }}>
        <div className="hero__content">
          <h1>À propos de Gaia Bloemen</h1>
          <p>Un atelier artisanal avec une grande passion pour les fleurs qui durent.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ gap: '3rem', alignItems: 'center' }}>
            <div>
              <h2>Notre histoire</h2>
              <hr className="divider" />
              <p style={{ marginTop: '1rem' }}>
                Gaia Bloemen est née d'une fascination pour la beauté éphémère des fleurs — et du désir
                de la préserver. Ce qui a commencé comme un hobby, quelques bouquets de lavande séchant
                au plafond de la cuisine, est devenu un atelier à part entière.
              </p>
              <p style={{ marginTop: '1rem' }}>
                Aujourd'hui, nous créons des compositions pour la maison, les mariages, les cadeaux
                et les entreprises. Chaque pièce est réalisée avec soin et un vrai amour du détail.
              </p>
            </div>
            <div
              style={{
                background: 'var(--bg-alt)', borderRadius: 'var(--radius)',
                aspectRatio: '4/3', display: 'flex',
                alignItems: 'center', justifyContent: 'center', fontSize: '5rem',
              }}
              aria-hidden="true"
            >
              🌾
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h2>Nos valeurs</h2>
            <hr className="divider" style={{ margin: '0.75rem auto' }} />
          </div>
          <div className="grid-auto">
            {[
              { icon: '🌱', label: 'Naturel', text: "Fleurs de saison, sans traitement, séchées à l'air libre." },
              { icon: '✋', label: 'Artisanal', text: "Pas de machines. Chaque bouquet est assemblé à la main." },
              { icon: '💚', label: 'Engagé', text: "Derrière chaque bouquet, une histoire. Nous aidons à raconter la vôtre." },
            ].map(({ icon, label, text }) => (
              <div key={label} className="card" style={{ padding: '1.75rem', textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>{icon}</div>
                <h3 style={{ marginBottom: '0.5rem' }}>{label}</h3>
                <p className="text-muted" style={{ fontSize: '0.9rem' }}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
