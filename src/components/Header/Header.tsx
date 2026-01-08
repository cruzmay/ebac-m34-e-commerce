import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaShoppingBag, FaSearch, FaUser, FaShoppingCart } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../../store';
import { logout } from '../../store/slices/authSlice';
import { setSearchTerm } from '../../store/slices/productsSlice';
import {
  HeaderContainer,
  HeaderTop,
  Logo,
  SearchContainer,
  SearchInput,
  SearchButton,
  HeaderActions,
  ActionButton,
  CartBadge,
  UserMenu,
  NavContainer,
  NavLink,
} from './Header.styles';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch<AppDispatch>();
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);
  const { items } = useSelector((state: RootState) => state.cart);
  const { searchTerm } = useSelector((state: RootState) => state.products);
  const cartItemsCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const [searchValue, setSearchValue] = useState(searchTerm || '');

  useEffect(() => {
    setSearchValue(searchTerm || '');
  }, [searchTerm]);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);
    dispatch(setSearchTerm(value));
    
    if (location.pathname !== '/') {
      navigate('/');
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(setSearchTerm(searchValue));
    if (location.pathname !== '/') {
      navigate('/');
    }
  };

  return (
    <HeaderContainer>
      <HeaderTop>
        <Link to="/">
          <Logo>
            <FaShoppingBag /> E-Commerce
          </Logo>
        </Link>
        <SearchContainer as="form" onSubmit={handleSearchSubmit}>
          <SearchInput
            type="text"
            placeholder="Buscar productos..."
            value={searchValue}
            onChange={handleSearchChange}
          />
          <SearchButton type="submit">
            <FaSearch />
          </SearchButton>
        </SearchContainer>
        <HeaderActions>
          {isAuthenticated ? (
            <>
              <UserMenu>
                <ActionButton>
                  <FaUser /> {user?.name}
                </ActionButton>
              </UserMenu>
              <ActionButton onClick={handleLogout}>Cerrar Sesión</ActionButton>
            </>
          ) : (
            <>
              <Link to="/login">
                <ActionButton>Iniciar Sesión</ActionButton>
              </Link>
              <Link to="/register">
                <ActionButton>Registrarse</ActionButton>
              </Link>
            </>
          )}
          <Link to="/cart">
            <ActionButton>
              <FaShoppingCart /> Carrito
              {cartItemsCount > 0 && <CartBadge>{cartItemsCount}</CartBadge>}
            </ActionButton>
          </Link>
        </HeaderActions>
      </HeaderTop>
      <NavContainer>
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/">Ofertas</NavLink>
        <NavLink to="/">Categorías</NavLink>
        <NavLink to="/">Nuevos Productos</NavLink>
        <NavLink to="/">Contacto</NavLink>
      </NavContainer>
    </HeaderContainer>
  );
};

export default Header;

