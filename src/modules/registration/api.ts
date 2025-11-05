import { apiRequest } from '../shared/utils/apiClient';
import type { RegistrationFormValues, RegistrationResponse } from './types';

export async function registerCustomer(
  values: RegistrationFormValues
): Promise<RegistrationResponse> {
  const payload = {
    email: values.email.trim(),
    first_name: values.first_name.trim(),
    last_name: values.last_name.trim(),
    phone_number: values.phone_number.trim(),
    customer_type: values.customer_type,
    description: values.description.trim(),
    company_name: values.company_name.trim() || null,
    tax_id: values.tax_id.trim() || null,
    address_street: values.address_street.trim(),
    address_ext_number: values.address_ext_number.trim(),
    address_int_number: values.address_int_number.trim() || null,
    address_neighborhood: values.address_neighborhood.trim(),
    address_city: values.address_city.trim(),
    address_state: values.address_state.trim(),
    address_postal_code: values.address_postal_code.trim(),
    address_country: values.address_country.trim()
  };

  return apiRequest<RegistrationResponse>('/api/public/register', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}
