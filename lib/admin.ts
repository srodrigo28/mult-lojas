import { CATEGORIES } from '../data/categories';
import { CUSTOMERS } from '../data/customers';
import { ORDERS } from '../data/orders';
import { PRODUCTS } from '../data/products';
import { Order, Product, Store } from '../types';

export interface DashboardMetric {
  label: string;
  value: string;
  helper: string;
}

export interface DashboardOrderItem {
  id: string;
  customerName: string;
  status: Order['status'];
  paymentStatus: Order['paymentStatus'];
  total: number;
  createdAt: string;
}

export interface DashboardProductItem {
  id: number;
  name: string;
  categoryName: string;
  price: number;
  unitsSold: number;
}

export interface DashboardInventoryItem {
  id: number;
  name: string;
  sku: string;
  categoryName: string;
  stock: number;
  minStock: number;
  status: Product['status'];
}

export interface DashboardCategoryPerformance {
  id: string;
  name: string;
  unitsSold: number;
  revenue: number;
}

export interface StoreDashboardData {
  metrics: DashboardMetric[];
  recentOrders: DashboardOrderItem[];
  topProducts: DashboardProductItem[];
  categoryPerformance: DashboardCategoryPerformance[];
  lowVisibilityActions: string[];
  lowStockProducts: DashboardInventoryItem[];
  outOfStockProducts: DashboardInventoryItem[];
  inventorySummary: {
    activeProducts: number;
    lowStockCount: number;
    outOfStockCount: number;
    totalUnitsInStock: number;
  };
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

function isCurrentMonth(date: Date) {
  const now = new Date();
  return date.getUTCFullYear() === now.getUTCFullYear() && date.getUTCMonth() === now.getUTCMonth();
}

function mapInventoryItem(product: Product): DashboardInventoryItem {
  return {
    id: product.id,
    name: product.name,
    sku: product.sku,
    categoryName: product.category.name,
    stock: product.stock,
    minStock: product.minStock,
    status: product.status,
  };
}

export function getStoreDashboardData(store: Store, productsOverride?: Product[]): StoreDashboardData {
  const products = (productsOverride || PRODUCTS).filter((product) => product.storeId === store.id);
  const categories = CATEGORIES.filter((category) => category.storeId === store.id);
  const customers = CUSTOMERS.filter((customer) => customer.storeId === store.id);
  const orders = ORDERS.filter((order) => order.storeId === store.id);

  const paidOrders = orders.filter((order) => order.paymentStatus === 'paid');
  const pendingOrders = orders.filter((order) => order.paymentStatus === 'pending');
  const totalRevenue = paidOrders.reduce((sum, order) => sum + order.total, 0);
  const monthlyRevenue = paidOrders
    .filter((order) => isCurrentMonth(new Date(order.createdAt)))
    .reduce((sum, order) => sum + order.total, 0);
  const averageTicket = paidOrders.length > 0 ? totalRevenue / paidOrders.length : 0;

  const activeProducts = products.filter((product) => product.status === 'active');
  const lowStockProducts = activeProducts.filter((product) => product.stock > 0 && product.stock <= product.minStock);
  const outOfStockProducts = activeProducts.filter((product) => product.stock <= 0);
  const totalUnitsInStock = activeProducts.reduce((sum, product) => sum + product.stock, 0);

  const productSalesMap = new Map<number, number>();
  const categorySalesMap = new Map<string, { unitsSold: number; revenue: number }>();

  paidOrders.forEach((order) => {
    order.items.forEach((item) => {
      productSalesMap.set(item.productId, (productSalesMap.get(item.productId) || 0) + item.quantity);

      const currentCategory = categorySalesMap.get(item.categoryNameSnapshot) || { unitsSold: 0, revenue: 0 };
      categorySalesMap.set(item.categoryNameSnapshot, {
        unitsSold: currentCategory.unitsSold + item.quantity,
        revenue: currentCategory.revenue + item.total,
      });
    });
  });

  const topProducts = products
    .map((product) => ({
      id: product.id,
      name: product.name,
      categoryName: product.category.name,
      price: product.price,
      unitsSold: productSalesMap.get(product.id) || 0,
    }))
    .sort((left, right) => right.unitsSold - left.unitsSold)
    .slice(0, 4);

  const categoryPerformance = categories
    .map((category) => {
      const summary = categorySalesMap.get(category.name) || { unitsSold: 0, revenue: 0 };
      return {
        id: category.id,
        name: category.name,
        unitsSold: summary.unitsSold,
        revenue: summary.revenue,
      };
    })
    .sort((left, right) => right.revenue - left.revenue);

  return {
    metrics: [
      {
        label: 'Produtos cadastrados',
        value: String(products.length),
        helper: `${categories.length} categorias ativas no catalogo`,
      },
      {
        label: 'Pedidos realizados',
        value: String(orders.length),
        helper: `${pendingOrders.length} aguardando pagamento`,
      },
      {
        label: 'Faturamento total',
        value: formatCurrency(totalRevenue),
        helper: `${formatCurrency(monthlyRevenue)} no mes atual`,
      },
      {
        label: 'Ticket medio',
        value: formatCurrency(averageTicket),
        helper: `${customers.length} clientes cadastrados`,
      },
      {
        label: 'Estoque total',
        value: `${totalUnitsInStock} un.`,
        helper: `${activeProducts.length} produtos ativos`,
      },
      {
        label: 'Alerta de estoque',
        value: String(lowStockProducts.length + outOfStockProducts.length),
        helper: `${outOfStockProducts.length} produtos zerados`,
      },
    ],
    recentOrders: orders
      .slice()
      .sort((left, right) => new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime())
      .slice(0, 5)
      .map((order) => ({
        id: order.id,
        customerName: order.customerNameSnapshot,
        status: order.status,
        paymentStatus: order.paymentStatus,
        total: order.total,
        createdAt: order.createdAt,
      })),
    topProducts,
    categoryPerformance,
    lowVisibilityActions: [
      'Criar o formulario de configuracoes da loja com ViaCEP e chave Pix.',
      'Permitir ajuste manual de estoque por produto no painel.',
      'Baixar estoque automaticamente quando um pedido for pago.',
      'Preparar o painel master para ativar e bloquear lojas.',
    ],
    lowStockProducts: lowStockProducts.map(mapInventoryItem),
    outOfStockProducts: outOfStockProducts.map(mapInventoryItem),
    inventorySummary: {
      activeProducts: activeProducts.length,
      lowStockCount: lowStockProducts.length,
      outOfStockCount: outOfStockProducts.length,
      totalUnitsInStock,
    },
  };
}
