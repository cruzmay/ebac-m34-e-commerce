import {
  FooterContainer,
  FooterContent,
  FooterSection,
  FooterTitle,
  FooterLink,
  FooterBottom,
  SocialLinks,
} from './Footer.styles';

const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterSection>
          <FooterTitle>Acerca de Nosotros</FooterTitle>
          <FooterLink href="#">Nuestra Historia</FooterLink>
          <FooterLink href="#">Misión y Visión</FooterLink>
          <FooterLink href="#">Trabaja con Nosotros</FooterLink>
          <FooterLink href="#">Prensa</FooterLink>
        </FooterSection>
        <FooterSection>
          <FooterTitle>Ayuda</FooterTitle>
          <FooterLink href="#">Preguntas Frecuentes</FooterLink>
          <FooterLink href="#">Guía de Compras</FooterLink>
          <FooterLink href="#">Política de Devoluciones</FooterLink>
          <FooterLink href="#">Términos y Condiciones</FooterLink>
        </FooterSection>
        <FooterSection>
          <FooterTitle>Contacto</FooterTitle>
          <FooterLink href="#">Soporte al Cliente</FooterLink>
          <FooterLink href="#">Centro de Ayuda</FooterLink>
          <FooterLink href="#">Chat en Vivo</FooterLink>
          <FooterLink href="#">Email: soporte@ecommerce.com</FooterLink>
        </FooterSection>
        <FooterSection>
          <FooterTitle>Síguenos</FooterTitle>
          <SocialLinks>
            <FooterLink href="#">Facebook</FooterLink>
            <FooterLink href="#">Twitter</FooterLink>
            <FooterLink href="#">Instagram</FooterLink>
            <FooterLink href="#">YouTube</FooterLink>
          </SocialLinks>
        </FooterSection>
      </FooterContent>
      <FooterBottom>
        <p>&copy; {new Date().getFullYear()} E-Commerce. Todos los derechos reservados.</p>
      </FooterBottom>
    </FooterContainer>
  );
};

export default Footer;

