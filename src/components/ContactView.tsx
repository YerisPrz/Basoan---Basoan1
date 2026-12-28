import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { Building, Check, Instagram, Mail, MessageSquare, Phone, Send, User } from 'lucide-react';

interface ContactViewProps {
  initialMessage?: string;
}

/** Formulario y datos públicos de contacto de Basoan. */
export function ContactView({ initialMessage = '' }: ContactViewProps) {
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState(initialMessage);
  const [phone, setPhone] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') || '');
    const email = String(formData.get('email') || '');
    const phone = String(formData.get('phone') || '');
    const location = String(formData.get('location') || '');
    const inquiry = String(formData.get('message') || '');
    const subject = `Consulta web Basoan - ${name}`;
    const body = [
      `Nombre / razón social: ${name}`,
      `Correo electrónico: ${email}`,
      `Teléfono: ${phone}`,
      `Ubicación: ${location}`,
      '',
      'Consulta:',
      inquiry
    ].join('\n');

    window.location.href = `mailto:basoan@basoan.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="mx-auto min-w-0 max-w-5xl space-y-5 sm:space-y-6"
    >
      <div className="premium-card space-y-5 bg-white p-4 sm:space-y-6 sm:p-8 md:p-10">
        <header className="space-y-2 border-b border-ink-900/20 pb-5">
          <h2 className="font-display text-4xl uppercase sm:text-5xl">Contacto</h2>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-700">
            Central de suministro · Iberia y exportación
          </p>
        </header>

        <form className="grid grid-cols-1 gap-6 text-left lg:grid-cols-2" onSubmit={handleSubmit}>
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              role="status"
              className="space-y-4 py-10 text-center lg:col-span-2"
            >
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold-600 text-gold-600">
                <Check size={32} strokeWidth={3} />
              </span>
              <h3 className="font-display text-2xl uppercase">Correo preparado</h3>
              <p className="mx-auto max-w-sm text-sm leading-relaxed text-ink-700">
                Se preparó un correo con tus datos. Revisa tu aplicación de correo y pulsa “Enviar” para completar la consulta.
              </p>
            </motion.div>
          ) : (
            <>
              <div className="space-y-4">
                <label className="contact-label" htmlFor="contact-name"><User size={14} /> Nombre / razón social</label>
                <input id="contact-name" name="name" autoComplete="organization" required type="text" placeholder="Ej. Restaurante Arzak" className="input-field" />

                <label className="contact-label" htmlFor="contact-email"><Mail size={14} /> Correo electrónico</label>
                <input id="contact-email" name="email" autoComplete="email" required type="email" placeholder="contacto@empresa.com" className="input-field" />

                <label className="contact-label" htmlFor="contact-phone"><Phone size={14} /> Teléfono</label>
                <input
                  id="contact-phone"
                  name="phone"
                  autoComplete="tel"
                  inputMode="numeric"
                  required
                  type="text"
                  maxLength={15}
                  pattern="[0-9]{7,15}"
                  title="Ingresa un teléfono de 7 a 15 dígitos."
                  placeholder="945365616"
                  className="input-field"
                  value={phone}
                  onChange={(event) => {
                    const value = event.currentTarget.value.replace(/\D/g, '').slice(0, 15);
                    setPhone(value);
                    event.currentTarget.setCustomValidity(
                      value.length === 0 || /^\d{7,15}$/.test(value)
                        ? ''
                        : 'Ingresa un teléfono de 7 a 15 dígitos.'
                    );
                  }}
                />

                <label className="contact-label" htmlFor="contact-location"><Building size={14} /> Ubicación</label>
                <input id="contact-location" name="location" autoComplete="address-level2" required type="text" placeholder="Ciudad, país" className="input-field" />
              </div>

              <div className="flex flex-col gap-4">
                <label className="contact-label" htmlFor="contact-message"><MessageSquare size={14} /> Consulta específica</label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  placeholder="Detalle su solicitud..."
                  className="input-field min-h-40 flex-1 resize-y"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                />
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="btn-primary w-full"
                >
                  Enviar consulta <Send size={17} />
                </motion.button>
              </div>
            </>
          )}
        </form>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <section className="premium-card space-y-5 bg-paper-50 p-5 sm:p-6">
            <div className="space-y-3">
              <h3 className="font-outfit text-2xl font-black uppercase">Basoan</h3>
              <a href="mailto:basoan@basoan.com" className="block break-all border-b border-ink-900/20 pb-2 font-bold text-ink-700 hover:text-gold-700">
                basoan@basoan.com
              </a>
            </div>

            <div className="space-y-3 text-xs font-bold uppercase">
              <a href="tel:+34945365616" className="flex items-center gap-2"><Phone size={15} className="text-gold-600" /> +34 945 365 616</a>
              <a href="tel:+34696726981" className="flex items-center gap-2"><Phone size={15} className="text-gold-600" /> +34 696 726 981</a>
              <a href="https://wa.me/34696726981" target="_blank" rel="noreferrer" className="flex items-center gap-2 font-black text-gold-700 hover:underline">
                <MessageSquare size={15} /> WhatsApp directo
              </a>
            </div>

            <address className="border-t border-ink-900/20 pt-4 text-sm font-bold not-italic leading-relaxed">
              Parque Empresarial Subillabide<br />
              C/ Tratado de París 1, pabellón 11<br />
              01230 Nanclares de la Oca (Álava), España
            </address>
          </section>

          <a
            href="https://www.instagram.com/basoan.co?igsh=Z2F2OXFhd3BlaWhv"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-4 rounded-xl bg-ink-900 p-5 text-paper-50 transition-colors hover:bg-ink-800"
          >
            <Instagram size={28} className="text-gold-600" />
            <span className="text-xl font-black">@basoan.co</span>
          </a>
        </div>

        <div className="h-72 overflow-hidden rounded-xl border border-ink-900/15 bg-white p-1.5 sm:h-96 lg:col-span-7 lg:h-auto">
          <iframe
            title="Ubicación de Basoan en Álava"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2925.123!2d-2.812!3d42.815!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDLCsDQ4JzU0LjAiTiAywrA0OCc0My4yIlc!5e0!3m2!1ses!2ses!4v1715011000000!5m2!1ses!2ses"
            className="h-full w-full rounded-lg"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </motion.section>
  );
}
