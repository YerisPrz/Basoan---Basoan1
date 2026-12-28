import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AdminView } from './components/AdminView';
import { BrandHeader } from './components/BrandHeader';
import { ContactView } from './components/ContactView';
import { FrozenCatalogView } from './components/FrozenCatalogView';
import { HomeView } from './components/HomeView';
import { ProductsView } from './components/ProductsView';
import { SiteFooter } from './components/SiteFooter';
import type { ActiveView } from './types';

/** Coordina la navegación y mantiene el marco común de todas las secciones. */
export default function App() {
  const [view, setView] = useState<ActiveView>('home');
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(() => window.location.hash === '#admin');
  const [contactMessage, setContactMessage] = useState('');

  const handleAdminAuthenticated = useCallback(() => {
    setIsAdmin(true);
    setView('congelados');
    setShowAdminLogin(false);
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
  }, []);

  const handleAdminLogout = useCallback(() => {
    setIsAdmin(false);
  }, []);

  const openContact = useCallback((productName?: string) => {
    setContactMessage(productName
      ? `Hola, quisiera recibir información sobre ${productName}.`
      : '');
    setView('contacto');
  }, []);

  useEffect(() => {
    const syncAdminRoute = () => setShowAdminLogin(window.location.hash === '#admin');
    window.addEventListener('hashchange', syncAdminRoute);
    return () => window.removeEventListener('hashchange', syncAdminRoute);
  }, []);

  useEffect(() => {
    if (import.meta.env.VITE_STATIC_SITE === 'true') return;

    fetch('/api/admin/session')
      .then(async (response) => {
        if (!response.ok) throw new Error('No se pudo comprobar la sesión.');
        return response.json() as Promise<{ authenticated: boolean }>;
      })
      .then(({ authenticated }) => {
        if (authenticated) handleAdminAuthenticated();
      })
      .catch(() => undefined);
  }, [handleAdminAuthenticated]);

  const closeAdminLogin = () => {
    setShowAdminLogin(false);
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
  };

  return (
    <div className="site-frame min-h-screen px-2 py-3 sm:px-4 sm:py-5">
      <div className="fixed inset-0 pointer-events-none opacity-[0.025] mix-blend-multiply bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="site-shell relative z-10 mx-auto w-full max-w-7xl p-1.5 sm:p-2"
      >
        <div className="site-content space-y-3 p-2.5 sm:space-y-5 sm:p-5 md:space-y-7 md:p-7 lg:p-9">
          <BrandHeader
            view={view}
            onChangeView={(nextView) => {
              if (nextView === 'contacto') setContactMessage('');
              setView(nextView);
            }}
          />

          <main className="min-h-0 min-w-0 py-1 sm:py-2">
            <AnimatePresence mode="wait">
              {view === 'home' && <HomeView key="home" onChangeView={setView} />}
              {view === 'producto' && <ProductsView key="producto" onContact={openContact} />}
              {view === 'congelados' && (
                <FrozenCatalogView
                  key="congelados"
                  isAdmin={isAdmin}
                  onAdminLogout={handleAdminLogout}
                  onContact={openContact}
                />
              )}
              {view === 'contacto' && <ContactView key="contacto" initialMessage={contactMessage} />}
            </AnimatePresence>
          </main>

          <SiteFooter />
        </div>
      </motion.div>
      {showAdminLogin && !isAdmin && (
        <AdminView
          onAuthenticated={handleAdminAuthenticated}
          onClose={closeAdminLogin}
        />
      )}
    </div>
  );
}
