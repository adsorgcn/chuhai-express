import { site } from '../site.config';

const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

export const href = (path = '/') => {
  if (/^[a-z][a-z0-9+.-]*:/i.test(path) || path.startsWith('#') || path.startsWith('//')) return path;
  return BASE + (path.startsWith('/') ? path : `/${path}`);
};

export const abs = (path = '/') => new URL(href(path), new URL(site.url).origin).href;

export const local = (pathname: string) => {
  const p = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
  return p.startsWith('/') ? p : `/${p}`;
};
