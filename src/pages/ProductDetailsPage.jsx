import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import productRepository from '../repositories/productRepository';
import { useStore } from '../common/useStore';
import { Header } from '../components/Header';
import './ProductDetailsPage.css';

const formatSpec = (value) => {
  if (Array.isArray(value)) {
    const filtered = value.filter(Boolean);
    return filtered.length > 0 ? filtered.join(', ') : '-';
  }
  return value && value !== '-' ? value : '-';
};

export const ProductDetailsPage = () => {
  const { id } = useParams();
  const { addToCartCount } = useStore();

  const [product, setProduct] = useState(null);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedStorage, setSelectedStorage] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [adding, setAdding] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function fetchProductDetail() {
      try {
        setLoading(true);
        const data = await productRepository.getById(id);
        if (!isMounted) return;

        setProduct(data);
        setError(null);

        // Preseleccionar la primera opción de color y almacenamiento disponible
        const firstColor = data.options?.colors?.[0]?.code ?? '';
        const firstStorage = data.options?.storages?.[0]?.code ?? '';
        setSelectedColor(firstColor);
        setSelectedStorage(firstStorage);
      } catch (err) {
        if (isMounted) {
          setError('No se pudo cargar el detalle del dispositivo.');
          console.error(err);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchProductDetail();

    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleAddToCart = async () => {
    if (!product || adding) return;

    try {
      setAdding(true);
      setAddedFeedback(false);

      const response = await productRepository.addToCart({
        id: product.id,
        colorCode: Number(selectedColor),
        storageCode: Number(selectedStorage),
      });

      if (typeof response?.count === 'number') {
        addToCartCount(response.count);
        setAddedFeedback(true);
      }
    } catch (err) {
      console.error('Error al añadir al carrito:', err);
      alert('Hubo un error al añadir el producto a la cesta. Inténtalo de nuevo.');
    } finally {
      setAdding(false);
    }
  };

  const productTitle = product ? `${product.brand} ${product.model}` : '';

  return (
    <>
      <Header productName={productTitle} />
      <main className="detail-page-container">
        <div className="back-link-wrapper">
          <Link to="/" className="back-link">
            ← Volver al listado
          </Link>
        </div>

        {loading && <p className="status-message">Cargando especificaciones...</p>}

        {error && <p className="status-message error">{error}</p>}

        {!loading && !error && product && (
          <div className="product-detail-layout">
            {/* Columna izquierda: Imagen */}
            <div className="detail-image-card">
              <img src={product.imgUrl} alt={productTitle} />
            </div>

            {/* Columna derecha: Descripción + Acciones */}
            <div className="detail-info-column">
              <section className="detail-card">
                <span className="detail-brand">{product.brand}</span>
                <h1 className="detail-title">{product.model}</h1>
                <p className="detail-price">
                  {product.price ? `${product.price} €` : 'Consultar precio'}
                </p>

                <h2 className="section-subtitle">Especificaciones técnicas</h2>
                <ul className="specs-list">
                  <li>
                    <strong>CPU:</strong> {formatSpec(product.cpu)}
                  </li>
                  <li>
                    <strong>RAM:</strong> {formatSpec(product.ram)}
                  </li>
                  <li>
                    <strong>Sistema Operativo:</strong> {formatSpec(product.os)}
                  </li>
                  <li>
                    <strong>Resolución de pantalla:</strong>{' '}
                    {formatSpec(product.displayResolution)}
                  </li>
                  <li>
                    <strong>Batería:</strong> {formatSpec(product.battery)}
                  </li>
                  <li>
                    <strong>Cámara principal:</strong>{' '}
                    {formatSpec(product.primaryCamera)}
                  </li>
                  <li>
                    <strong>Cámara secundaria:</strong>{' '}
                    {formatSpec(product.secondaryCmera)}
                  </li>
                  <li>
                    <strong>Dimensiones:</strong> {formatSpec(product.dimentions)}
                  </li>
                  <li>
                    <strong>Peso:</strong>{' '}
                    {product.weight ? `${product.weight} g` : '-'}
                  </li>
                </ul>
              </section>

              <section className="detail-card actions-card">
                <h2 className="section-subtitle">Configuración y compra</h2>

                {product.options?.storages?.length > 0 && (
                  <div className="option-group">
                    <span className="option-label">Almacenamiento:</span>
                    <div className="option-buttons">
                      {product.options.storages.map((storage) => (
                        <button
                          key={storage.code}
                          type="button"
                          className={`option-btn ${
                            String(selectedStorage) === String(storage.code)
                              ? 'active'
                              : ''
                          }`}
                          onClick={() => {
                            setSelectedStorage(storage.code);
                            setAddedFeedback(false);
                          }}
                        >
                          {storage.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {product.options?.colors?.length > 0 && (
                  <div className="option-group">
                    <span className="option-label">Color:</span>
                    <div className="option-buttons">
                      {product.options.colors.map((color) => (
                        <button
                          key={color.code}
                          type="button"
                          className={`option-btn ${
                            String(selectedColor) === String(color.code)
                              ? 'active'
                              : ''
                          }`}
                          onClick={() => {
                            setSelectedColor(color.code);
                            setAddedFeedback(false);
                          }}
                        >
                          {color.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  className="add-to-cart-btn"
                  onClick={handleAddToCart}
                  disabled={adding}
                >
                  {adding ? 'Añadiendo...' : 'Añadir a la cesta'}
                </button>

                {addedFeedback && (
                  <p className="added-feedback" role="status">
                    ✓ Producto añadido a la cesta
                  </p>
                )}
              </section>
            </div>
          </div>
        )}
      </main>
    </>
  );
};