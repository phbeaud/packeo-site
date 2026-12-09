import { useRef, useState } from 'react';
import { useT } from '../i18n/I18nContext';

// Clés publiques Web3Forms, une par boîte de réception. Elles vivent dans le
// bundle client par design du service : ce ne sont pas des secrets.
// Chaque clé est liée à une adresse chez https://web3forms.com, et la demande
// est envoyée à toutes en parallèle — le champ `cc` n'est pas honoré sur le
// plan gratuit, il est recopié dans le corps du message au lieu d'ajouter un
// destinataire. Deux envois valent mieux : si l'un échoue, l'autre passe.
const WEB3FORMS_KEYS = [
  '339931bc-98f2-423e-a252-340be6907bbf', // → pbeaudoin@neobexgroup.com
  'a2921dcf-9171-4331-bd85-ae55163fe8cd', // → info@packeo.ca
].filter((k) => k && !k.startsWith('CLE_'));

export default function Contact() {
  const { t } = useT();
  // 'idle' | 'sending' | 'success' | 'error'
  const [status, setStatus] = useState('idle');
  const panelRef = useRef(null);

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    const form = e.target;
    const subject = `${t.contact.form.emailSubject} — ${new FormData(form).get('entreprise') || ''}`;

    // Un envoi par clé : chaque clé a sa propre boîte de destination.
    const sendTo = (key) => {
      const data = new FormData(form);
      data.append('access_key', key);
      data.append('subject', subject);
      data.append('from_name', 'Site packeo.ca');
      data.append('replyto', data.get('email') || '');
      return fetch('https://api.web3forms.com/submit', { method: 'POST', body: data })
        .then((res) => res.json())
        .then((json) => json.success === true);
    };

    const results = await Promise.allSettled(WEB3FORMS_KEYS.map(sendTo));
    // La demande est considérée transmise dès qu'une boîte l'a reçue.
    const delivered = results.some((r) => r.status === 'fulfilled' && r.value);
    setStatus(delivered ? 'success' : 'error');
    // Le panneau est annoncé aux lecteurs d'écran et reçoit le focus.
    requestAnimationFrame(() => panelRef.current?.focus());
  };

  return (
    <section id="contact" className="relative bg-white py-28 md:py-40 overflow-hidden">
      <div className="container-page">
        <div className="grid grid-cols-12 gap-8 md:gap-12">
          <div className="col-span-12 md:col-span-5">
            <div className="section-label mb-8 reveal">
              <span>{t.contact.eyebrow}</span>
            </div>
            <h2 className="reveal font-display font-semibold text-display-lg text-ink-900 tracking-ultra-tight">
              {t.contact.titleA}
              <br />
              {t.contact.titleB}
            </h2>
            <p className="reveal mt-10 text-ink-500 text-lg leading-relaxed max-w-md" style={{ transitionDelay: '120ms' }}>
              {t.contact.sub}
            </p>

            <div className="reveal mt-12 space-y-5" style={{ transitionDelay: '220ms' }}>
              <ContactLine label={t.contact.lines.general} value="info@packeo.ca" href="mailto:info@packeo.ca" />
              <ContactLine label={t.contact.lines.phone} value="418 953-6132" href="tel:+14189536132" />
            </div>
          </div>

          <div className="col-span-12 md:col-span-7">
            {status === 'success' || status === 'error' ? (
              <div
                ref={panelRef}
                tabIndex={-1}
                role="status"
                aria-live="polite"
                className="reveal bg-ink-900 text-white rounded-[6px] p-8 md:p-12 min-h-[560px] flex flex-col justify-center focus:outline-none"
                style={{ transitionDelay: '160ms' }}
              >
                <div className="w-14 h-14 rounded-full bg-ember/20 border border-ember/40 flex items-center justify-center mb-8">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    {status === 'success' ? (
                      <path d="M4 10L8.5 14.5L16 6" stroke="#E85D1F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    ) : (
                      <>
                        <path d="M10 5V11" stroke="#E85D1F" strokeWidth="1.8" strokeLinecap="round" />
                        <circle cx="10" cy="14.5" r="1.1" fill="#E85D1F" />
                      </>
                    )}
                  </svg>
                </div>
                <h3 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mb-5">
                  {status === 'success' ? t.contact.success.title : t.contact.error.title}
                </h3>
                <p className="text-ink-200 text-base md:text-lg leading-relaxed max-w-md mb-10">
                  {status === 'success' ? t.contact.success.body : t.contact.error.body}
                </p>
                {status === 'error' && (
                  <div className="flex flex-wrap gap-4 mb-10">
                    <a
                      href="mailto:info@packeo.ca"
                      className="font-display text-lg text-white border-b border-ember hover:text-ember transition-colors"
                    >
                      info@packeo.ca
                    </a>
                    <a
                      href="tel:+14189536132"
                      className="font-display text-lg text-white border-b border-ember hover:text-ember transition-colors"
                    >
                      418 953-6132
                    </a>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="self-start text-[13px] uppercase tracking-[0.22em] text-ember font-medium hover:text-white transition-colors"
                >
                  {status === 'success' ? t.contact.success.again : t.contact.error.retry}
                </button>
              </div>
            ) : (
              <form className="reveal bg-bone border border-ink-100 rounded-[6px] p-8 md:p-12" style={{ transitionDelay: '160ms' }} onSubmit={onSubmit}>
                {/* Honeypot Web3Forms : invisible pour les humains, rempli par les bots. */}
                <input
                  type="checkbox"
                  name="botcheck"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Field label={t.contact.form.name} name="nom" required />
                  <Field label={t.contact.form.company} name="entreprise" required />
                  <Field label={t.contact.form.email} name="email" type="email" required />
                  <Field label={t.contact.form.phone} name="tel" type="tel" />
                  <div className="md:col-span-2">
                    <Select label={t.contact.form.sector} name="secteur" options={t.contact.form.sectorOptions} placeholder={t.contact.form.placeholder} />
                  </div>
                  <div className="md:col-span-2">
                    <Select label={t.contact.form.interest} name="interet" options={t.contact.form.interestOptions} placeholder={t.contact.form.placeholder} />
                  </div>
                  <div className="md:col-span-2">
                    <Textarea label={t.contact.form.message} name="message" />
                  </div>
                </div>

                <div className="mt-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                  <p className="text-xs text-ink-400 max-w-sm leading-relaxed">
                    {t.contact.form.confidential}
                  </p>
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="group inline-flex items-center justify-center gap-3 bg-ink-900 text-white text-sm font-medium px-7 py-4 rounded-full hover:bg-ember transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:bg-ink-900"
                  >
                    {status === 'sending' ? t.contact.form.sending : t.contact.form.submit}
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5">
                      <path d="M1 7H13M13 7L7.5 1.5M13 7L7.5 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactLine({ label, value, href }) {
  return (
    <a href={href} className="group flex items-baseline justify-between border-b border-ink-100 pb-4 hover:border-ink-900 transition-colors">
      <span className="text-[11px] uppercase tracking-[0.22em] text-ink-400 font-medium">{label}</span>
      <span className="font-display text-lg text-ink-900 tracking-tight group-hover:text-ember transition-colors">{value}</span>
    </a>
  );
}

function Field({ label, name, type = 'text', required }) {
  return (
    <label className="block">
      <span className="block text-[11px] uppercase tracking-[0.22em] text-ink-500 font-medium mb-3">
        {label}{required && <span className="text-ember ml-1">*</span>}
      </span>
      <input name={name} type={type} required={required} className="w-full bg-transparent border-b border-ink-200 pb-3 text-ink-900 text-[15px] focus:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-bone focus:border-ink-900 transition-colors placeholder:text-ink-300" />
    </label>
  );
}

function Select({ label, name, options, placeholder }) {
  return (
    <label className="block">
      <span className="block text-[11px] uppercase tracking-[0.22em] text-ink-500 font-medium mb-3">{label}</span>
      <select name={name} className="w-full bg-transparent border-b border-ink-200 pb-3 text-ink-900 text-[15px] focus:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-bone focus:border-ink-900 transition-colors">
        <option value="">{placeholder}</option>
        {options.map((o) => (<option key={o} value={o}>{o}</option>))}
      </select>
    </label>
  );
}

function Textarea({ label, name }) {
  return (
    <label className="block">
      <span className="block text-[11px] uppercase tracking-[0.22em] text-ink-500 font-medium mb-3">{label}</span>
      <textarea name={name} rows={4} className="w-full bg-transparent border-b border-ink-200 pb-3 text-ink-900 text-[15px] focus:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-bone focus:border-ink-900 transition-colors resize-none" />
    </label>
  );
}
