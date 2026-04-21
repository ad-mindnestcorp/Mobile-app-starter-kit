/**
 * API client for the backend.
 * Base URL is set via EXPO_PUBLIC_API_URL env variable.
 * Falls back to localhost:3000 for development.
 */

import { supabase } from './supabase';

const BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000';
const REQUEST_TIMEOUT_MS = 15_000;

/**
 * Generic request function with authentication and timeout handling.
 * Automatically attaches the user ID from Supabase session.
 */
async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  const userId = session?.user?.id ?? '';

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  const url = `${BASE_URL}${path}`;
  try {
    const res = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(userId ? { 'x-user-id': userId } : {}),
        ...(options.headers ?? {}),
      },
    });

    if (!res.ok) {
      const error = await res.json().catch(() => ({ error: res.statusText }));
      throw new Error(error.error ?? `HTTP ${res.status}`);
    }

    return res.json() as Promise<T>;
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw new Error('Request timed out. Please check your connection and try again.');
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}

// ─── Types ───────────────────────────────────────────────────────────────────
// TODO: Define your API types here

export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

// ─── Example API Methods ─────────────────────────────────────────────────────
// TODO: Replace these with your actual API endpoints

export const exampleApi = {
  getItems: () => request<ApiResponse<unknown[]>>('/api/items'),
  getItem: (id: string) => request<ApiResponse<unknown>>(`/api/items/${id}`),
  createItem: (data: unknown) =>
    request<ApiResponse<unknown>>('/api/items', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateItem: (id: string, data: unknown) =>
    request<ApiResponse<unknown>>(`/api/items/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteItem: (id: string) =>
    request<{ message: string }>(`/api/items/${id}`, { method: 'DELETE' }),
};

// ─── Push Token API ──────────────────────────────────────────────────────────

export const pushApi = {
  register: (token: string) =>
    request('/api/push-token', { method: 'POST', body: JSON.stringify({ token }) }),
  unregister: (token: string) =>
    request('/api/push-token', { method: 'DELETE', body: JSON.stringify({ token }) }),
};

// ─── Health Check ────────────────────────────────────────────────────────────

export const healthApi = {
  check: () => request<{ status: string; timestamp: string }>('/api/health'),
};
