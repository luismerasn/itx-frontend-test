import { useParams } from 'react-router-dom';
import { Header } from '../components/Header';

export const ProductDetailsPage = () => {
  const { id } = useParams();

  return (
    <>
      <Header productName={`Producto ${id}`} />
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '1.5rem' }}>
        <h1>Detalle del Producto</h1>
        <p>ID seleccionado: {id}</p>
      </main>
    </>
  );
};