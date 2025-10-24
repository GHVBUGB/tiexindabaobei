import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient();

const API_BASE = process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:8080';

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
    ...init,
  });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`API ${res.status}: ${txt}`);
  }
  return (await res.json()) as T;
}


