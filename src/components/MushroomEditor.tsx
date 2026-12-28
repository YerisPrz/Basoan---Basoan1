import { useState, type FormEvent } from 'react';
import { Save, X } from 'lucide-react';
import type { FrozenMushroom, ProductStatus } from '../data/frozenMushrooms';

interface MushroomEditorProps {
  mushroom?: FrozenMushroom;
  onSaved: () => void;
  onCancel: () => void;
}

const blankMushroom: Omit<FrozenMushroom, 'id'> = {
  name: '',
  commonName: '',
  description: '',
  use: '',
  image: '',
  status: 'pending'
};

/** Formulario en contexto para crear o editar una ficha del catálogo. */
export function MushroomEditor({ mushroom, onSaved, onCancel }: MushroomEditorProps) {
  const [form, setForm] = useState<Omit<FrozenMushroom, 'id'>>(() => {
    if (!mushroom) return blankMushroom;
    const { id: _id, ...fields } = mushroom;
    return fields;
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSaving(true);

    try {
      const endpoint = mushroom
        ? `/api/admin/mushrooms/${encodeURIComponent(mushroom.id)}`
        : '/api/admin/mushrooms';
      const response = await fetch(endpoint, {
        method: mushroom ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      if (!response.ok) {
        const result = await response.json() as { error?: string };
        throw new Error(result.error || 'No se pudo guardar el producto.');
      }

      onSaved();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'No se pudo guardar el producto.');
    } finally {
      setSaving(false);
    }
  }

  function updateField<Field extends keyof typeof form>(field: Field, value: (typeof form)[Field]) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  return (
    <form onSubmit={handleSubmit} className="premium-card space-y-4 bg-white p-4 sm:p-6">
      <header className="flex items-center justify-between gap-3 border-b border-ink-900/15 pb-3">
        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.18em] text-gold-700">
            {mushroom ? 'Edición de ficha' : 'Nuevo producto'}
          </p>
          <h3 className="font-display text-xl uppercase">{mushroom ? mushroom.name : 'Agregar al catálogo'}</h3>
        </div>
        <button type="button" onClick={onCancel} aria-label="Cancelar edición" className="rounded-full p-2 hover:bg-ink-900/5">
          <X size={18} />
        </button>
      </header>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="edit-product-name" className="contact-label">Nombre del producto</label>
          <input id="edit-product-name" required value={form.name} onChange={(event) => updateField('name', event.target.value)} className="input-field" />
        </div>
        <div className="space-y-2">
          <label htmlFor="edit-product-category" className="contact-label">Categoría / tipo</label>
          <input id="edit-product-category" required value={form.commonName} onChange={(event) => updateField('commonName', event.target.value)} className="input-field" />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <label htmlFor="edit-product-description" className="contact-label">Descripción</label>
          <textarea id="edit-product-description" required value={form.description} onChange={(event) => updateField('description', event.target.value)} className="input-field min-h-20" />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <label htmlFor="edit-product-use" className="contact-label">Ideas de uso y notas</label>
          <textarea id="edit-product-use" required value={form.use} onChange={(event) => updateField('use', event.target.value)} className="input-field min-h-20" />
        </div>
        <div className="space-y-2">
          <label htmlFor="edit-product-image" className="contact-label">Imagen HTTPS (opcional)</label>
          <input id="edit-product-image" type="url" value={form.image} onChange={(event) => updateField('image', event.target.value)} className="input-field" />
        </div>
        <div className="space-y-2">
          <label htmlFor="edit-product-status" className="contact-label">Disponibilidad</label>
          <select
            id="edit-product-status"
            value={form.status}
            onChange={(event) => updateField('status', event.target.value as ProductStatus)}
            className="input-field"
          >
            <option value="pending">Por confirmar</option>
            <option value="available">Disponible</option>
            <option value="unavailable">Agotado / consultar</option>
            <option value="discontinued">Ya no se vende</option>
          </select>
        </div>
      </div>

      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <div className="flex flex-wrap gap-2">
        <button type="submit" disabled={saving} className="btn-primary disabled:opacity-60">
          <Save size={15} /> {saving ? 'Guardando...' : 'Guardar cambios'}
        </button>
        <button type="button" onClick={onCancel} className="min-h-11 rounded-full border border-ink-900/20 px-5 text-xs font-bold uppercase">
          Cancelar
        </button>
      </div>
    </form>
  );
}
