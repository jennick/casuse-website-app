import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="card">
      <div className="card-header">
        <h1 className="card-title">Pagina niet gevonden</h1>
        <p className="card-subtitle">
          De pagina die u probeert te openen bestaat niet of is verplaatst.
        </p>
      </div>
      <div className="card-section">
        <Link
          to="/"
          className="app-nav-primary"
          style={{ textDecoration: 'none', display: 'inline-block', padding: '0.6rem 1.25rem', borderRadius: 999 }}
        >
          Terug naar startpagina
        </Link>
      </div>
    </div>
  );
}
