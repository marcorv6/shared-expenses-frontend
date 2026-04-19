/**
 * Auth0 SPA config from public env vars only (safe for the browser bundle).
 * Next.js pre-renders client components on the server, so do not use `window` here.
 */

function normalizeBaseUrl(url: string): string {
  return url.replace(/\/$/, "");
}

export function getAuth0AppBaseUrl(): string | undefined {
  const raw = process.env.NEXT_PUBLIC_APP_BASE_URL?.trim();
  if (!raw) return undefined;
  return normalizeBaseUrl(raw);
}

export function hasAuth0ClientConfig(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_AUTH0_DOMAIN?.trim() &&
      process.env.NEXT_PUBLIC_AUTH0_CLIENT_ID?.trim() &&
      getAuth0AppBaseUrl(),
  );
}

export function getAuth0ClientConfig():
  | { domain: string; clientId: string; appBaseUrl: string }
  | undefined {
  const domain = process.env.NEXT_PUBLIC_AUTH0_DOMAIN?.trim();
  const clientId = process.env.NEXT_PUBLIC_AUTH0_CLIENT_ID?.trim();
  const appBaseUrl = getAuth0AppBaseUrl();
  if (!domain || !clientId || !appBaseUrl) return undefined;
  return { domain, clientId, appBaseUrl };
}
