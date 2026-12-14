import { Link, useLocation } from 'react-router-dom';
import { useStore } from '../common/useStore';
import './Header.css';

export const Header = ({ productName }) => {
  const { cartCount } = useStore();
  const location = useLocation();
  const isDetailPage = location.pathname.startsWith('/product/');

  return (
    <header className="app-header">
      <div className="header-container">
        <div className="header-left">
          <Link to="/" className="brand-logo">
            ITX Mobile Store
          </Link>

          <nav aria-label="Breadcrumb" className="breadcrumbs">
            <Link to="/">Inicio</Link>
            {isDetailPage && (
              <>
                <span className="breadcrumb-separator">/</span>
                <span className="breadcrumb-current">
                  {productName || 'Detalle del producto'}
                </span>
              </>
            )}
          </nav>
        </div>

        <div className="cart-badge" aria-label="Artículos en el carrito">
          <span className="cart-icon">🛒</span>
          <span className="cart-count">{cartCount}</span>
        </div>
      </div>
    </header>
  );
};