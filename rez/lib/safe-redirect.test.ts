import { describe, expect, it } from 'vitest';
import {
  pathWithRedirect,
  redirectTargetFromSearch,
  safeRedirectTarget,
} from './safe-redirect';

describe('safeRedirectTarget', () => {
  it('keeps in-app paths, including a query string', () => {
    expect(safeRedirectTarget('/insights/task-1')).toBe('/insights/task-1');
    expect(safeRedirectTarget('/insights/task-1?tab=results')).toBe(
      '/insights/task-1?tab=results',
    );
  });

  it('rejects missing, external, and auth-loop targets', () => {
    expect(safeRedirectTarget(null)).toBeNull();
    expect(safeRedirectTarget('')).toBeNull();
    expect(safeRedirectTarget('/')).toBeNull();
    expect(safeRedirectTarget('https://evil.example')).toBeNull();
    expect(safeRedirectTarget('//evil.example')).toBeNull();
    expect(safeRedirectTarget('/\\evil.example')).toBeNull();
    expect(safeRedirectTarget('/sign-in')).toBeNull();
    expect(safeRedirectTarget('/sign-in/extra')).toBeNull();
    expect(safeRedirectTarget('/organization-onboarding')).toBeNull();
    expect(safeRedirectTarget('/organization-onboarding?redirect=/insights/x')).toBeNull();
  });
});

describe('redirectTargetFromSearch', () => {
  it('reads a sanitized redirect param', () => {
    expect(redirectTargetFromSearch('?redirect=%2Finsights%2Ftask-1')).toBe(
      '/insights/task-1',
    );
    expect(redirectTargetFromSearch('?redirect=https%3A%2F%2Fevil.example')).toBeNull();
  });
});

describe('pathWithRedirect', () => {
  it('appends the redirect param only when it is present', () => {
    expect(pathWithRedirect('/sign-in', null)).toBe('/sign-in');
    expect(pathWithRedirect('/organization-onboarding', '/insights/task-1')).toBe(
      '/organization-onboarding?redirect=%2Finsights%2Ftask-1',
    );
  });
});
