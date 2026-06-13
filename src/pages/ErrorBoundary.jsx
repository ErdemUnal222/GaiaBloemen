import { useRouteError, isRouteErrorResponse, Link } from 'react-router-dom';

export default function ErrorBoundary() {
  const err = useRouteError();
  const is404 = isRouteErrorResponse(err) && err.status === 404;

  return (
    <div className="container" style={{ paddingBlock: '5rem', textAlign: 'center' }}>
      <p style={{ fontSize: '4rem' }}>🌿</p>
      <h1 style={{ marginTop: '1rem' }}>
        {is404 ? 'Page introuvable' : 'Oups, une erreur est survenue'}
      </h1>
      <p className="text-muted" style={{ margin: '0.75rem auto 2rem', maxWidth: '420px' }}>
        {isRouteErrorResponse(err)
          ? `Erreur ${err.status} — ${err.statusText}`
          : err instanceof Error ? err.message : 'Quelque chose s\'est mal passé.'}
      </p>
      <Link to="/" className="btn btn-primary">Retour à l'accueil</Link>
    </div>
  );
}
