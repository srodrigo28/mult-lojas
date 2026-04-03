export interface StoreOwner {
  id: string;
  name: string;
  phone: string;
  email: string;
}

export interface Address {
  zipCode: string;
  street: string;
  number: string;
  neighborhood: string;
  city: string;
  state: string;
  complement?: string;
}

export type PixKeyType = 'cpf' | 'cnpj' | 'email' | 'phone' | 'random';

export interface Store {
  id: string;
  slug: string;
  name: string;
  description: string;
  pixKey: string;
  pixKeyType: PixKeyType;
  owner: StoreOwner;
  address: Address;
  branding: {
    logoText: string;
    accentColor: string;
  };
}

export interface Category {
  id: string;
  storeId: string;
  name: string;
  description: string;
}

export type ProductStatus = 'active' | 'draft' | 'inactive';

export interface Product {
  id: number;
  storeId: string;
  categoryId: string;
  category: Category;
  name: string;
  price: number;
  description: string;
  image: string;
  images: string[];
  benefits: string[];
  details?: string[];
  stock: number;
  minStock: number;
  sku: string;
  status: ProductStatus;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Customer {
  id: string;
  storeId: string;
  name: string;
  email: string;
  cpf: string;
  phone: string;
  createdAt: string;
}

export type OrderStatus = 'pending' | 'paid' | 'preparing' | 'shipped' | 'cancelled';

export interface OrderItem {
  id: string;
  productId: number;
  productNameSnapshot: string;
  categoryNameSnapshot: string;
  unitPrice: number;
  quantity: number;
  total: number;
}

export interface Order {
  id: string;
  storeId: string;
  customerId: string;
  customerNameSnapshot: string;
  status: OrderStatus;
  paymentStatus: 'pending' | 'paid' | 'failed';
  subtotal: number;
  discount: number;
  total: number;
  createdAt: string;
  items: OrderItem[];
}

export interface OrderCustomer {
  name: string;
  email: string;
  cpf: string;
  phone?: string;
}
