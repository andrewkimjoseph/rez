const BLOCKED_REDIRECT_PREFIXES = ['/sign-in', '/organization-onboarding'];

/** Same-origin in-app path, or null when the value could loop or leave the app. */
export function safeRedirectTarget(value: string | null | undefined): string | null {
  if (!value) return null;

  const target = value.trim();
  if (!target.startsWith('/') || target.startsWith('//')) return null;
  if (target.includes('\\') || target.includes('\0')) return null;

  const path = target.split('?')[0].split('#')[0];
  if (path === '/' || path === '') return null;
  if (
    BLOCKED_REDIRECT_PREFIXES.some(
      (prefix) => path === prefix || path.startsWith(`${prefix}/`),
    )
  ) {
    return null;
  }

  return target;
}

export function redirectTargetFromSearch(search: string): string | null {
  const query = search.startsWith('?') ? search.slice(1) : search;
  return safeRedirectTarget(new URLSearchParams(query).get('redirect'));
}

export function pathWithRedirect(path: string, redirectTarget: string | null): string {
  if (!redirectTarget) return path;
  const params = new URLSearchParams({ redirect: redirectTarget });
  return `${path}?${params.toString()}`;
}
