import { useEffect, useMemo, useState } from 'react';
import productRepository from '../repositories/productRepository';
import { Header } from '../components/Header';
import { SearchBar } from '../components/SearchBar';
import { ProductCard } from '../components/ProductCard';
import './ProductListPage.css';

export const ProductListPage = () => {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchProducts() {
      try {
        setLoading(true);
        const data = await productRepository.getAll();
        if (isMounted) {
          setProducts(data);
          setError(null);
        }
      } catch (err) {
        if (isMounted) {
          setError('No se pudieron cargar los productos. Inténtalo de nuevo.');
          console.error(err);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return products;

    return products.filter(
      (product) =>
        product.brand.toLowerCase().includes(query) ||
        product.model.toLowerCase().includes(query)
    );
  }, [products, searchQuery]);

  return (
    <>
      <Header />
      <main className="page-container">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />

        {loading && <p className="status-message">Cargando catálogo...</p>}

        {error && <p className="status-message error">{error}</p>}

        {!loading && !error && filteredProducts.length === 0 && (
          <p className="status-message">
            No se encontraron dispositivos para &ldquo;{searchQuery}&rdquo;.
          </p>
        )}

        {!loading && !error && filteredProducts.length > 0 && (
          <section className="products-grid" aria-label="Listado de dispositivos">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </section>
        )}
      </main>
    </>
  );
};