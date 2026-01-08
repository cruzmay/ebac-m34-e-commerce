import type { User } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'demo@example.com',
    name: 'Usuario Demo',
    password: 'demo123',
    address: {
      street: 'Av. Insurgentes Sur 1647',
      city: 'Ciudad de México',
      state: 'CDMX',
      zipCode: '03920',
      country: 'México',
    },
  },
  {
    id: '2',
    email: 'maria.garcia@example.com',
    name: 'María García',
    password: 'password123',
    address: {
      street: 'Calle Reforma 123',
      city: 'Guadalajara',
      state: 'Jalisco',
      zipCode: '44100',
      country: 'México',
    },
  },
  {
    id: '3',
    email: 'juan.perez@example.com',
    name: 'Juan Pérez',
    password: 'test123',
    address: {
      street: 'Blvd. López Mateos 456',
      city: 'Monterrey',
      state: 'Nuevo León',
      zipCode: '64000',
      country: 'México',
    },
  },
];

