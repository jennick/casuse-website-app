import { Routes, Route, NavLink } from 'react-router-dom';
import { PageLayout } from './modules/shared/components/Layout';
import { LandingPage } from './modules/landing/LandingPage';
import { RegistrationPage } from './modules/registration/RegistrationPage';
import { PasswordSetupPage } from './modules/passwordSetup/PasswordSetupPage';
import { NotFoundPage } from './modules/shared/components/NotFoundPage';

function App() {
  return (
    <div className="app-root">
      <header className="app-header">
        <div className="app-header-inner">
          <div className="app-logo">
            CASUSE<span>.mx</span>
          </div>
          <nav className="app-nav">
            <NavLink to="/">Overzicht</NavLink>
            <NavLink to="/register" className="app-nav-primary">
              Registreren
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="app-main">
        <PageLayout>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/register" element={<RegistrationPage />} />
            <Route path="/password-setup" element={<PasswordSetupPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </PageLayout>
      </main>
    </div>
  );
}

export default App;
