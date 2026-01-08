import { useEffect } from 'react';
import { FaStar } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../../store';
import { addToCart } from '../../store/slices/cartSlice';
import { setCategory } from '../../store/slices/productsSlice';
import {
  HomeContainer,
  Banner,
  BannerContent,
  BannerTitle,
  BannerSubtitle,
  CategoriesSection,
  CategoryButton,
  ProductsSection,
  ProductsGrid,
  ProductCard,
  ProductImage,
  ProductInfo,
  ProductName,
  ProductBrand,
  ProductDescription,
  ProductPrice,
  OriginalPrice,
  ProductRating,
  AddToCartButton,
  SectionTitle,
} from './Home.styles';

const Home = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { filteredProducts } = useSelector((state: RootState) => state.products);
  const categories = ['Todos', 'Calzado', 'Electrónica', 'Audio', 'Computadoras', 'Wearables', 'Tablets', 'Fotografía', 'Televisores', 'Gaming'];

  useEffect(() => {
    dispatch(setCategory(null));
  }, [dispatch]);

  const handleCategoryClick = (category: string) => {
    if (category === 'Todos') {
      dispatch(setCategory(null));
    } else {
      dispatch(setCategory(category));
    }
  };

  const handleAddToCart = (productId: string) => {
    const product = filteredProducts.find((p) => p.id === productId);
    if (product) {
      dispatch(addToCart(product));
    }
  };

  return (
    <HomeContainer>
      <Banner>
        <BannerContent>
          <BannerTitle>Bienvenido a Nuestra Tienda</BannerTitle>
          <BannerSubtitle>
            Descubre los mejores productos con ofertas exclusivas y envío gratis
          </BannerSubtitle>
        </BannerContent>
      </Banner>

      <CategoriesSection>
        {categories.map((category) => (
          <CategoryButton
            key={category}
            onClick={() => handleCategoryClick(category)}
          >
            {category}
          </CategoryButton>
        ))}
      </CategoriesSection>

      <ProductsSection>
        <SectionTitle>Productos Destacados</SectionTitle>
        <ProductsGrid>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id}>
              <ProductImage src={product.image} alt={product.name} />
              <ProductInfo>
                <ProductBrand>{product.brand}</ProductBrand>
                <ProductName>{product.name}</ProductName>
                <ProductDescription>{product.description}</ProductDescription>
                <ProductRating>
                  <FaStar /> {product.rating} ({product.reviews} reseñas)
                </ProductRating>
                <ProductPrice>
                  ${product.price.toFixed(2)}
                  {product.originalPrice && (
                    <OriginalPrice>${product.originalPrice.toFixed(2)}</OriginalPrice>
                  )}
                </ProductPrice>
                <AddToCartButton onClick={() => handleAddToCart(product.id)}>
                  Agregar al Carrito
                </AddToCartButton>
              </ProductInfo>
            </ProductCard>
          ))}
        </ProductsGrid>
      </ProductsSection>
    </HomeContainer>
  );
};

export default Home;

