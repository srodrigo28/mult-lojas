import React, { useMemo, useState } from 'react';
import { CATEGORIES } from '../../data/categories';
import { PRODUCTS } from '../../data/products';
import { DEFAULT_STORE } from '../../data/stores';
import { getStoreDashboardData } from '../../lib/admin';
import { Product, Store } from '../../types';
import ProductInventoryAdmin from './ProductInventoryAdmin';
import StoreSettings from './StoreSettings';

type AdminSection = 'dashboard' | 'products' | 'settings';

function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

function formatDate(dateString: string) {
  return new Intl.DateTimeFormat('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(new Date(dateString));
}

function statusLabel(status: string) {
  const labels: Record<string, string> = {
    pending: 'Pendente',
    paid: 'Pago',
    preparing: 'Em preparo',
    shipped: 'Enviado',
    cancelled: 'Cancelado',
    failed: 'Falhou',
    active: 'Ativo',
    draft: 'Rascunho',
    inactive: 'Inativo',
  };

  return labels[status] || status;
}

function statusClasses(status: string) {
  const classes: Record<string, string> = {
    pending: 'bg-amber-100 text-amber-800',
    paid: 'bg-emerald-100 text-emerald-800',
    preparing: 'bg-sky-100 text-sky-800',
    shipped: 'bg-violet-100 text-violet-800',
    cancelled: 'bg-rose-100 text-rose-800',
    failed: 'bg-rose-100 text-rose-800',
    active: 'bg-emerald-100 text-emerald-800',
    draft: 'bg-stone-200 text-stone-700',
    inactive: 'bg-stone-200 text-stone-700',
  };

  return classes[status] || 'bg-stone-100 text-stone-700';
}

function DashboardHome({ store, products }: { store: Store; products: Product[] }) {
  const dashboard = getStoreDashboardData(store, products);

  return (
    <div className="space-y-10">
      <section className="grid gap-6 lg:grid-cols-[1.4fr,0.9fr] items-start">
        <div className="bg-gradient-to-br from-brand-800 via-brand-700 to-stone-900 rounded-3xl p-8 shadow-2xl shadow-black/20 border border-white/10">
          <p className="text-xs uppercase tracking-[0.3em] text-brand-100/80 mb-3">Admin da Loja</p>
          <h1 className="font-serif text-4xl md:text-5xl">{store.name}</h1>
          <p className="mt-4 text-brand-50/85 max-w-2xl leading-7">
            Painel inicial para acompanhar operacao, catalogo, pedidos e estoque da loja. Esta base ja prepara o caminho para multi-lojas,
            dashboard real e monetizacao futura.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm text-brand-50/90">
            <span className="px-4 py-2 rounded-full bg-white/10 border border-white/10">Slug: {store.slug}</span>
            <span className="px-4 py-2 rounded-full bg-white/10 border border-white/10">Responsavel: {store.owner.name}</span>
            <span className="px-4 py-2 rounded-full bg-white/10 border border-white/10">Cidade: {store.address.city}</span>
          </div>
        </div>

        <div className="bg-white text-stone-900 rounded-3xl p-6 border border-stone-200 shadow-xl shadow-black/10">
          <p className="text-xs uppercase tracking-[0.3em] text-stone-400 mb-3">Saude do estoque</p>
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            <div className="rounded-2xl border border-stone-200 bg-stone-50 px-4 py-4">
              <p className="text-sm text-stone-500">Produtos ativos</p>
              <p className="mt-2 text-2xl font-semibold text-stone-900">{dashboard.inventorySummary.activeProducts}</p>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-4">
              <p className="text-sm text-amber-700">Estoque baixo</p>
              <p className="mt-2 text-2xl font-semibold text-amber-900">{dashboard.inventorySummary.lowStockCount}</p>
            </div>
            <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-4">
              <p className="text-sm text-rose-700">Sem estoque</p>
              <p className="mt-2 text-2xl font-semibold text-rose-900">{dashboard.inventorySummary.outOfStockCount}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {dashboard.metrics.map((metric) => (
          <div key={metric.label} className="bg-white text-stone-900 rounded-2xl p-5 border border-stone-200 shadow-lg shadow-black/5">
            <p className="text-sm text-stone-500">{metric.label}</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight">{metric.value}</p>
            <p className="mt-2 text-sm text-stone-500">{metric.helper}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.25fr,0.95fr]">
        <div className="bg-white text-stone-900 rounded-3xl p-6 border border-stone-200 shadow-lg shadow-black/5">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="font-serif text-2xl">Ultimos pedidos</h2>
              <p className="text-sm text-stone-500">Visao operacional da loja com status de pedido e pagamento.</p>
            </div>
          </div>
          <div className="space-y-3">
            {dashboard.recentOrders.map((order) => (
              <div key={order.id} className="grid gap-3 rounded-2xl border border-stone-200 p-4 md:grid-cols-[1fr,auto,auto] md:items-center">
                <div>
                  <p className="font-medium text-stone-900">{order.customerName}</p>
                  <p className="text-sm text-stone-500">{order.id} • {formatDate(order.createdAt)}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusClasses(order.status)}`}>{statusLabel(order.status)}</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusClasses(order.paymentStatus)}`}>Pagamento {statusLabel(order.paymentStatus)}</span>
                </div>
                <p className="font-semibold text-brand-700 text-right">{formatCurrency(order.total)}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white text-stone-900 rounded-3xl p-6 border border-stone-200 shadow-lg shadow-black/5">
            <h2 className="font-serif text-2xl">Produtos com maior saida</h2>
            <div className="mt-5 space-y-4">
              {dashboard.topProducts.map((product, index) => (
                <div key={product.id} className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-10 h-10 rounded-2xl bg-brand-100 text-brand-700 flex items-center justify-center font-semibold">{index + 1}</div>
                    <div className="min-w-0">
                      <p className="font-medium truncate">{product.name}</p>
                      <p className="text-sm text-stone-500">{product.categoryName}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{product.unitsSold} un.</p>
                    <p className="text-sm text-stone-500">{formatCurrency(product.price)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white text-stone-900 rounded-3xl p-6 border border-stone-200 shadow-lg shadow-black/5">
            <h2 className="font-serif text-2xl">Desempenho por categoria</h2>
            <div className="mt-5 space-y-4">
              {dashboard.categoryPerformance.map((category) => (
                <div key={category.id}>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="font-medium text-stone-700">{category.name}</span>
                    <span className="text-stone-500">{category.unitsSold} itens</span>
                  </div>
                  <div className="h-3 bg-stone-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-brand-500 to-brand-700 rounded-full" style={{ width: `${Math.min(100, category.revenue > 0 ? category.revenue / 4 : 6)}%` }} />
                  </div>
                  <p className="mt-2 text-sm text-stone-500">{formatCurrency(category.revenue)} em vendas</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <div className="bg-white text-stone-900 rounded-3xl p-6 border border-amber-200 shadow-lg shadow-black/5">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="font-serif text-2xl">Produtos com estoque baixo</h2>
              <p className="text-sm text-stone-500">Itens que ainda vendem, mas ja exigem reposicao rapida.</p>
            </div>
          </div>
          <div className="space-y-3">
            {dashboard.lowStockProducts.length === 0 ? (
              <div className="rounded-2xl border border-stone-200 bg-stone-50 px-4 py-4 text-sm text-stone-500">Nenhum produto em nivel de alerta no momento.</div>
            ) : (
              dashboard.lowStockProducts.map((product) => (
                <div key={product.id} className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-medium text-stone-900">{product.name}</p>
                      <p className="text-sm text-stone-600">{product.categoryName} • SKU {product.sku}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusClasses(product.status)}`}>{statusLabel(product.status)}</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-sm text-amber-900">
                    <span>Disponivel: {product.stock} un.</span>
                    <span>Minimo recomendado: {product.minStock} un.</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white text-stone-900 rounded-3xl p-6 border border-rose-200 shadow-lg shadow-black/5">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="font-serif text-2xl">Produtos sem estoque</h2>
              <p className="text-sm text-stone-500">Itens que pedem reposicao imediata ou pausa na venda.</p>
            </div>
          </div>
          <div className="space-y-3">
            {dashboard.outOfStockProducts.length === 0 ? (
              <div className="rounded-2xl border border-stone-200 bg-stone-50 px-4 py-4 text-sm text-stone-500">Nenhum produto zerado no momento.</div>
            ) : (
              dashboard.outOfStockProducts.map((product) => (
                <div key={product.id} className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-medium text-stone-900">{product.name}</p>
                      <p className="text-sm text-stone-600">{product.categoryName} • SKU {product.sku}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusClasses(product.status)}`}>{statusLabel(product.status)}</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-sm text-rose-900">
                    <span>Disponivel: {product.stock} un.</span>
                    <span>Minimo recomendado: {product.minStock} un.</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      <section>
        <div className="bg-white text-stone-900 rounded-3xl p-6 border border-stone-200 shadow-lg shadow-black/5">
          <p className="text-xs uppercase tracking-[0.3em] text-stone-400 mb-3">Proximas acoes</p>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {dashboard.lowVisibilityActions.map((action) => (
              <div key={action} className="rounded-2xl border border-stone-200 bg-stone-50 px-4 py-4 text-sm leading-6">{action}</div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default function AdminDashboard() {
  const [section, setSection] = useState<AdminSection>('dashboard');
  const [store, setStore] = useState<Store>(DEFAULT_STORE);
  const [products, setProducts] = useState<Product[]>(() => PRODUCTS.filter((product) => product.storeId === DEFAULT_STORE.id));

  const defaultCategory = useMemo(() => CATEGORIES.find((category) => category.storeId === DEFAULT_STORE.id) || CATEGORIES[0], []);

  const handleSaveProduct = (product: Product) => {
    setProducts((prev) => prev.map((item) => (item.id === product.id ? product : item)));
  };

  const handleDeleteProduct = (productId: number) => {
    setProducts((prev) => prev.filter((product) => product.id !== productId));
  };

  const handleCreateProduct = () => {
    const nextId = products.length > 0 ? Math.max(...products.map((product) => product.id)) + 1 : 1;
    const newProduct: Product = {
      id: nextId,
      storeId: store.id,
      categoryId: defaultCategory.id,
      category: defaultCategory,
      name: `Novo produto ${nextId}`,
      price: 0,
      description: 'Descreva o produto para a equipe comercial e para a vitrine.',
      image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=900',
      images: ['https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=900'],
      benefits: ['Novo beneficio'],
      details: ['Novo detalhe'],
      stock: 0,
      minStock: 5,
      sku: `LUM-NEW-${String(nextId).padStart(3, '0')}`,
      status: 'draft',
    };

    setProducts((prev) => [newProduct, ...prev]);
    setSection('products');
    return newProduct;
  };

  const handleSaveStore = (nextStore: Store) => {
    setStore(nextStore);
  };

  return (
    <div className="min-h-screen bg-stone-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-stone-500">Painel do lojista</p>
            <h1 className="font-serif text-4xl">Operacao da loja</h1>
            <p className="text-sm text-stone-400 mt-2">Cada loja precisa do seu proprio dashboard, estoque e configuracoes isoladas por contexto.</p>
          </div>
          <div className="flex flex-wrap gap-2 rounded-full bg-white/5 p-1 border border-white/10">
            <button onClick={() => setSection('dashboard')} className={`px-4 py-2 rounded-full text-sm font-medium transition ${section === 'dashboard' ? 'bg-white text-stone-900' : 'text-stone-300 hover:text-white'}`}>Dashboard</button>
            <button onClick={() => setSection('products')} className={`px-4 py-2 rounded-full text-sm font-medium transition ${section === 'products' ? 'bg-white text-stone-900' : 'text-stone-300 hover:text-white'}`}>Produtos</button>
            <button onClick={() => setSection('settings')} className={`px-4 py-2 rounded-full text-sm font-medium transition ${section === 'settings' ? 'bg-white text-stone-900' : 'text-stone-300 hover:text-white'}`}>Configuracoes</button>
          </div>
        </div>

        {section === 'dashboard' && <DashboardHome store={store} products={products} />}
        {section === 'products' && <ProductInventoryAdmin products={products} onSaveProduct={handleSaveProduct} onDeleteProduct={handleDeleteProduct} onCreateProduct={handleCreateProduct} />}
        {section === 'settings' && <StoreSettings store={store} onSaveStore={handleSaveStore} />}
      </div>
    </div>
  );
}
