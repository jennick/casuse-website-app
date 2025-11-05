import { FormEvent, useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { FormField } from '../shared/components/FormField';
import { TextInput } from '../shared/components/TextInput';
import { Button } from '../shared/components/Button';
import { Alert } from '../shared/components/Alert';
import { useApi } from '../shared/hooks/useApi';
import { validatePasswordStrength } from '../shared/utils/passwordValidation';
import {
  checkPasswordToken,
  setPassword,
  type PasswordTokenCheckResponse
} from './api';

type TokenStatus = 'idle' | 'checking' | 'valid' | 'invalid';

export function PasswordSetupPage() {
  const location = useLocation();
  const searchParams = useMemo(
    () => new URLSearchParams(location.search),
    [location.search]
  );
  const token = searchParams.get('token') || '';

  const [tokenStatus, setTokenStatus] = useState<TokenStatus>('idle');
  const [email, setEmail] = useState<string | null>(null);

  const [password, setPasswordValue] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [passwordConfirmError, setPasswordConfirmError] = useState<string | null>(
    null
  );
  const [globalError, setGlobalError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const {
    loading: checking,
    error: checkError,
    call: callCheck
  } = useApi<PasswordTokenCheckResponse>();
  const {
    loading: submitting,
    error: submitError,
    call: callSubmit
  } = useApi<unknown>();

  useEffect(() => {
    if (!token) {
      setTokenStatus('invalid');
      setGlobalError('Deze link is ongeldig. Ontbrekend token.');
      return;
    }

    setTokenStatus('checking');
    setGlobalError(null);

    (async () => {
      const result = await callCheck(() => checkPasswordToken(token));
      if (!result) {
        setTokenStatus('invalid');
        setGlobalError(
          checkError?.message || 'Deze link is ongeldig of verlopen.'
        );
        return;
      }

      setEmail(result.email);
      setTokenStatus('valid');
    })();
  }, [token, callCheck, checkError]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setGlobalError(null);
    setPasswordError(null);
    setPasswordConfirmError(null);

    if (!token || tokenStatus !== 'valid') {
      setGlobalError(
        'Deze link is ongeldig of verlopen. Vraag een nieuwe wachtwoordlink aan.'
      );
      return;
    }

    const strengthError = validatePasswordStrength(password);
    if (strengthError) {
      setPasswordError(strengthError);
      return;
    }

    if (password !== passwordConfirm) {
      setPasswordConfirmError('De wachtwoorden komen niet overeen.');
      return;
    }

    const result = await callSubmit(() => setPassword(token, password, passwordConfirm));
    if (!result) {
      setGlobalError(
        submitError?.message || 'Er is iets misgegaan. Probeer het later opnieuw.'
      );
      return;
    }

    setSuccess(true);
  }

  if (!token) {
    return (
      <div className="card">
        <div className="card-header">
          <h1 className="card-title">Wachtwoord instellen</h1>
          <p className="card-subtitle">
            De link waarmee u deze pagina hebt geopend is ongeldig. Het token ontbreekt.
          </p>
        </div>
        <div className="card-section">
          <Alert type="error">
            Gebruik de link uit de e-mail die u van Casuse hebt ontvangen. Als u die
            niet meer heeft, vraag dan een nieuwe link aan.
          </Alert>
        </div>
      </div>
    );
  }

  if (tokenStatus === 'checking' || checking) {
    return (
      <div className="card">
        <div className="card-header">
          <h1 className="card-title">Wachtwoord instellen</h1>
          <p className="card-subtitle">We controleren uw link...</p>
        </div>
      </div>
    );
  }

  if (tokenStatus === 'invalid' && !success) {
    return (
      <div className="card">
        <div className="card-header">
          <h1 className="card-title">Wachtwoord instellen</h1>
          <p className="card-subtitle">
            Deze link is ongeldig of verlopen. Om veiligheidsredenen zijn
            wachtwoord-links beperkt geldig.
          </p>
        </div>
        <div className="card-section">
          <Alert type="error">
            {globalError ||
              'De link die u gebruikt is ongeldig of verlopen. Vraag een nieuwe link aan via de beheerder of support.'}
          </Alert>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="card">
        <div className="card-header">
          <h1 className="card-title">Wachtwoord ingesteld</h1>
          <p className="card-subtitle">
            Uw wachtwoord is succesvol opgeslagen in de beveiligde Casuse-backend.
          </p>
        </div>
        <div className="card-section">
          <Alert type="success">
            <div>
              <strong>Volgende stap</strong>
              <br />
              U kunt nu inloggen zodra uw account is geactiveerd. Bewaar uw
              wachtwoord veilig; we kunnen het niet voor u uitlezen.
            </div>
          </Alert>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header">
        <h1 className="card-title">Kies uw wachtwoord</h1>
        <p className="card-subtitle">
          Gebruik deze pagina om een wachtwoord in te stellen voor uw Casuse-account.
          Deze actie is eenmalig; daarna wordt de link ongeldig gemaakt.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="card-section">
          {email && (
            <div style={{ marginBottom: '1rem' }}>
              <Alert type="info">
                U stelt een wachtwoord in voor het account{' '}
                <strong>{email}</strong>.
              </Alert>
            </div>
          )}

          {globalError && (
            <div style={{ marginBottom: '1rem' }}>
              <Alert type="error">{globalError}</Alert>
            </div>
          )}

          <div className="form-grid">
            <div className="form-grid-full">
              <FormField
                label="Wachtwoord"
                htmlFor="password"
                required
                error={passwordError || undefined}
                helpText="Minstens 8 tekens, inclusief een cijfer en een speciaal teken."
              >
                <TextInput
                  id="password"
                  name="password"
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPasswordValue(e.target.value);
                    setPasswordError(null);
                    setGlobalError(null);
                  }}
                  hasError={!!passwordError}
                  autoComplete="new-password"
                />
              </FormField>
            </div>

            <div className="form-grid-full">
              <FormField
                label="Wachtwoord herhalen"
                htmlFor="password_confirm"
                required
                error={passwordConfirmError || undefined}
              >
                <TextInput
                  id="password_confirm"
                  name="password_confirm"
                  type="password"
                  value={passwordConfirm}
                  onChange={(e) => {
                    setPasswordConfirm(e.target.value);
                    setPasswordConfirmError(null);
                    setGlobalError(null);
                  }}
                  hasError={!!passwordConfirmError}
                  autoComplete="new-password"
                />
              </FormField>
            </div>
          </div>
        </div>

        <div className="form-actions">
          <Button type="submit" loading={submitting}>
            Wachtwoord instellen
          </Button>
        </div>
      </form>
    </div>
  );
}
