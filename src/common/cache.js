import { CACHE_EXPIRATION_MS } from './constants';

export const setCache = (key, data) => {
  const payload = {
    data,
    timestamp: Date.now(),
  };
  localStorage.setItem(key, JSON.stringify(payload));
};

export const getCache = (key) => {
  const raw = localStorage.getItem(key);
  if (!raw) return null;

  try {
    const payload = JSON.parse(raw);
    const isExpired = Date.now() - payload.timestamp > CACHE_EXPIRATION_MS;

    if (isExpired) {
      localStorage.removeItem(key);
      return null;
    }

    return payload.data;
  } catch {
    localStorage.removeItem(key);
    return null;
  }
};