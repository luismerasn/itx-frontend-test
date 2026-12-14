import { Link } from 'react-router-dom';
import { Header } from '../components/Header';

export const ProductListPage = () => {
  return (
    <>
      <Header />
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '1.5rem' }}>
        <h1>Catálogo de Móviles</h1>
        <p>Vista principal en construcción.</p>
        <Link to="/product/ZmGrkLRPXOTpxsU4jjAcv">
          Probar navegación a producto de ejemplo →
        </Link>
      </main>
    </>
  );
};