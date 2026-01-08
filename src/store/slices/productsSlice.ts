import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Product } from '../../types';
import { mockProducts } from '../../mocks/products';

interface ProductsState {
  products: Product[];
  filteredProducts: Product[];
  selectedCategory: string | null;
  searchTerm: string;
}

const initialState: ProductsState = {
  products: mockProducts,
  filteredProducts: mockProducts,
  selectedCategory: null,
  searchTerm: '',
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setCategory: (state, action: PayloadAction<string | null>) => {
      state.selectedCategory = action.payload;
      state.filteredProducts = state.products.filter(
        (product) => !action.payload || product.category === action.payload
      );
    },
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
      const searchLower = action.payload.toLowerCase();
      state.filteredProducts = state.products.filter(
        (product) =>
          product.name.toLowerCase().includes(searchLower) ||
          product.description.toLowerCase().includes(searchLower) ||
          product.brand.toLowerCase().includes(searchLower)
      );
    },
    clearFilters: (state) => {
      state.selectedCategory = null;
      state.searchTerm = '';
      state.filteredProducts = state.products;
    },
  },
});

export const { setCategory, setSearchTerm, clearFilters } = productsSlice.actions;
export default productsSlice.reducer;

