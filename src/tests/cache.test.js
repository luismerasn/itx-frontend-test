import { describe, it, expect, beforeEach, vi } from 'vitest';
import { setCache, getCache } from '../common/cache';
import { CACHE_EXPIRATION_MS } from '../common/constants';

describe('cache utility', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('guarda y recupera datos válidos antes de que expire la hora', () => {
    const mockProducts = [{ id: '1', brand: 'Acer', model: 'Iconia' }];
    setCache('test_key', mockProducts);

    const result = getCache('test_key');
    expect(result).toEqual(mockProducts);
  });

  it('devuelve null y limpia la clave cuando pasa más de 1 hora', () => {
    const now = Date.now();
    vi.spyOn(Date, 'now').mockReturnValue(now);

    setCache('expired_key', { ok: true });

    vi.spyOn(Date, 'now').mockReturnValue(now + CACHE_EXPIRATION_MS + 1);

    expect(getCache('expired_key')).toBeNull();
    expect(localStorage.getItem('expired_key')).toBeNull();
  });
});