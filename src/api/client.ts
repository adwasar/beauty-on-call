const fallbackBaseUrl = 'http://localhost:3000/api';

export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL?.trim() || fallbackBaseUrl;

type ApiErrorPayload = {
  message?: string | string[];
};

function toErrorMessage(payload: ApiErrorPayload | null, fallback: string): string {
  if (!payload?.message) {
    return fallback;
  }

  if (Array.isArray(payload.message)) {
    return payload.message.join(', ');
  }

  return payload.message;
}

async function parseError(response: Response, fallback: string): Promise<Error> {
  try {
    const payload = (await response.json()) as ApiErrorPayload;
    return new Error(toErrorMessage(payload, fallback));
  } catch {
    return new Error(fallback);
  }
}

export async function apiGet<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`);

  if (!response.ok) {
    throw await parseError(response, `GET ${path} failed`);
  }

  return (await response.json()) as T;
}

export async function apiPost<T>(path: string, body: unknown): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw await parseError(response, `POST ${path} failed`);
  }

  return (await response.json()) as T;
}
