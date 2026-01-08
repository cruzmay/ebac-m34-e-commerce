import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { ThemeProvider } from 'styled-components';
import { BrowserRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import Header from './Header';
import authReducer from '../../store/slices/authSlice';
import cartReducer from '../../store/slices/cartSlice';
import productsReducer from '../../store/slices/productsSlice';
import { theme } from '../../styles/theme';

const createMockStore = (initialAuth = {}, initialCart = {}, initialProducts = {}) => {
  return configureStore({
    reducer: {
      auth: authReducer,
      cart: cartReducer,
      products: productsReducer,
    },
    preloadedState: {
      auth: {
        user: null,
        isAuthenticated: false,
        error: null,
        ...initialAuth,
      },
      cart: {
        items: [],
        total: 0,
        ...initialCart,
      },
      products: {
        products: [],
        filteredProducts: [],
        selectedCategory: null,
        searchTerm: '',
        ...initialProducts,
      },
    },
  });
};

const renderWithProviders = (component: React.ReactElement, store = createMockStore()) => {
  return render(
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <BrowserRouter
          future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true,
          }}
        >
          {component}
        </BrowserRouter>
      </ThemeProvider>
    </Provider>
  );
};

describe('Header Component', () => {
  it('should render the logo', () => {
    renderWithProviders(<Header />);
    expect(screen.getByText(/E-Commerce/i)).toBeInTheDocument();
  });

  it('should show login and register buttons when not authenticated', () => {
    renderWithProviders(<Header />);
    expect(screen.getByText(/Iniciar Sesión/i)).toBeInTheDocument();
    expect(screen.getByText(/Registrarse/i)).toBeInTheDocument();
  });

  it('should show user name and logout button when authenticated', () => {
    const store = createMockStore({
      isAuthenticated: true,
      user: { id: '1', email: 'test@test.com', name: 'Test User' },
    });
    renderWithProviders(<Header />, store);
    expect(screen.getByText(/Test User/i)).toBeInTheDocument();
    expect(screen.getByText(/Cerrar Sesión/i)).toBeInTheDocument();
  });

  it('should display cart badge with item count', () => {
    const store = createMockStore(
      {},
      {
        items: [
          {
            product: {
              id: '1',
              name: 'Test Product',
              price: 10,
              description: 'Test',
              image: 'test.jpg',
              category: 'Test',
              brand: 'Test',
              rating: 4,
              reviews: 10,
              stock: 5,
            },
            quantity: 3,
          },
        ],
      }
    );
    renderWithProviders(<Header />, store);
    expect(screen.getByText('3')).toBeInTheDocument();
  });
});

