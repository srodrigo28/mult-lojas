import React, { useEffect, useState } from 'react';
import ToastMessage from './ToastMessage';
import { PixKeyType, Store } from '../../types';

interface StoreSettingsProps {
  store: Store;
  onSaveStore: (store: Store) => void;
}

const pixKeyTypeOptions: { value: PixKeyType; label: string }[] = [
  { value: 'cpf', label: 'CPF' },
  { value: 'cnpj', label: 'CNPJ' },
  { value: 'email', label: 'E-mail' },
  { value: 'phone', label: 'Telefone' },
  { value: 'random', label: 'Chave aleatoria' },
];

export default function StoreSettings({ store, onSaveStore }: StoreSettingsProps) {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [form, setForm] = useState({
    ownerName: store.owner.name,
    ownerEmail: store.owner.email,
    ownerPhone: store.owner.phone,
    storeName: store.name,
    slug: store.slug,
    description: store.description,
    zipCode: store.address.zipCode,
    street: store.address.street,
    number: store.address.number,
    neighborhood: store.address.neighborhood,
    city: store.address.city,
    state: store.address.state,
    pixKeyType: store.pixKeyType,
    pixKey: store.pixKey,
    logoText: store.branding.logoText,
    accentColor: store.branding.accentColor,
  });

  useEffect(() => {
    setForm({
      ownerName: store.owner.name,
      ownerEmail: store.owner.email,
      ownerPhone: store.owner.phone,
      storeName: store.name,
      slug: store.slug,
      description: store.description,
      zipCode: store.address.zipCode,
      street: store.address.street,
      number: store.address.number,
      neighborhood: store.address.neighborhood,
      city: store.address.city,
      state: store.address.state,
      pixKeyType: store.pixKeyType,
      pixKey: store.pixKey,
      logoText: store.branding.logoText,
      accentColor: store.branding.accentColor,
    });
  }, [store]);

  const handleSave = () => {
    onSaveStore({
      ...store,
      name: form.storeName,
      slug: form.slug,
      description: form.description,
      pixKeyType: form.pixKeyType,
      pixKey: form.pixKey,
      owner: {
        ...store.owner,
        name: form.ownerName,
        email: form.ownerEmail,
        phone: form.ownerPhone,
      },
      address: {
        ...store.address,
        zipCode: form.zipCode,
        street: form.street,
        number: form.number,
        neighborhood: form.neighborhood,
        city: form.city,
        state: form.state,
      },
      branding: {
        ...store.branding,
        logoText: form.logoText,
        accentColor: form.accentColor,
      },
    });
    setToastMessage('Configuracoes da loja atualizadas com sucesso.');
  };

  return (
    <div className="space-y-6">
      <ToastMessage message={toastMessage} tone="success" onClose={() => setToastMessage(null)} />

      <section className="bg-white text-stone-900 rounded-3xl p-6 border border-stone-200 shadow-lg shadow-black/5">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-stone-400 mb-2">Configuracoes da loja</p>
            <h2 className="font-serif text-3xl">Dados principais</h2>
            <p className="text-sm text-stone-500 mt-2">
              Esta tela agora usa o mesmo estado do modulo admin para que o proprio cliente atualize chave Pix, dados da loja e endereco.
            </p>
          </div>
          <button onClick={handleSave} className="px-4 py-2 rounded-full bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 transition">
            Salvar alteracoes
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-stone-900">Responsavel</h3>
            <label className="block">
              <span className="text-sm text-stone-600">Nome do responsavel</span>
              <input value={form.ownerName} onChange={(event) => setForm((prev) => ({ ...prev, ownerName: event.target.value }))} className="mt-2 w-full rounded-2xl border border-stone-300 px-4 py-3 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" />
            </label>
            <label className="block">
              <span className="text-sm text-stone-600">E-mail</span>
              <input value={form.ownerEmail} onChange={(event) => setForm((prev) => ({ ...prev, ownerEmail: event.target.value }))} className="mt-2 w-full rounded-2xl border border-stone-300 px-4 py-3 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" />
            </label>
            <label className="block">
              <span className="text-sm text-stone-600">Telefone</span>
              <input value={form.ownerPhone} onChange={(event) => setForm((prev) => ({ ...prev, ownerPhone: event.target.value }))} className="mt-2 w-full rounded-2xl border border-stone-300 px-4 py-3 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" />
            </label>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-stone-900">Loja</h3>
            <label className="block">
              <span className="text-sm text-stone-600">Nome da loja</span>
              <input value={form.storeName} onChange={(event) => setForm((prev) => ({ ...prev, storeName: event.target.value }))} className="mt-2 w-full rounded-2xl border border-stone-300 px-4 py-3 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" />
            </label>
            <label className="block">
              <span className="text-sm text-stone-600">Slug</span>
              <input value={form.slug} onChange={(event) => setForm((prev) => ({ ...prev, slug: event.target.value }))} className="mt-2 w-full rounded-2xl border border-stone-300 px-4 py-3 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" />
            </label>
            <label className="block">
              <span className="text-sm text-stone-600">Descricao</span>
              <textarea value={form.description} onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))} rows={4} className="mt-2 w-full rounded-2xl border border-stone-300 px-4 py-3 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" />
            </label>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="block">
                <span className="text-sm text-stone-600">Texto da marca</span>
                <input value={form.logoText} onChange={(event) => setForm((prev) => ({ ...prev, logoText: event.target.value }))} className="mt-2 w-full rounded-2xl border border-stone-300 px-4 py-3 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" />
              </label>
              <label className="block">
                <span className="text-sm text-stone-600">Cor de destaque</span>
                <input value={form.accentColor} onChange={(event) => setForm((prev) => ({ ...prev, accentColor: event.target.value }))} className="mt-2 w-full rounded-2xl border border-stone-300 px-4 py-3 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" />
              </label>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="bg-white text-stone-900 rounded-3xl p-6 border border-stone-200 shadow-lg shadow-black/5">
          <h3 className="text-lg font-semibold text-stone-900 mb-4">Endereco da loja</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block md:col-span-2">
              <span className="text-sm text-stone-600">CEP</span>
              <div className="mt-2 flex gap-3">
                <input value={form.zipCode} onChange={(event) => setForm((prev) => ({ ...prev, zipCode: event.target.value }))} className="flex-1 rounded-2xl border border-stone-300 px-4 py-3 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" />
                <button className="px-4 py-3 rounded-2xl bg-brand-600 text-white text-sm font-medium hover:bg-brand-700 transition">Buscar via CEP</button>
              </div>
            </label>
            <label className="block md:col-span-2">
              <span className="text-sm text-stone-600">Rua</span>
              <input value={form.street} onChange={(event) => setForm((prev) => ({ ...prev, street: event.target.value }))} className="mt-2 w-full rounded-2xl border border-stone-300 px-4 py-3 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" />
            </label>
            <label className="block">
              <span className="text-sm text-stone-600">Numero</span>
              <input value={form.number} onChange={(event) => setForm((prev) => ({ ...prev, number: event.target.value }))} className="mt-2 w-full rounded-2xl border border-stone-300 px-4 py-3 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" />
            </label>
            <label className="block">
              <span className="text-sm text-stone-600">Bairro</span>
              <input value={form.neighborhood} onChange={(event) => setForm((prev) => ({ ...prev, neighborhood: event.target.value }))} className="mt-2 w-full rounded-2xl border border-stone-300 px-4 py-3 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" />
            </label>
            <label className="block">
              <span className="text-sm text-stone-600">Cidade</span>
              <input value={form.city} onChange={(event) => setForm((prev) => ({ ...prev, city: event.target.value }))} className="mt-2 w-full rounded-2xl border border-stone-300 px-4 py-3 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" />
            </label>
            <label className="block">
              <span className="text-sm text-stone-600">Estado</span>
              <input value={form.state} onChange={(event) => setForm((prev) => ({ ...prev, state: event.target.value }))} className="mt-2 w-full rounded-2xl border border-stone-300 px-4 py-3 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" />
            </label>
          </div>
        </div>

        <div className="bg-white text-stone-900 rounded-3xl p-6 border border-stone-200 shadow-lg shadow-black/5">
          <h3 className="text-lg font-semibold text-stone-900 mb-4">Recebimento Pix</h3>
          <div className="space-y-4">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-4 text-sm text-emerald-900">
              A chave Pix agora faz parte das configuracoes da loja dentro do proprio painel administrativo.
            </div>
            <label className="block">
              <span className="text-sm text-stone-600">Tipo da chave Pix</span>
              <select value={form.pixKeyType} onChange={(event) => setForm((prev) => ({ ...prev, pixKeyType: event.target.value as PixKeyType }))} className="mt-2 w-full rounded-2xl border border-stone-300 px-4 py-3 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100">
                {pixKeyTypeOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-sm text-stone-600">Chave Pix</span>
              <input value={form.pixKey} onChange={(event) => setForm((prev) => ({ ...prev, pixKey: event.target.value }))} className="mt-2 w-full rounded-2xl border border-stone-300 px-4 py-3 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" />
            </label>
            <div className="rounded-2xl border border-stone-200 bg-stone-50 px-4 py-4 text-sm text-stone-600">
              Proxima evolucao:
              integrar validacao da chave Pix por tipo e salvar esses dados no backend por `storeId`.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
