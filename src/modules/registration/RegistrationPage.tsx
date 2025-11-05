import { FormEvent, useState } from 'react';
import { FormField } from '../shared/components/FormField';
import { TextInput } from '../shared/components/TextInput';
import { SelectInput } from '../shared/components/SelectInput';
import { TextArea } from '../shared/components/TextArea';
import { Button } from '../shared/components/Button';
import { Alert } from '../shared/components/Alert';
import { useApi } from '../shared/hooks/useApi';
import type { RegistrationFormValues } from './types';
import { validateRegistration, type RegistrationErrors } from './validation';
import { registerCustomer } from './api';

const initialValues: RegistrationFormValues = {
  email: '',
  first_name: '',
  last_name: '',
  phone_number: '',
  customer_type: 'bedrijf',
  description: '',
  company_name: '',
  tax_id: '',
  address_street: '',
  address_ext_number: '',
  address_int_number: '',
  address_neighborhood: '',
  address_city: '',
  address_state: '',
  address_postal_code: '',
  address_country: 'Mexico'
};

export function RegistrationPage() {
  const [values, setValues] = useState<RegistrationFormValues>(initialValues);
  const [errors, setErrors] = useState<RegistrationErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [registrationId, setRegistrationId] = useState<string | undefined>();
  const [globalError, setGlobalError] = useState<string | null>(null);

  const { loading, error: apiError, call, setError: setApiError } =
    useApi<RegistrationFormValues>();

  function updateField<K extends keyof RegistrationFormValues>(field: K) {
    return (
      e:
        | React.ChangeEvent<HTMLInputElement>
        | React.ChangeEvent<HTMLTextAreaElement>
        | React.ChangeEvent<HTMLSelectElement>
    ) => {
      const value = e.target.value;
      setValues((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
      setGlobalError(null);
      setApiError(null);
    };
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(false);
    setGlobalError(null);
    setApiError(null);

    const validationErrors = validateRegistration(values);
    setErrors(validationErrors);

    const hasErrors = Object.keys(validationErrors).length > 0;
    if (hasErrors) {
      setGlobalError('Controleer de invoer – sommige velden zijn nog niet correct ingevuld.');
      return;
    }

    const result = await call(() => registerCustomer(values));

    if (!result) {
      if (apiError?.message) {
        setGlobalError(apiError.message);
      } else {
        setGlobalError('Er is iets misgegaan. Probeer het later opnieuw.');
      }
      return;
    }

    const anyResult = result as any;
    setSubmitted(true);
    setRegistrationId(anyResult.registration_id);
  }

  const isCompany = values.customer_type === 'bedrijf';

  if (submitted) {
    return (
      <div className="card">
        <div className="card-header">
          <h1 className="card-title">Bedankt voor uw registratie</h1>
          <p className="card-subtitle">
            We hebben uw gegevens ontvangen. U ontvangt binnenkort een e-mail met een
            link om uw wachtwoord veilig in te stellen.
          </p>
        </div>
        <div className="card-section">
          <Alert type="success">
            <div>
              <strong>Volgende stap</strong>
              <br />
              Controleer uw inbox (en eventueel uw spamfolder). Klik op de link in de
              e-mail om een wachtwoord te kiezen. Deze link is om veiligheidsredenen
              beperkt geldig.
            </div>
          </Alert>
          {registrationId && (
            <p style={{ marginTop: '1rem', fontSize: '0.8rem', color: '#9ca3af' }}>
              Referentie-ID: <code>{registrationId}</code>
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header">
        <h1 className="card-title">Registreer uw Casuse-account</h1>
        <p className="card-subtitle">
          Vul de gegevens van uw organisatie in. We gebruiken deze informatie alleen om
          uw account aan te maken in de Casuse-backend. Wachtwoorden worden enkel in de
          beveiligde backend gehashed opgeslagen, niet in deze website.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="card-section">
          {globalError && (
            <div style={{ marginBottom: '1rem' }}>
              <Alert type="error">{globalError}</Alert>
            </div>
          )}
          {apiError && !globalError && (
            <div style={{ marginBottom: '1rem' }}>
              <Alert type="error">
                {apiError.message || 'Er is iets misgegaan. Probeer het later opnieuw.'}
              </Alert>
            </div>
          )}

          <div className="form-grid">
            <div>
              <FormField
                label="Voornaam"
                htmlFor="first_name"
                required
                error={errors.first_name}
              >
                <TextInput
                  id="first_name"
                  name="first_name"
                  value={values.first_name}
                  onChange={updateField('first_name')}
                  hasError={!!errors.first_name}
                  autoComplete="given-name"
                />
              </FormField>
            </div>

            <div>
              <FormField
                label="Achternaam"
                htmlFor="last_name"
                required
                error={errors.last_name}
              >
                <TextInput
                  id="last_name"
                  name="last_name"
                  value={values.last_name}
                  onChange={updateField('last_name')}
                  hasError={!!errors.last_name}
                  autoComplete="family-name"
                />
              </FormField>
            </div>

            <div>
              <FormField
                label="E-mailadres"
                htmlFor="email"
                required
                error={errors.email}
              >
                <TextInput
                  id="email"
                  name="email"
                  type="email"
                  value={values.email}
                  onChange={updateField('email')}
                  hasError={!!errors.email}
                  autoComplete="email"
                />
              </FormField>
            </div>

            <div>
              <FormField
                label="Telefoonnummer"
                htmlFor="phone_number"
                required
                error={errors.phone_number}
              >
                <TextInput
                  id="phone_number"
                  name="phone_number"
                  type="tel"
                  value={values.phone_number}
                  onChange={updateField('phone_number')}
                  hasError={!!errors.phone_number}
                />
              </FormField>
            </div>

            <div>
              <FormField
                label="Type klant"
                htmlFor="customer_type"
                required
                error={errors.customer_type}
              >
                <SelectInput
                  id="customer_type"
                  name="customer_type"
                  value={values.customer_type}
                  onChange={updateField('customer_type')}
                  hasError={!!errors.customer_type}
                >
                  <option value="bedrijf">Bedrijf</option>
                  <option value="particulier">Particulier</option>
                </SelectInput>
              </FormField>
            </div>

            <div></div>

            {isCompany && (
              <>
                <div>
                  <FormField
                    label="Bedrijfsnaam"
                    htmlFor="company_name"
                    required
                    error={errors.company_name}
                  >
                    <TextInput
                      id="company_name"
                      name="company_name"
                      value={values.company_name}
                      onChange={updateField('company_name')}
                      hasError={!!errors.company_name}
                    />
                  </FormField>
                </div>

                <div>
                  <FormField
                    label="BTW / RFC (tax ID)"
                    htmlFor="tax_id"
                    required
                    error={errors.tax_id}
                  >
                    <TextInput
                      id="tax_id"
                      name="tax_id"
                      value={values.tax_id}
                      onChange={updateField('tax_id')}
                      hasError={!!errors.tax_id}
                    />
                  </FormField>
                </div>
              </>
            )}

            {!isCompany && (
              <>
                <div className="form-grid-full">
                  <FormField
                    label="Bedrijfsnaam (optioneel)"
                    htmlFor="company_name"
                    error={errors.company_name}
                  >
                    <TextInput
                      id="company_name"
                      name="company_name"
                      value={values.company_name}
                      onChange={updateField('company_name')}
                      hasError={!!errors.company_name}
                    />
                  </FormField>
                </div>

                <div className="form-grid-full">
                  <FormField
                    label="BTW / RFC (optioneel)"
                    htmlFor="tax_id"
                    error={errors.tax_id}
                  >
                    <TextInput
                      id="tax_id"
                      name="tax_id"
                      value={values.tax_id}
                      onChange={updateField('tax_id')}
                      hasError={!!errors.tax_id}
                    />
                  </FormField>
                </div>
              </>
            )}

            <div className="form-grid-full">
              <FormField
                label="Straat"
                htmlFor="address_street"
                required
                error={errors.address_street}
              >
                <TextInput
                  id="address_street"
                  name="address_street"
                  value={values.address_street}
                  onChange={updateField('address_street')}
                  hasError={!!errors.address_street}
                  autoComplete="address-line1"
                />
              </FormField>
            </div>

            <div>
              <FormField
                label="Huisnummer"
                htmlFor="address_ext_number"
                required
                error={errors.address_ext_number}
              >
                <TextInput
                  id="address_ext_number"
                  name="address_ext_number"
                  value={values.address_ext_number}
                  onChange={updateField('address_ext_number')}
                  hasError={!!errors.address_ext_number}
                />
              </FormField>
            </div>

            <div>
              <FormField
                label="Bus / appartement (optioneel)"
                htmlFor="address_int_number"
                error={errors.address_int_number}
              >
                <TextInput
                  id="address_int_number"
                  name="address_int_number"
                  value={values.address_int_number}
                  onChange={updateField('address_int_number')}
                  hasError={!!errors.address_int_number}
                />
              </FormField>
            </div>

            <div>
              <FormField
                label="Wijk / colonia"
                htmlFor="address_neighborhood"
                required
                error={errors.address_neighborhood}
              >
                <TextInput
                  id="address_neighborhood"
                  name="address_neighborhood"
                  value={values.address_neighborhood}
                  onChange={updateField('address_neighborhood')}
                  hasError={!!errors.address_neighborhood}
                />
              </FormField>
            </div>

            <div>
              <FormField
                label="Stad"
                htmlFor="address_city"
                required
                error={errors.address_city}
              >
                <TextInput
                  id="address_city"
                  name="address_city"
                  value={values.address_city}
                  onChange={updateField('address_city')}
                  hasError={!!errors.address_city}
                />
              </FormField>
            </div>

            <div>
              <FormField
                label="Staat / provincie"
                htmlFor="address_state"
                required
                error={errors.address_state}
              >
                <TextInput
                  id="address_state"
                  name="address_state"
                  value={values.address_state}
                  onChange={updateField('address_state')}
                  hasError={!!errors.address_state}
                />
              </FormField>
            </div>

            <div>
              <FormField
                label="Postcode"
                htmlFor="address_postal_code"
                required
                error={errors.address_postal_code}
              >
                <TextInput
                  id="address_postal_code"
                  name="address_postal_code"
                  value={values.address_postal_code}
                  onChange={updateField('address_postal_code')}
                  hasError={!!errors.address_postal_code}
                  autoComplete="postal-code"
                />
              </FormField>
            </div>

            <div className="form-grid-full">
              <FormField
                label="Land"
                htmlFor="address_country"
                required
                error={errors.address_country}
              >
                <TextInput
                  id="address_country"
                  name="address_country"
                  value={values.address_country}
                  onChange={updateField('address_country')}
                  hasError={!!errors.address_country}
                />
              </FormField>
            </div>

            <div className="form-grid-full">
              <FormField
                label="Korte beschrijving"
                htmlFor="description"
                required
                error={errors.description}
                helpText="Geef kort aan waarvoor u Casuse wilt gebruiken (bv. offertes, productieplanning, ...)."
              >
                <TextArea
                  id="description"
                  name="description"
                  value={values.description}
                  onChange={updateField('description')}
                  hasError={!!errors.description}
                  rows={3}
                />
              </FormField>
            </div>
          </div>
        </div>

        <div className="form-actions">
          <Button type="submit" loading={loading}>
            Registreren
          </Button>
        </div>
      </form>
    </div>
  );
}
