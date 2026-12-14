import { http } from '../common/http';
import { getCache, setCache } from '../common/cache';
import { STORAGE_KEYS } from '../common/constants';

export default {
  async getAll() {
    const cached = getCache(STORAGE_KEYS.PRODUCTS_LIST);
    if (cached) return cached;

    const data = await http.get('/product');
    setCache(STORAGE_KEYS.PRODUCTS_LIST, data);
    return data;
  },

  async getById(id) {
    const cacheKey = `${STORAGE_KEYS.PRODUCT_DETAIL_PREFIX}${id}`;
    const cached = getCache(cacheKey);
    if (cached) return cached;

    const data = await http.get(`/product/${id}`);
    setCache(cacheKey, data);
    return data;
  },

  async addToCart(payload) {
    return await http.post('/cart', payload);
  },
};