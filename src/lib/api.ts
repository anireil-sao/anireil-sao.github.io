import { AUTH_API_URL, TOKEN_STORAGE_KEY } from '../config'
import type { AuthResponse, MeResponse, SkinModel } from '../types'

export class ApiError extends Error {
  status: number
  constructor(message: string, status = 0) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

async function request<T>(path: string, init: RequestInit = {}, token?: string): Promise<T> {
  const headers = new Headers(init.headers)
  if (init.body && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json')
  if (token) headers.set('Authorization', `Bearer ${token}`)

  let response: Response
  try {
    response = await fetch(`${AUTH_API_URL}${path}`, { ...init, headers, signal: init.signal ?? AbortSignal.timeout(30_000) })
  } catch (error) {
    if (error instanceof DOMException && error.name === 'TimeoutError') {
      throw new ApiError('Сервер отвечает слишком долго. Возможно, Render Free ещё запускает Auth API.', 503)
    }
    throw new ApiError('Не удалось связаться с сервером. Проверь подключение к интернету.')
  }

  const raw = await response.text()
  let data: Record<string, unknown> = {}
  try {
    data = raw ? (JSON.parse(raw) as Record<string, unknown>) : {}
  } catch {
    // Non-JSON responses are handled through the HTTP status below.
  }

  if (!response.ok) {
    const message = typeof data.error === 'string' ? data.error : `Ошибка сервера (${response.status}).`
    throw new ApiError(message, response.status)
  }
  return data as T
}

export function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_STORAGE_KEY)
}

export function storeToken(token: string): void {
  localStorage.setItem(TOKEN_STORAGE_KEY, token)
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_STORAGE_KEY)
}

export const authApi = {
  register(username: string, password: string) {
    return request<AuthResponse>('/register', {
      method: 'POST', body: JSON.stringify({ username, password }),
    })
  },
  login(username: string, password: string) {
    return request<AuthResponse>('/login', {
      method: 'POST', body: JSON.stringify({ username, password }),
    })
  },
  me(token: string) {
    return request<MeResponse>('/me', { method: 'GET' }, token)
  },
  uploadSkin(token: string, skinBase64: string, model: SkinModel) {
    return request<{ ok: boolean; url: string; model: SkinModel; sizeBytes: number }>('/skins/upload', {
      method: 'POST', body: JSON.stringify({ skinBase64, model }),
    }, token)
  },
  resetSkin(token: string) {
    return request<{ ok: boolean }>('/skins', { method: 'DELETE' }, token)
  },
}

export function resolveSkinUrl(url: string | null | undefined): string | null {
  if (!url) return null
  return url.startsWith('http') ? url : `${AUTH_API_URL}${url}`
}

export function getApiErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.status === 502 || error.status === 503 || error.status === 504 || error.status === 0) {
      return 'Сервер авторизации ещё просыпается на Render Free. Подожди немного и повтори попытку.'
    }
    return error.message
  }
  return 'Произошла непредвиденная ошибка. Попробуй ещё раз.'
}
