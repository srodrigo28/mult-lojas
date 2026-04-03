import { Order } from '../types';
import { PRODUCTS } from './products';
import { DEFAULT_STORE } from './stores';

const serum = PRODUCTS.find((product) => product.id === 3);
const perfume = PRODUCTS.find((product) => product.id === 4);
const bruma = PRODUCTS.find((product) => product.id === 5);
const bodyLotion = PRODUCTS.find((product) => product.id === 6);

if (!serum || !perfume || !bruma || !bodyLotion) {
  throw new Error('Order mocks require the main catalog to be configured.');
}

export const ORDERS: Order[] = [
  {
    id: 'order-1001',
    storeId: DEFAULT_STORE.id,
    customerId: 'customer-001',
    customerNameSnapshot: 'Marina Costa',
    status: 'paid',
    paymentStatus: 'paid',
    subtotal: serum.price + bruma.price,
    discount: 0,
    total: serum.price + bruma.price,
    createdAt: '2026-04-01T14:25:00.000Z',
    items: [
      {
        id: 'order-item-1',
        productId: serum.id,
        productNameSnapshot: serum.name,
        categoryNameSnapshot: serum.category.name,
        unitPrice: serum.price,
        quantity: 1,
        total: serum.price,
      },
      {
        id: 'order-item-2',
        productId: bruma.id,
        productNameSnapshot: bruma.name,
        categoryNameSnapshot: bruma.category.name,
        unitPrice: bruma.price,
        quantity: 1,
        total: bruma.price,
      },
    ],
  },
  {
    id: 'order-1002',
    storeId: DEFAULT_STORE.id,
    customerId: 'customer-002',
    customerNameSnapshot: 'Juliana Ramos',
    status: 'pending',
    paymentStatus: 'pending',
    subtotal: perfume.price,
    discount: 10,
    total: perfume.price - 10,
    createdAt: '2026-04-02T09:10:00.000Z',
    items: [
      {
        id: 'order-item-3',
        productId: perfume.id,
        productNameSnapshot: perfume.name,
        categoryNameSnapshot: perfume.category.name,
        unitPrice: perfume.price,
        quantity: 1,
        total: perfume.price,
      },
    ],
  },
  {
    id: 'order-1003',
    storeId: DEFAULT_STORE.id,
    customerId: 'customer-003',
    customerNameSnapshot: 'Camila Souza',
    status: 'preparing',
    paymentStatus: 'paid',
    subtotal: bodyLotion.price * 2,
    discount: 0,
    total: bodyLotion.price * 2,
    createdAt: '2026-03-31T18:40:00.000Z',
    items: [
      {
        id: 'order-item-4',
        productId: bodyLotion.id,
        productNameSnapshot: bodyLotion.name,
        categoryNameSnapshot: bodyLotion.category.name,
        unitPrice: bodyLotion.price,
        quantity: 2,
        total: bodyLotion.price * 2,
      },
    ],
  },
  {
    id: 'order-1004',
    storeId: DEFAULT_STORE.id,
    customerId: 'customer-004',
    customerNameSnapshot: 'Fernanda Lima',
    status: 'shipped',
    paymentStatus: 'paid',
    subtotal: perfume.price + serum.price,
    discount: 20,
    total: perfume.price + serum.price - 20,
    createdAt: '2026-03-29T11:55:00.000Z',
    items: [
      {
        id: 'order-item-5',
        productId: perfume.id,
        productNameSnapshot: perfume.name,
        categoryNameSnapshot: perfume.category.name,
        unitPrice: perfume.price,
        quantity: 1,
        total: perfume.price,
      },
      {
        id: 'order-item-6',
        productId: serum.id,
        productNameSnapshot: serum.name,
        categoryNameSnapshot: serum.category.name,
        unitPrice: serum.price,
        quantity: 1,
        total: serum.price,
      },
    ],
  },
];
