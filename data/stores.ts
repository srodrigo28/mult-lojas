import { Store } from '../types';

export const STORES: Store[] = [
  {
    id: 'lumina-essence',
    slug: 'lumina-essence',
    name: 'Lumina Essence',
    description: 'Cosmeticos premium e fragrancias exclusivas para elevar sua rotina de beleza.',
    pixKey: '315.146.398-31',
    pixKeyType: 'cpf',
    owner: {
      id: 'owner-lumina',
      name: 'Equipe Lumina Essence',
      phone: '(11) 99999-9999',
      email: 'contato@luminaessence.com.br',
    },
    address: {
      zipCode: '01001-000',
      street: 'Praca da Se',
      number: '100',
      neighborhood: 'Se',
      city: 'Sao Paulo',
      state: 'SP',
    },
    branding: {
      logoText: 'Lumina Essence',
      accentColor: '#b45309',
    },
  },
];

export const DEFAULT_STORE = STORES[0];
