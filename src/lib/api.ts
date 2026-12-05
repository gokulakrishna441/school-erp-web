/**
 * Calls the School ERP API through this site's /api proxy.
 * Auth lives in httpOnly cookies set by the API; this code never sees tokens.
 */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string | undefined,
    message: string,
  ) {
    super(message);
  }
}

const BASE = '/api/v1';

async function send(path: string, init: RequestInit): Promise<Response> {
  return fetch(`${BASE}${path}`, {
    ...init,
    credentials: 'same-origin',
    headers: {
      'content-type': 'application/json',
      // Required by the API for cookie-based writes (CSRF protection).
      'x-requested-with': 'school-erp',
      ...init.headers,
    },
  });
}

let refreshing: Promise<boolean> | null = null;

/** One refresh at a time, shared by concurrent callers. */
function refreshOnce(): Promise<boolean> {
  refreshing ??= send('/auth/refresh', { method: 'POST', body: '{}' })
    .then((r) => r.ok)
    .finally(() => {
      refreshing = null;
    });
  return refreshing;
}

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  let res = await send(path, init);
  if (res.status === 401 && !path.startsWith('/auth/')) {
    if (await refreshOnce()) res = await send(path, init);
  }
  if (!res.ok) {
    let body: { code?: string; message?: string | string[] } = {};
    try {
      body = await res.json();
    } catch {
      /* not JSON */
    }
    const message = Array.isArray(body.message) ? body.message.join(', ') : body.message;
    throw new ApiError(res.status, body.code, message ?? res.statusText);
  }
  return res.status === 204 ? (undefined as T) : ((await res.json()) as T);
}

export interface Me {
  id: string;
  displayName: string;
  email: string | null;
  schoolName: string;
  schoolSlug: string;
  permissions: string[];
}
