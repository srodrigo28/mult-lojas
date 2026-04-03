import React, { useEffect, useState } from 'react';
import ConfirmDialog from './ConfirmDialog';
import ToastMessage from './ToastMessage';
import { DEFAULT_STORE } from '../../data/stores';
import { Product, ProductStatus } from '../../types';

interface ProductInventoryAdminProps {
  products: Product[];
  onSaveProduct: (product: Product) => void;
  onDeleteProduct: (productId: number) => void;
  onCreateProduct: () => Product;
}

interface ProductFormState {
  id: number;
  name: string;
  categoryName: string;
  sku: string;
  price: string;
  stock: string;
  minStock: string;
  status: ProductStatus;
  description: string;
  benefits: string;
  details: string;
  images: string[];
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

function statusLabel(status: string) {
  const labels: Record<string, string> = {
    active: 'Ativo',
    draft: 'Rascunho',
    inactive: 'Inativo',
  };

  return labels[status] || status;
}

function stockTone(stock: number, minStock: number) {
  if (stock <= 0) return 'text-rose-700 bg-rose-50 border-rose-200';
  if (stock <= minStock) return 'text-amber-700 bg-amber-50 border-amber-200';
  return 'text-emerald-700 bg-emerald-50 border-emerald-200';
}

function createFormState(product: Product): ProductFormState {
  return {
    id: product.id,
    name: product.name,
    categoryName: product.category.name,
    sku: product.sku,
    price: String(product.price),
    stock: String(product.stock),
    minStock: String(product.minStock),
    status: product.status,
    description: product.description,
    benefits: product.benefits.join('\n'),
    details: (product.details || []).join('\n'),
    images: [...product.images],
  };
}

export default function ProductInventoryAdmin({ products, onSaveProduct, onDeleteProduct, onCreateProduct }: ProductInventoryAdminProps) {
  const [selectedProductId, setSelectedProductId] = useState<number>(products[0]?.id || 0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

  const selectedProduct = products.find((product) => product.id === selectedProductId) || products[0];
  const [form, setForm] = useState<ProductFormState>(selectedProduct ? createFormState(selectedProduct) : {
    id: 0,
    name: '',
    categoryName: '',
    sku: '',
    price: '0',
    stock: '0',
    minStock: '0',
    status: 'draft',
    description: '',
    benefits: '',
    details: '',
    images: [''],
  });

  useEffect(() => {
    if (selectedProduct) {
      setForm(createFormState(selectedProduct));
    }
  }, [selectedProductId, selectedProduct]);

  useEffect(() => {
    if (!products.some((product) => product.id === selectedProductId) && products[0]) {
      setSelectedProductId(products[0].id);
    }
  }, [products, selectedProductId]);

  const activeCount = products.filter((product) => product.status === 'active').length;
  const lowStockCount = products.filter((product) => product.stock > 0 && product.stock <= product.minStock).length;
  const outOfStockCount = products.filter((product) => product.stock <= 0).length;

  const updateImage = (index: number, value: string) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.map((image, imageIndex) => (imageIndex === index ? value : image)),
    }));
  };

  const addImageField = () => {
    setForm((prev) => {
      if (prev.images.length >= 5) return prev;
      return { ...prev, images: [...prev.images, ''] };
    });
  };

  const removeImageField = (index: number) => {
    setForm((prev) => {
      if (prev.images.length <= 1) return prev;
      return { ...prev, images: prev.images.filter((_, imageIndex) => imageIndex !== index) };
    });
  };

  const handleSave = () => {
    if (!selectedProduct) return;

    const cleanImages = form.images.map((image) => image.trim()).filter(Boolean).slice(0, 5);
    if (cleanImages.length === 0) {
      setToastMessage('Adicione pelo menos 1 imagem para salvar o produto.');
      return;
    }

    onSaveProduct({
      ...selectedProduct,
      name: form.name,
      sku: form.sku,
      price: Number(form.price),
      stock: Number(form.stock),
      minStock: Number(form.minStock),
      status: form.status,
      description: form.description,
      benefits: form.benefits.split('\n').map((value) => value.trim()).filter(Boolean),
      details: form.details.split('\n').map((value) => value.trim()).filter(Boolean),
      image: cleanImages[0],
      images: cleanImages,
    });
    setToastMessage('Produto atualizado com sucesso.');
  };

  const handleDelete = () => {
    if (confirmDeleteId == null) return;
    onDeleteProduct(confirmDeleteId);
    setConfirmDeleteId(null);
    setToastMessage('Produto removido com sucesso.');
  };

  const handleCreate = () => {
    const product = onCreateProduct();
    setSelectedProductId(product.id);
    setToastMessage('Novo produto criado. Preencha os detalhes e salve quando terminar.');
  };

  return (
    <div className="space-y-6">
      <ToastMessage message={toastMessage} tone={toastMessage?.includes('sucesso') ? 'success' : 'info'} onClose={() => setToastMessage(null)} />

      <section className="bg-white text-stone-900 rounded-3xl p-6 border border-stone-200 shadow-lg shadow-black/5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-stone-400 mb-2">Produtos da loja</p>
            <h2 className="font-serif text-3xl">Gestao de catalogo e estoque</h2>
            <p className="text-sm text-stone-500 mt-2 max-w-2xl">
              Agora o produto tem detalhes, galeria com 1 a 5 imagens e acoes administrativas com confirmacao para revisar o trabalho com seguranca.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button className="px-4 py-2 rounded-full bg-white border border-stone-300 text-stone-700 text-sm font-medium hover:border-stone-400 transition">
              Exportar lista
            </button>
            <button onClick={handleCreate} className="px-4 py-2 rounded-full bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 transition">
              Novo produto
            </button>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="bg-white text-stone-900 rounded-2xl p-5 border border-stone-200 shadow-lg shadow-black/5">
          <p className="text-sm text-stone-500">Produtos ativos</p>
          <p className="mt-2 text-3xl font-semibold">{activeCount}</p>
        </div>
        <div className="bg-white text-stone-900 rounded-2xl p-5 border border-amber-200 shadow-lg shadow-black/5">
          <p className="text-sm text-amber-700">Reposicao proxima</p>
          <p className="mt-2 text-3xl font-semibold text-amber-900">{lowStockCount}</p>
        </div>
        <div className="bg-white text-stone-900 rounded-2xl p-5 border border-rose-200 shadow-lg shadow-black/5">
          <p className="text-sm text-rose-700">Produtos zerados</p>
          <p className="mt-2 text-3xl font-semibold text-rose-900">{outOfStockCount}</p>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.95fr,1.25fr] items-start">
        <div className="bg-white text-stone-900 rounded-3xl border border-stone-200 shadow-lg shadow-black/5 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-stone-50 text-stone-500">
                <tr>
                  <th className="text-left px-6 py-4 font-medium">Produto</th>
                  <th className="text-left px-6 py-4 font-medium">Estoque</th>
                  <th className="text-left px-6 py-4 font-medium">Acoes</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className={`border-t border-stone-200 align-top ${selectedProductId === product.id ? 'bg-brand-50/60' : ''}`}>
                    <td className="px-6 py-4">
                      <button onClick={() => setSelectedProductId(product.id)} className="text-left">
                        <p className="font-medium text-stone-900">{product.name}</p>
                        <p className="text-stone-500 mt-1">{product.category.name} • {statusLabel(product.status)}</p>
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <div className={`inline-flex flex-col rounded-2xl border px-3 py-2 ${stockTone(product.stock, product.minStock)}`}>
                        <span className="font-semibold">{product.stock} un.</span>
                        <span className="text-xs">Minimo {product.minStock}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-2">
                        <button onClick={() => setSelectedProductId(product.id)} className="px-3 py-2 rounded-full border border-stone-300 text-stone-700 text-xs font-medium hover:border-stone-400 transition">
                          Editar
                        </button>
                        <button onClick={() => setConfirmDeleteId(product.id)} className="px-3 py-2 rounded-full border border-rose-300 text-rose-700 text-xs font-medium hover:border-rose-500 transition">
                          Apagar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {selectedProduct ? (
          <div className="bg-white text-stone-900 rounded-3xl p-6 border border-stone-200 shadow-lg shadow-black/5 space-y-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-stone-400 mb-2">Detalhes do produto</p>
                <h3 className="font-serif text-3xl">{selectedProduct.name}</h3>
                <p className="text-sm text-stone-500 mt-2">Edite dados, status, estoque e galeria de imagens sem sair do painel.</p>
              </div>
              <div className="flex gap-3">
                <button onClick={handleSave} className="px-4 py-2 rounded-full bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 transition">
                  Salvar produto
                </button>
                <button onClick={() => setConfirmDeleteId(selectedProduct.id)} className="px-4 py-2 rounded-full border border-rose-300 text-rose-700 text-sm font-medium hover:border-rose-500 transition">
                  Excluir
                </button>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="block">
                <span className="text-sm text-stone-600">Nome do produto</span>
                <input value={form.name} onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))} className="mt-2 w-full rounded-2xl border border-stone-300 px-4 py-3" />
              </label>
              <label className="block">
                <span className="text-sm text-stone-600">Categoria</span>
                <input value={form.categoryName} readOnly className="mt-2 w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-stone-500" />
              </label>
              <label className="block">
                <span className="text-sm text-stone-600">SKU</span>
                <input value={form.sku} onChange={(e) => setForm((prev) => ({ ...prev, sku: e.target.value }))} className="mt-2 w-full rounded-2xl border border-stone-300 px-4 py-3" />
              </label>
              <label className="block">
                <span className="text-sm text-stone-600">Status</span>
                <select value={form.status} onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value as ProductStatus }))} className="mt-2 w-full rounded-2xl border border-stone-300 px-4 py-3">
                  <option value="active">Ativo</option>
                  <option value="draft">Rascunho</option>
                  <option value="inactive">Inativo</option>
                </select>
              </label>
              <label className="block">
                <span className="text-sm text-stone-600">Preco</span>
                <input value={form.price} onChange={(e) => setForm((prev) => ({ ...prev, price: e.target.value }))} className="mt-2 w-full rounded-2xl border border-stone-300 px-4 py-3" />
              </label>
              <label className="block">
                <span className="text-sm text-stone-600">Estoque atual</span>
                <input value={form.stock} onChange={(e) => setForm((prev) => ({ ...prev, stock: e.target.value }))} className="mt-2 w-full rounded-2xl border border-stone-300 px-4 py-3" />
              </label>
              <label className="block">
                <span className="text-sm text-stone-600">Estoque minimo</span>
                <input value={form.minStock} onChange={(e) => setForm((prev) => ({ ...prev, minStock: e.target.value }))} className="mt-2 w-full rounded-2xl border border-stone-300 px-4 py-3" />
              </label>
              <div className="rounded-2xl border border-stone-200 bg-stone-50 px-4 py-4">
                <p className="text-sm text-stone-500">Preco atual</p>
                <p className="mt-2 text-2xl font-semibold text-stone-900">{formatCurrency(Number(form.price || 0))}</p>
              </div>
            </div>

            <label className="block">
              <span className="text-sm text-stone-600">Descricao</span>
              <textarea value={form.description} onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))} rows={4} className="mt-2 w-full rounded-2xl border border-stone-300 px-4 py-3" />
            </label>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="block">
                <span className="text-sm text-stone-600">Beneficios</span>
                <textarea value={form.benefits} onChange={(e) => setForm((prev) => ({ ...prev, benefits: e.target.value }))} rows={5} className="mt-2 w-full rounded-2xl border border-stone-300 px-4 py-3" />
                <span className="mt-2 block text-xs text-stone-400">Um item por linha.</span>
              </label>
              <label className="block">
                <span className="text-sm text-stone-600">Detalhes do produto</span>
                <textarea value={form.details} onChange={(e) => setForm((prev) => ({ ...prev, details: e.target.value }))} rows={5} className="mt-2 w-full rounded-2xl border border-stone-300 px-4 py-3" />
                <span className="mt-2 block text-xs text-stone-400">Um detalhe por linha.</span>
              </label>
            </div>

            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <div>
                  <span className="text-sm text-stone-600">Imagens do produto</span>
                  <p className="text-xs text-stone-400 mt-1">Cadastre de 1 a 5 imagens. A primeira vira a principal na vitrine.</p>
                </div>
                <button onClick={addImageField} disabled={form.images.length >= 5} className="px-4 py-2 rounded-full border border-stone-300 text-sm font-medium text-stone-700 disabled:opacity-40">
                  Adicionar imagem
                </button>
              </div>
              <div className="space-y-3">
                {form.images.map((image, index) => (
                  <div key={`${selectedProduct.id}-${index}`} className="rounded-2xl border border-stone-200 p-4">
                    <div className="flex items-center justify-between gap-4 mb-3">
                      <p className="text-sm font-medium text-stone-700">Imagem {index + 1}{index === 0 ? ' • principal' : ''}</p>
                      <button onClick={() => removeImageField(index)} disabled={form.images.length <= 1} className="text-xs font-medium text-rose-600 disabled:opacity-40">
                        Remover
                      </button>
                    </div>
                    <input value={image} onChange={(e) => updateImage(index, e.target.value)} className="w-full rounded-2xl border border-stone-300 px-4 py-3" placeholder="Cole a URL da imagem" />
                    {image && (
                      <img src={image} alt={`Preview ${index + 1}`} className="mt-3 h-28 w-28 rounded-2xl object-cover border border-stone-200" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white text-stone-900 rounded-3xl p-6 border border-stone-200 shadow-lg shadow-black/5">
            <p className="text-sm text-stone-500">Nenhum produto disponivel para editar.</p>
          </div>
        )}
      </section>

      <ConfirmDialog
        isOpen={confirmDeleteId != null}
        title="Apagar produto"
        description="Esta acao remove o produto da lista atual do painel. Confirme apenas se voce realmente quer apagar este item."
        confirmLabel="Sim, apagar"
        cancelLabel="Manter produto"
        tone="danger"
        onConfirm={handleDelete}
        onCancel={() => setConfirmDeleteId(null)}
      />
    </div>
  );
}
