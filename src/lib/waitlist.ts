const API = (import.meta.env.VITE_API_URL ?? 'https://api.rainads.com').replace(/\/$/, '');

export interface Choice { id: number; code?: string; label: string }
export interface Options { countries: { id: number; name: string }[]; accountTypes: Choice[]; platforms: Choice[] }
export interface JoinPayload { fullName: string; email: string; countryId: number; accountTypeId: number; platformId: number; website?: string }
export interface JoinResult { firstName: string; referralCode: string }

export const fallbackOptions: Options = {
  countries: ['Nigeria', 'Ghana', 'Kenya', 'South Africa', 'United States', 'United Kingdom', 'Other'].map((name, i) => ({ id: i + 1, name })),
  accountTypes: [{ id: 1, code: 'Creator', label: 'Creator' }, { id: 2, code: 'ArtistOrBrand', label: 'Artist or Brand' }],
  platforms: ['TikTok', 'Instagram', 'YouTube', 'Facebook', 'Snapchat', 'Other'].map((label, i) => ({ id: i + 1, code: label, label })),
};

export class ApiError extends Error {
  constructor(public status: number, message: string, public code?: string, public fieldErrors?: Record<string, string[]>) { super(message); }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  let res: Response;
  try {
    res = await fetch(API + path, { ...init, headers: { Accept: 'application/json', ...(init.body ? { 'Content-Type': 'application/json' } : {}) } });
  } catch {
    throw new ApiError(0, 'Network error', 'network');
  }
  if (!res.ok) {
    const b = await res.json().catch(() => ({}));
    throw new ApiError(res.status, b.detail ?? b.title ?? res.statusText, b.code, b.errors);
  }
  return res.json() as Promise<T>;
}

export const fetchOptions = () => request<Options>('/api/v1/waitlist/options').catch(() => fallbackOptions);

export function joinWaitlist(p: JoinPayload) {
  const q = new URLSearchParams(window.location.search);
  const get = (k: string) => q.get(k)?.trim() || undefined;
  return request<JoinResult>('/api/v1/waitlist', {
    method: 'POST',
    body: JSON.stringify({ ...p, referredByCode: get('ref'), utmSource: get('utm_source'), utmMedium: get('utm_medium'), utmCampaign: get('utm_campaign') }),
  });
}

export const referralLink = (code: string) => `${location.origin}${location.pathname}?ref=${encodeURIComponent(code)}`;

export function errorMessage(e: unknown): string {
  if (e instanceof ApiError) {
    if (e.status === 409 || e.code === 'duplicate_email') return 'This email is already on the waitlist.';
    if (e.status === 429) return 'Too many attempts. Wait a minute, then try again.';
    const first = e.fieldErrors && Object.values(e.fieldErrors).flat()[0];
    if (e.status === 400 && first) return first;
    if (e.status === 0) return 'We could not reach the server. Check your connection and try again.';
  }
  return 'Something went wrong on our side. Try again in a moment.';
}
