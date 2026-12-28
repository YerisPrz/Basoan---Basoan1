import { useEffect, useState, type FormEvent } from 'react';
import { ShieldCheck, X } from 'lucide-react';

interface AdminViewProps {
  onAuthenticated: () => void;
  onClose: () => void;
}

/** Diálogo de inicio de sesión que conserva visible la página detrás. */
export function AdminView({ onAuthenticated, onClose }: AdminViewProps) {
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;

    fetch('/api/admin/session')
      .then(async (response) => {
        if (!response.ok) throw new Error('No se pudo comprobar el acceso.');
        return response.json() as Promise<{ configured: boolean; authenticated: boolean }>;
      })
      .then(({ configured: isConfigured, authenticated }) => {
        if (!active) return;
        setConfigured(isConfigured);
        if (authenticated) onAuthenticated();
      })
      .catch(() => {
        if (active) setError('No se puede conectar con el servidor administrativo.');
      });

    return () => { active = false; };
  }, [onAuthenticated]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });

      if (!response.ok) {
        const result = await response.json() as { error?: string };
        throw new Error(result.error || 'No se pudo iniciar sesión.');
      }

      onAuthenticated();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'No se pudo iniciar sesión.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-ink-900/45 p-4 backdrop-blur-sm">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-login-title"
        className="premium-card relative w-full max-w-sm space-y-5 bg-paper-50 p-5 shadow-2xl sm:p-7"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar acceso privado"
          className="absolute right-4 top-4 rounded-full p-2 text-ink-700 hover:bg-ink-900/5"
        >
          <X size={18} />
        </button>

        <header className="space-y-2 pr-8">
          <ShieldCheck className="text-gold-700" size={28} />
          <h1 id="admin-login-title" className="font-display text-2xl uppercase">Acceso privado</h1>
          <p className="text-sm text-ink-700">Inicia sesión para editar el catálogo.</p>
        </header>

        {configured === null ? (
          <p className="text-sm text-ink-700">Comprobando acceso...</p>
        ) : configured ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <label htmlFor="admin-password" className="contact-label">Contraseña de administrador</label>
            <input
              id="admin-password"
              autoComplete="current-password"
              autoFocus
              required
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="input-field"
            />
            {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
            <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-60">
              {submitting ? 'Ingresando...' : 'Ingresar'}
            </button>
          </form>
        ) : (
          <p role="status" className="text-sm leading-relaxed text-ink-700">
            El acceso admin no está configurado. Añade una contraseña en <code>.env</code> y reinicia el servidor.
          </p>
        )}
      </section>
    </div>
  );
}
