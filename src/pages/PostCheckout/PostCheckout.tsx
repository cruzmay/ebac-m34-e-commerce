import { useLocation, useNavigate, Link } from 'react-router-dom';
import { FaCheckCircle } from 'react-icons/fa';
import type { CartItem } from '../../types';
import {
  PostCheckoutContainer,
  SuccessCard,
  SuccessIcon,
  SuccessTitle,
  SuccessMessage,
  OrderDetails,
  OrderInfo,
  OrderItem,
  OrderItemImage,
  OrderItemInfo,
  OrderSummary,
  SummaryRow,
  SummaryTotal,
  ActionButtons,
  HomeButton,
  TrackOrderButton,
} from './PostCheckout.styles';

interface LocationState {
  orderId: string;
  total: number;
  items: CartItem[];
}

const PostCheckout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as LocationState;

  if (!state) {
    navigate('/');
    return null;
  }

  const { orderId, total, items } = state;

  return (
    <PostCheckoutContainer>
      <SuccessCard>
        <SuccessIcon>
          <FaCheckCircle />
        </SuccessIcon>
        <SuccessTitle>¡Pedido Confirmado!</SuccessTitle>
        <SuccessMessage>
          Gracias por tu compra. Tu pedido ha sido procesado exitosamente.
        </SuccessMessage>

        <OrderDetails>
          <OrderInfo>
            <strong>Número de Pedido:</strong> {orderId}
          </OrderInfo>
          <OrderInfo>
            <strong>Fecha:</strong> {new Date().toLocaleDateString('es-MX', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </OrderInfo>
        </OrderDetails>

        <OrderSummary>
          <h3>Resumen del Pedido</h3>
          {items.map((item) => (
            <OrderItem key={item.product.id}>
              <OrderItemImage src={item.product.image} alt={item.product.name} />
              <OrderItemInfo>
                <strong>{item.product.name}</strong>
                <div style={{ fontSize: '0.9rem', color: '#666' }}>
                  Cantidad: {item.quantity} × ${item.product.price.toFixed(2)}
                </div>
              </OrderItemInfo>
              <div style={{ fontWeight: 'bold', color: '#667eea' }}>
                ${(item.product.price * item.quantity).toFixed(2)}
              </div>
            </OrderItem>
          ))}
          <SummaryRow>
            <span>Subtotal:</span>
            <span>${(total - (total > 100 ? 0 : 15)).toFixed(2)}</span>
          </SummaryRow>
          <SummaryRow>
            <span>Envío:</span>
            <span>{total > 100 ? 'Gratis' : '$15.00'}</span>
          </SummaryRow>
          <SummaryTotal>
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </SummaryTotal>
        </OrderSummary>

        <SuccessMessage style={{ marginTop: '2rem', padding: '1rem', background: '#e8f5e9', borderRadius: '8px' }}>
          <strong>Próximos Pasos:</strong>
          <ul style={{ marginTop: '0.5rem', paddingLeft: '1.5rem' }}>
            <li>Recibirás un email de confirmación en breve</li>
            <li>Tu pedido será procesado y enviado en 1-2 días hábiles</li>
            <li>Te notificaremos cuando tu pedido esté en camino</li>
          </ul>
        </SuccessMessage>

        <ActionButtons>
          <HomeButton to="/">Continuar Comprando</HomeButton>
          <TrackOrderButton onClick={() => alert('Funcionalidad de seguimiento próximamente')}>
            Rastrear Pedido
          </TrackOrderButton>
        </ActionButtons>
      </SuccessCard>
    </PostCheckoutContainer>
  );
};

export default PostCheckout;

