export type CustomerType = 'bedrijf' | 'particulier';

export interface RegistrationFormValues {
  email: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  customer_type: CustomerType;
  description: string;
  company_name: string;
  tax_id: string;
  address_street: string;
  address_ext_number: string;
  address_int_number: string;
  address_neighborhood: string;
  address_city: string;
  address_state: string;
  address_postal_code: string;
  address_country: string;
}

export interface RegistrationResponse {
  status: string;
  message: string;
  registration_id?: string;
}
