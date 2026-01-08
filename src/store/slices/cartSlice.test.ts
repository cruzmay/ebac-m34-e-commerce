import cartReducer, { addToCart, removeFromCart, updateQuantity, clearCart } from './cartSlice';
import type { Product } from '../../types';

const mockProduct: Product = {
  id: '1',
  name: 'Test Product',
  description: 'Test Description',
  price: 29.99,
  image: 'test.jpg',
  category: 'Test',
  brand: 'Test Brand',
  rating: 4.5,
  reviews: 100,
  stock: 10,
};

describe('cartSlice', () => {
  it('should add product to cart', () => {
    const initialState = { items: [], total: 0 };
    const action = addToCart(mockProduct);
    const state = cartReducer(initialState, action);

    expect(state.items).toHaveLength(1);
    expect(state.items[0].product).toEqual(mockProduct);
    expect(state.items[0].quantity).toBe(1);
    expect(state.total).toBe(29.99);
  });

  it('should increase quantity when adding same product again', () => {
    const initialState = {
      items: [{ product: mockProduct, quantity: 1 }],
      total: 29.99,
    };
    const action = addToCart(mockProduct);
    const state = cartReducer(initialState, action);

    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(2);
    expect(state.total).toBe(59.98);
  });

  it('should remove product from cart', () => {
    const initialState = {
      items: [{ product: mockProduct, quantity: 1 }],
      total: 29.99,
    };
    const action = removeFromCart('1');
    const state = cartReducer(initialState, action);

    expect(state.items).toHaveLength(0);
    expect(state.total).toBe(0);
  });

  it('should update product quantity', () => {
    const initialState = {
      items: [{ product: mockProduct, quantity: 1 }],
      total: 29.99,
    };
    const action = updateQuantity({ productId: '1', quantity: 5 });
    const state = cartReducer(initialState, action);

    expect(state.items[0].quantity).toBe(5);
    expect(state.total).toBe(149.95);
  });

  it('should remove product when quantity is set to 0', () => {
    const initialState = {
      items: [{ product: mockProduct, quantity: 1 }],
      total: 29.99,
    };
    const action = updateQuantity({ productId: '1', quantity: 0 });
    const state = cartReducer(initialState, action);

    expect(state.items).toHaveLength(0);
    expect(state.total).toBe(0);
  });

  it('should clear cart', () => {
    const initialState = {
      items: [
        { product: mockProduct, quantity: 2 },
        { product: { ...mockProduct, id: '2' }, quantity: 1 },
      ],
      total: 89.97,
    };
    const action = clearCart();
    const state = cartReducer(initialState, action);

    expect(state.items).toHaveLength(0);
    expect(state.total).toBe(0);
  });
});

