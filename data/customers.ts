import { Customer } from '../types';
import { DEFAULT_STORE } from './stores';

export const CUSTOMERS: Customer[] = [
  {
    id: 'customer-001',
    storeId: DEFAULT_STORE.id,
    name: 'Marina Costa',
    email: 'marina.costa@email.com',
    cpf: '123.456.789-00',
    phone: '(11) 99888-7766',
    createdAt: '2026-03-10T10:30:00.000Z',
  },
  {
    id: 'customer-002',
    storeId: DEFAULT_STORE.id,
    name: 'Juliana Ramos',
    email: 'juliana.ramos@email.com',
    cpf: '987.654.321-00',
    phone: '(11) 97777-6655',
    createdAt: '2026-03-14T16:00:00.000Z',
  },
  {
    id: 'customer-003',
    storeId: DEFAULT_STORE.id,
    name: 'Camila Souza',
    email: 'camila.souza@email.com',
    cpf: '111.222.333-44',
    phone: '(11) 96666-5544',
    createdAt: '2026-03-22T09:15:00.000Z',
  },
  {
    id: 'customer-004',
    storeId: DEFAULT_STORE.id,
    name: 'Fernanda Lima',
    email: 'fernanda.lima@email.com',
    cpf: '555.666.777-88',
    phone: '(11) 95555-4433',
    createdAt: '2026-03-27T14:45:00.000Z',
  },
];
