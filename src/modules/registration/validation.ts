import type { RegistrationFormValues, CustomerType } from './types';

export type RegistrationErrors = Partial<Record<keyof RegistrationFormValues, string>>;

function isEmpty(value: string | null | undefined): boolean {
  return !value || value.trim().length === 0;
}

function isValidEmail(email: string): boolean {
  if (!email) return false;
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.trim());
}

export function validateRegistration(
  values: RegistrationFormValues
): RegistrationErrors {
  const errors: RegistrationErrors = {};
  const { customer_type } = values;

  if (isEmpty(values.first_name)) {
    errors.first_name = 'Voornaam is verplicht.';
  }

  if (isEmpty(values.last_name)) {
    errors.last_name = 'Achternaam is verplicht.';
  }

  if (!isValidEmail(values.email)) {
    errors.email = 'Geef een geldig e-mailadres in.';
  }

  if (isEmpty(values.phone_number)) {
    errors.phone_number = 'Telefoonnummer is verplicht.';
  }

  if (!values.customer_type) {
    errors.customer_type = 'Selecteer een type klant.';
  }

  if ((customer_type as CustomerType) === 'bedrijf') {
    if (isEmpty(values.company_name)) {
      errors.company_name = 'Bedrijfsnaam is verplicht voor zakelijke klanten.';
    }
    if (isEmpty(values.tax_id)) {
      errors.tax_id = 'BTW / RFC is verplicht voor zakelijke klanten.';
    }
  }

  if (isEmpty(values.address_street)) {
    errors.address_street = 'Straat is verplicht.';
  }

  if (isEmpty(values.address_ext_number)) {
    errors.address_ext_number = 'Huisnummer is verplicht.';
  }

  if (isEmpty(values.address_neighborhood)) {
    errors.address_neighborhood = 'Wijk/colonia is verplicht.';
  }

  if (isEmpty(values.address_city)) {
    errors.address_city = 'Stad is verplicht.';
  }

  if (isEmpty(values.address_state)) {
    errors.address_state = 'Staat/provincie is verplicht.';
  }

  if (isEmpty(values.address_postal_code)) {
    errors.address_postal_code = 'Postcode is verplicht.';
  }

  if (isEmpty(values.address_country)) {
    errors.address_country = 'Land is verplicht.';
  }

  if (isEmpty(values.description)) {
    errors.description = 'Korte beschrijving is verplicht.';
  }

  return errors;
}
