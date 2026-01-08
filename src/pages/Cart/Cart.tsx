import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../../store';
import { removeFromCart, updateQuantity, clearCart } from '../../store/slices/cartSlice';
import {
  CartContainer,
  CartTitle,
  CartContent,
  CartItems,
  CartItem,
  ItemImage,
  ItemInfo,
  ItemName,
  ItemPrice,
  QuantityControls,
  QuantityButton,
  QuantityInput,
  RemoveButton,
  CartSummary,
  SummaryCard,
  SummaryRow,
  SummaryTotal,
  CheckoutButton,
  EmptyCart,
  EmptyCartMessage,
  ContinueShoppingButton,
} from './Cart.styles';

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { items, total } = useSelector((state: RootState) => state.cart);
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  const handleQuantityChange = (productId: string, newQuantity: number) => {
    dispatch(updateQuantity({ productId, quantity: newQuantity }));
  };

  const handleRemove = (productId: string) => {
    dispatch(removeFromCart(productId));
  };

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    navigate('/checkout');
  };

  const shipping = total > 100 ? 0 : 15;
  const finalTotal = total + shipping;

  if (items.length === 0) {
    return (
      <CartContainer>
        <CartTitle>Carrito de Compras</CartTitle>
        <EmptyCart>
          <EmptyCartMessage>Tu carrito está vacío</EmptyCartMessage>
          <ContinueShoppingButton onClick={() => navigate('/')}>
            Continuar Comprando
          </ContinueShoppingButton>
        </EmptyCart>
      </CartContainer>
    );
  }

  return (
    <CartContainer>
      <CartTitle>Carrito de Compras</CartTitle>
      <CartContent>
        <CartItems>
          {items.map((item) => (
            <CartItem key={item.product.id}>
              <ItemImage src={item.product.image} alt={item.product.name} />
              <ItemInfo>
                <ItemName>{item.product.name}</ItemName>
                <ItemPrice>${item.product.price.toFixed(2)}</ItemPrice>
                <QuantityControls>
                  <QuantityButton
                    onClick={() => handleQuantityChange(item.product.id, item.quantity - 1)}
                  >
                    −
                  </QuantityButton>
                  <QuantityInput
                    type="number"
                    value={item.quantity}
                    onChange={(e) =>
                      handleQuantityChange(item.product.id, parseInt(e.target.value) || 1)
                    }
                    min="1"
                  />
                  <QuantityButton
                    onClick={() => handleQuantityChange(item.product.id, item.quantity + 1)}
                  >
                    +
                  </QuantityButton>
                </QuantityControls>
                <RemoveButton onClick={() => handleRemove(item.product.id)}>
                  Eliminar
                </RemoveButton>
              </ItemInfo>
              <ItemPrice>
                ${(item.product.price * item.quantity).toFixed(2)}
              </ItemPrice>
            </CartItem>
          ))}
        </CartItems>
        <CartSummary>
          <SummaryCard>
            <SummaryRow>
              <span>Subtotal:</span>
              <span>${total.toFixed(2)}</span>
            </SummaryRow>
            <SummaryRow>
              <span>Envío:</span>
              <span>
                {shipping === 0 ? 'Gratis' : `$${shipping.toFixed(2)}`}
              </span>
            </SummaryRow>
            {total < 100 && (
              <SummaryRow style={{ fontSize: '0.9rem', color: '#666' }}>
                <span>Gastos $85 más para envío gratis</span>
              </SummaryRow>
            )}
            <SummaryTotal>
              <span>Total:</span>
              <span>${finalTotal.toFixed(2)}</span>
            </SummaryTotal>
            <CheckoutButton onClick={handleCheckout}>
              Proceder al Checkout
            </CheckoutButton>
          </SummaryCard>
        </CartSummary>
      </CartContent>
    </CartContainer>
  );
};

export default Cart;

