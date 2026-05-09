import { useRouteError, isRouteErrorResponse } from 'react-router-dom';

export default function ErrorBoundary() {
  const err = useRouteError();
  if (isRouteErrorResponse(err)) {
    return <p role="alert">Error {err.status}: {err.statusText}</p>;
  }
  return <p role="alert">Something went wrong.</p>;
}
