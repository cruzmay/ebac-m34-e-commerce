import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../../store';
import { register } from '../../store/slices/authSlice';
import type { Address } from '../../types';
import {
  RegisterContainer,
  RegisterCard,
  RegisterTitle,
  Form,
  FormGroup,
  Label,
  Input,
  SubmitButton,
  LoginLink,
  Row,
} from './Register.styles';

const Register = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'México',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('Las contraseñas no coinciden');
      return;
    }

    const address: Address = {
      street: formData.street,
      city: formData.city,
      state: formData.state,
      zipCode: formData.zipCode,
      country: formData.country,
    };

    dispatch(
      register({
        email: formData.email,
        name: formData.name,
        password: formData.password,
        address,
      })
    );

    navigate('/');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <RegisterContainer>
      <RegisterCard>
        <RegisterTitle>Crear Cuenta</RegisterTitle>
        <Form onSubmit={handleSubmit}>
          <FormGroup>
            <Label htmlFor="name">Nombre Completo</Label>
            <Input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Juan Pérez"
            />
          </FormGroup>
          <FormGroup>
            <Label htmlFor="email">Correo Electrónico</Label>
            <Input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="tu@email.com"
            />
          </FormGroup>
          <Row>
            <FormGroup>
              <Label htmlFor="password">Contraseña</Label>
              <Input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="••••••••"
              />
            </FormGroup>
            <FormGroup>
              <Label htmlFor="confirmPassword">Confirmar Contraseña</Label>
              <Input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                placeholder="••••••••"
              />
            </FormGroup>
          </Row>
          <FormGroup>
            <Label htmlFor="street">Dirección</Label>
            <Input
              type="text"
              id="street"
              name="street"
              value={formData.street}
              onChange={handleChange}
              required
              placeholder="Calle y número"
            />
          </FormGroup>
          <Row>
            <FormGroup>
              <Label htmlFor="city">Ciudad</Label>
              <Input
                type="text"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
                placeholder="Ciudad"
              />
            </FormGroup>
            <FormGroup>
              <Label htmlFor="state">Estado</Label>
              <Input
                type="text"
                id="state"
                name="state"
                value={formData.state}
                onChange={handleChange}
                required
                placeholder="Estado"
              />
            </FormGroup>
          </Row>
          <Row>
            <FormGroup>
              <Label htmlFor="zipCode">Código Postal</Label>
              <Input
                type="text"
                id="zipCode"
                name="zipCode"
                value={formData.zipCode}
                onChange={handleChange}
                required
                placeholder="12345"
              />
            </FormGroup>
            <FormGroup>
              <Label htmlFor="country">País</Label>
              <Input
                type="text"
                id="country"
                name="country"
                value={formData.country}
                onChange={handleChange}
                required
              />
            </FormGroup>
          </Row>
          <SubmitButton type="submit">Registrarse</SubmitButton>
          <LoginLink>
            ¿Ya tienes una cuenta? <Link to="/login">Inicia sesión aquí</Link>
          </LoginLink>
        </Form>
      </RegisterCard>
    </RegisterContainer>
  );
};

export default Register;

