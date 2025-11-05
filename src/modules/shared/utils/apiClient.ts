import { getApiBaseUrl } from '../../../config/apiConfig';

export interface ApiError {
  status: number;
  message: string;
  details?: unknown;
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const baseUrl = getApiBaseUrl();
  const url = `${baseUrl}${path.startsWith('/') ? path : `/${path}`}`;

  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  });

  const text = await response.text();
  let data: unknown = null;

  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }

  if (!response.ok) {
    const anyData = data as any;
    const message =
      (anyData && (anyData.detail || anyData.message)) ||
      response.statusText ||
      'Unknown error';

    const error: ApiError = {
      status: response.status,
      message,
      details: data
    };

    throw error;
  }

  return data as T;
}
