const rawBaseUrl = import.meta.env.VITE_API_BASE_URL as string | undefined;

if (!rawBaseUrl) {
  console.warn(
    '[casuse-website-app] VITE_API_BASE_URL is niet gezet. Gebruik .env of environment config. Standaard: http://localhost:20052'
  );
}

const normalized = (rawBaseUrl || 'http://localhost:20052').replace(/\/+$/, '');

export const API_BASE_URL = normalized;

export function getApiBaseUrl(): string {
  return API_BASE_URL;
}
