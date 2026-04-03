import { Category } from '../types';
import { DEFAULT_STORE } from './stores';

export const CATEGORIES: Category[] = [
  {
    id: 'cat-rosto',
    storeId: DEFAULT_STORE.id,
    name: 'Rosto',
    description: 'Cuidados diarios, hidratacao e tratamento facial.',
  },
  {
    id: 'cat-perfume',
    storeId: DEFAULT_STORE.id,
    name: 'Perfume',
    description: 'Fragrancias sofisticadas para diferentes ocasioes.',
  },
  {
    id: 'cat-corpo',
    storeId: DEFAULT_STORE.id,
    name: 'Corpo',
    description: 'Hidratacao e autocuidado para o corpo todo.',
  },
];
