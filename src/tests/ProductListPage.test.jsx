import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { StoreProvider } from '../common/store';
import { ProductListPage } from '../pages/ProductListPage';
import productRepository from '../repositories/productRepository';

const mockDevices = [
  { id: '1', brand: 'Acer', model: 'Iconia Talk S', price: '170', imgUrl: 'acer.jpg' },
  { id: '2', brand: 'Apple', model: 'iPhone 15', price: '999', imgUrl: 'iphone.jpg' },
];

describe('ProductListPage', () => {
  beforeEach(() => {
    vi.spyOn(productRepository, 'getAll').mockResolvedValue(mockDevices);
  });

  it('muestra los productos y filtra en tiempo real por marca o modelo', async () => {
    render(
      <StoreProvider>
        <MemoryRouter>
          <ProductListPage />
        </MemoryRouter>
      </StoreProvider>
    );

    expect(await screen.findByText('Iconia Talk S')).toBeInTheDocument();
    expect(screen.getByText('iPhone 15')).toBeInTheDocument();

    const searchInput = screen.getByPlaceholderText(/buscar por marca o modelo/i);
    fireEvent.change(searchInput, { target: { value: 'apple' } });

    expect(screen.getByText('iPhone 15')).toBeInTheDocument();
    expect(screen.queryByText('Iconia Talk S')).not.toBeInTheDocument();
  });
});