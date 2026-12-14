import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { StoreProvider } from '../common/store';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import productRepository from '../repositories/productRepository';

const mockProductDetail = {
  id: 'ZmGrkLRPXOTpxsU4jjAcv',
  brand: 'Acer',
  model: 'Iconia Talk S',
  price: '170',
  imgUrl: 'acer.jpg',
  cpu: 'Quad-core 1.3 GHz Cortex-A53',
  ram: '2 GB RAM',
  os: 'Android 6.0 (Marshmallow)',
  displayResolution: '720 x 1280 pixels',
  battery: 'Non-removable Li-Ion 3400 mAh battery',
  primaryCamera: ['13 MP', 'autofocus'],
  secondaryCmera: '2 MP',
  dimentions: '191.7 x 101 x 9.4 mm',
  weight: '260',
  options: {
    colors: [
      { code: 1000, name: 'Black' },
      { code: 1001, name: 'White' },
    ],
    storages: [
      { code: 2000, name: '16 GB' },
      { code: 2001, name: '32 GB' },
    ],
  },
};

describe('ProductDetailsPage', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
    vi.spyOn(productRepository, 'getById').mockResolvedValue(mockProductDetail);
    vi.spyOn(productRepository, 'addToCart').mockResolvedValue({ count: 1 });
  });

  it('muestra las especificaciones, permite cambiar opciones y actualiza el carrito', async () => {
    render(
      <StoreProvider>
        <MemoryRouter initialEntries={['/product/ZmGrkLRPXOTpxsU4jjAcv']}>
          <Routes>
            <Route path="/product/:id" element={<ProductDetailsPage />} />
          </Routes>
        </MemoryRouter>
      </StoreProvider>
    );

    // Verifica que cargan el modelo y las especificaciones
    expect(await screen.findByRole('heading', { name: 'Iconia Talk S' })).toBeInTheDocument();
    expect(screen.getByText(/Quad-core 1.3 GHz Cortex-A53/i)).toBeInTheDocument();

    // Cambia almacenamiento y color
    fireEvent.click(screen.getByRole('button', { name: '32 GB' }));
    fireEvent.click(screen.getByRole('button', { name: 'White' }));

    // Añade a la cesta y verifica la llamada a la API y el contador del Header
    fireEvent.click(screen.getByRole('button', { name: /añadir a la cesta/i }));

    await waitFor(() => {
      expect(productRepository.addToCart).toHaveBeenCalledWith({
        id: 'ZmGrkLRPXOTpxsU4jjAcv',
        colorCode: 1001,
        storageCode: 2001,
      });
    });

    expect(await screen.findByText(/producto añadido a la cesta/i)).toBeInTheDocument();
  });
});