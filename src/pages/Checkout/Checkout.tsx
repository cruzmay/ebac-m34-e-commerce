import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../../store';
import { clearCart } from '../../store/slices/cartSlice';
import type { PaymentMethod } from '../../types';
import {
  CheckoutContainer,
  CheckoutTitle,
  CheckoutContent,
  CheckoutForm,
  FormSection,
  SectionTitle,
  FormGroup,
  Label,
  Input,
  Select,
  Row,
  OrderSummary,
  SummaryCard,
  SummaryItem,
  SummaryRow,
  SummaryTotal,
  SubmitButton,
  BackButton,
} from './Checkout.styles';

const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { items, total } = useSelector((state: RootState) => state.cart);
  const { user } = useSelector((state: RootState) => state.auth);

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod['type']>('credit_card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');

  const shipping = total > 100 ? 0 : 15;
  const finalTotal = total + shipping;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    const payment: PaymentMethod = {
      type: paymentMethod,
      cardNumber: paymentMethod.includes('card') ? cardNumber : undefined,
      cardHolder: paymentMethod.includes('card') ? cardHolder : undefined,
      expiryDate: paymentMethod.includes('card') ? expiryDate : undefined,
      cvv: paymentMethod.includes('card') ? cvv : undefined,
    };

    setTimeout(() => {
      dispatch(clearCart());
      navigate('/post-checkout', {
        state: {
          orderId: `ORD-${Date.now()}`,
          total: finalTotal,
          items,
        },
      });
    }, 1000);
  };

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <CheckoutContainer>
      <CheckoutTitle>Checkout</CheckoutTitle>
      <CheckoutContent>
        <CheckoutForm id="checkout-form" onSubmit={handleSubmit}>
          <FormSection>
            <SectionTitle>Dirección de Envío</SectionTitle>
            <FormGroup>
              <Label>Nombre Completo</Label>
              <Input type="text" value={user?.name || ''} readOnly />
            </FormGroup>
            <FormGroup>
              <Label>Dirección</Label>
              <Input
                type="text"
                value={user?.address?.street || ''}
                readOnly
              />
            </FormGroup>
            <Row>
              <FormGroup>
                <Label>Ciudad</Label>
                <Input type="text" value={user?.address?.city || ''} readOnly />
              </FormGroup>
              <FormGroup>
                <Label>Estado</Label>
                <Input type="text" value={user?.address?.state || ''} readOnly />
              </FormGroup>
            </Row>
            <Row>
              <FormGroup>
                <Label>Código Postal</Label>
                <Input
                  type="text"
                  value={user?.address?.zipCode || ''}
                  readOnly
                />
              </FormGroup>
              <FormGroup>
                <Label>País</Label>
                <Input
                  type="text"
                  value={user?.address?.country || ''}
                  readOnly
                />
              </FormGroup>
            </Row>
          </FormSection>

          <FormSection>
            <SectionTitle>Método de Pago</SectionTitle>
            <FormGroup>
              <Label>Tipo de Pago</Label>
              <Select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod['type'])}
              >
                <option value="credit_card">Tarjeta de Crédito</option>
                <option value="debit_card">Tarjeta de Débito</option>
                <option value="paypal">PayPal</option>
                <option value="bank_transfer">Transferencia Bancaria</option>
              </Select>
            </FormGroup>

            {(paymentMethod === 'credit_card' || paymentMethod === 'debit_card') && (
              <>
                <FormGroup>
                  <Label>Número de Tarjeta</Label>
                  <Input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                    required
                  />
                </FormGroup>
                <FormGroup>
                  <Label>Nombre en la Tarjeta</Label>
                  <Input
                    type="text"
                    value={cardHolder}
                    onChange={(e) => setCardHolder(e.target.value)}
                    placeholder="Juan Pérez"
                    required
                  />
                </FormGroup>
                <Row>
                  <FormGroup>
                    <Label>Fecha de Vencimiento</Label>
                    <Input
                      type="text"
                      value={expiryDate}
                      onChange={(e) => setExpiryDate(e.target.value)}
                      placeholder="MM/AA"
                      maxLength={5}
                      required
                    />
                  </FormGroup>
                  <FormGroup>
                    <Label>CVV</Label>
                    <Input
                      type="text"
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value)}
                      placeholder="123"
                      maxLength={3}
                      required
                    />
                  </FormGroup>
                </Row>
              </>
            )}

            {paymentMethod === 'paypal' && (
              <FormGroup>
                <Label>Email de PayPal</Label>
                <Input
                  type="email"
                  placeholder="tu@paypal.com"
                  required
                />
              </FormGroup>
            )}

            {paymentMethod === 'bank_transfer' && (
              <FormGroup>
                <Label>Número de Cuenta</Label>
                <Input
                  type="text"
                  placeholder="1234567890"
                  required
                />
              </FormGroup>
            )}
          </FormSection>

          <BackButton type="button" onClick={() => navigate('/cart')}>
            Volver al Carrito
          </BackButton>
        </CheckoutForm>

        <OrderSummary>
          <SummaryCard>
            <SectionTitle>Resumen del Pedido</SectionTitle>
            {items.map((item) => (
              <SummaryItem key={item.product.id}>
                <div>
                  <strong>{item.product.name}</strong>
                  <div style={{ fontSize: '0.9rem', color: '#666' }}>
                    Cantidad: {item.quantity}
                  </div>
                </div>
                <div>${(item.product.price * item.quantity).toFixed(2)}</div>
              </SummaryItem>
            ))}
            <SummaryRow>
              <span>Subtotal:</span>
              <span>${total.toFixed(2)}</span>
            </SummaryRow>
            <SummaryRow>
              <span>Envío:</span>
              <span>{shipping === 0 ? 'Gratis' : `$${shipping.toFixed(2)}`}</span>
            </SummaryRow>
            <SummaryTotal>
              <span>Total:</span>
              <span>${finalTotal.toFixed(2)}</span>
            </SummaryTotal>
            <SubmitButton type="submit" form="checkout-form">
              Confirmar Pedido
            </SubmitButton>
          </SummaryCard>
        </OrderSummary>
      </CheckoutContent>
    </CheckoutContainer>
  );
};

export default Checkout;

