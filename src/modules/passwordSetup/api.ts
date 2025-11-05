import { apiRequest } from '../shared/utils/apiClient';

export interface PasswordTokenCheckResponse {
  status: string;
  email: string;
}

export interface PasswordSetupResponse {
  status: string;
  message: string;
}

export async function checkPasswordToken(
  token: string
): Promise<PasswordTokenCheckResponse> {
  return apiRequest<PasswordTokenCheckResponse>(
    `/api/public/password-setup/${encodeURIComponent(token)}`,
    {
      method: 'GET'
    }
  );
}

export async function setPassword(
  token: string,
  password: string,
  password_confirm: string
): Promise<PasswordSetupResponse> {
  return apiRequest<PasswordSetupResponse>(
    `/api/public/password-setup/${encodeURIComponent(token)}`,
    {
      method: 'POST',
      body: JSON.stringify({ password, password_confirm })
    }
  );
}
