import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container" style={{ paddingBlock: '5rem', textAlign: 'center' }}>
      <p style={{ fontSize: '4rem' }}>🌾</p>
      <h1 style={{ marginTop: '1rem' }}>Page introuvable</h1>
      <p className="text-muted" style={{ margin: '0.75rem auto 2rem', maxWidth: '420px' }}>
        La page que vous cherchez n'existe pas ou a été déplacée.
      </p>
      <Link to="/" className="btn btn-primary">Retour à l'accueil</Link>
    </div>
  );
}
