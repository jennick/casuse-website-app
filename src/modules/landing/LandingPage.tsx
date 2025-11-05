import { Link } from 'react-router-dom';

export function LandingPage() {
  return (
    <div className="hero">
      <div>
        <h1 className="hero-title">
          Digitale <span className="hero-highlight">workflow</span> voor ramen en deuren.
        </h1>
        <p className="hero-text">
          Casuse helpt u offertes, productie en opvolging te structureren. Deze pagina
          is de ingang voor nieuwe klanten: registreer uw organisatie en ontvang een
          veilige link om uw wachtwoord in te stellen.
        </p>
        <div className="hero-cta">
          <Link
            to="/register"
            className="app-nav-primary"
            style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
          >
            Registreren
          </Link>
          <Link
            to="/password-setup"
            style={{ textDecoration: 'none', color: '#9ca3af', fontSize: '0.9rem' }}
          >
            Wachtwoord-link ontvangen?
          </Link>
        </div>
      </div>
      <div className="hero-card">
        <div className="hero-metric">
          <strong>Veiligheid eerst</strong>
          <br />
          Wachtwoorden worden nooit in deze website opgeslagen, maar direct gehashed in
          de beveiligde Casuse-backend.
        </div>
        <div className="hero-metric">
          <strong>Losse omgevingen</strong>
          <br />
          Publieke website en interne beheermodules zijn strikt gescheiden.
        </div>
        <div className="hero-metric">
          <strong>Modulair</strong>
          <br />
          Klaar om later uit te breiden met login, klantportaal en marketingpagina&apos;s.
        </div>
      </div>
    </div>
  );
}
