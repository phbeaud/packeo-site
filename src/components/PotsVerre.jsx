import { useT, LangLink } from '../i18n/I18nContext';

const EMBER = '#E85D1F';
const INK = '#14161A';
const S = 1.4;

function Frame({ children }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden>
      {children}
    </svg>
  );
}

// Section views (top-down) — the clearest way to tell jar shapes apart.
const SHAPES = [
  // Rond
  () => (
    <Frame>
      <circle cx="24" cy="24" r="17" stroke={INK} strokeWidth={S} />
      <circle cx="24" cy="24" r="11" stroke={EMBER} strokeWidth={S} />
    </Frame>
  ),
  // Hexagonal
  () => (
    <Frame>
      <path d="M24 7 L38.7 15.5 V32.5 L24 41 L9.3 32.5 V15.5 Z" stroke={INK} strokeWidth={S} strokeLinejoin="round" />
      <path d="M24 13 L33.5 18.5 V29.5 L24 35 L14.5 29.5 V18.5 Z" stroke={EMBER} strokeWidth={S} strokeLinejoin="round" />
    </Frame>
  ),
  // Carré
  () => (
    <Frame>
      <rect x="8" y="8" width="32" height="32" rx="4" stroke={INK} strokeWidth={S} />
      <rect x="15" y="15" width="18" height="18" rx="2.5" stroke={EMBER} strokeWidth={S} />
    </Frame>
  ),
  // Octogonal
  () => (
    <Frame>
      <path d="M17 7 H31 L41 17 V31 L31 41 H17 L7 31 V17 Z" stroke={INK} strokeWidth={S} strokeLinejoin="round" />
      <path d="M20 14 H28 L34 20 V28 L28 34 H20 L14 28 V20 Z" stroke={EMBER} strokeWidth={S} strokeLinejoin="round" />
    </Frame>
  ),
  // Strié / côtelé
  () => (
    <Frame>
      <circle cx="24" cy="24" r="17" stroke={INK} strokeWidth={S} />
      <circle cx="24" cy="24" r="10" stroke={EMBER} strokeWidth={S} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * Math.PI * 2) / 12;
        return (
          <line
            key={i}
            x1={24 + Math.cos(a) * 13}
            y1={24 + Math.sin(a) * 13}
            x2={24 + Math.cos(a) * 17}
            y2={24 + Math.sin(a) * 17}
            stroke={INK}
            strokeWidth={S}
            strokeLinecap="round"
            opacity="0.45"
          />
        );
      })}
    </Frame>
  ),
  // Large ouverture
  () => (
    <Frame>
      <circle cx="24" cy="24" r="17" stroke={INK} strokeWidth={S} />
      <circle cx="24" cy="24" r="14" stroke={EMBER} strokeWidth={S * 1.4} />
    </Frame>
  ),
  // Ergonomique (profil galbé)
  () => (
    <Frame>
      <path d="M17 8 H31 V13 Q31 17 34 20 V38 Q34 41 31 41 H17 Q14 41 14 38 V20 Q17 17 17 13 Z" stroke={INK} strokeWidth={S} strokeLinejoin="round" />
      <path d="M17 8 H31" stroke={EMBER} strokeWidth={S * 1.6} strokeLinecap="round" />
      <path d="M19 27 H29" stroke={EMBER} strokeWidth={S} strokeLinecap="round" opacity="0.5" />
    </Frame>
  ),
];

export default function PotsVerre() {
  const { t } = useT();
  const v = t.potsVerre;

  return (
    <section id="pots-verre" className="relative bg-bone py-24 md:py-32 border-t border-ink-100">
      <div className="container-page">
        {/* Header */}
        <div className="grid grid-cols-12 gap-10 md:gap-12 items-start mb-16 md:mb-20">
          <div className="col-span-12 md:col-span-6">
            <div className="section-label mb-8 reveal">
              <span>{v.eyebrow}</span>
            </div>
            <h2 className="reveal font-display font-semibold text-display-md text-ink-900 tracking-ultra-tight">
              {v.titleA}
              <br />
              <span className="text-ink-400">{v.titleB}</span>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-6 md:pt-3">
            <p
              className="reveal text-ink-500 text-base md:text-lg leading-relaxed max-w-xl"
              style={{ transitionDelay: '120ms' }}
            >
              {v.sub}
            </p>
          </div>
        </div>

        {/* Shapes */}
        <div className="reveal mb-5 flex items-center gap-3">
          <span className="w-8 h-px bg-ember" />
          <span className="text-[11px] uppercase tracking-[0.22em] text-ink-500 font-medium">
            {v.shapesLabel}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-px bg-ink-100 border border-ink-100 mb-16 md:mb-20">
          {v.shapes.map((name, i) => {
            const Shape = SHAPES[i];
            return (
              <div
                key={name}
                className="reveal group bg-white p-6 md:p-7 flex flex-col items-center text-center transition-colors duration-500 hover:bg-bone"
                style={{ transitionDelay: `${(i % 7) * 55}ms` }}
              >
                <div className="w-12 h-12 md:w-14 md:h-14 mb-4 transition-transform duration-500 group-hover:-translate-y-0.5">
                  <Shape />
                </div>
                <span className="font-display text-[13px] md:text-sm font-medium text-ink-900 tracking-tight leading-snug">
                  {name}
                </span>
              </div>
            );
          })}
        </div>

        {/* Specs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-px bg-ink-100 border border-ink-100">
          {/* Capacity range */}
          <div className="lg:col-span-7 bg-white p-8 md:p-10 reveal">
            <div className="text-[11px] uppercase tracking-[0.22em] text-ink-500 font-medium mb-8">
              {v.capacityLabel}
            </div>
            <div className="flex items-end gap-2.5 md:gap-4 mb-7">
              {[0.3, 0.42, 0.55, 0.68, 0.82, 1].map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full rounded-t-[3px] rounded-b-[2px] border border-ink-200 border-b-ink-900 transition-colors duration-500"
                    style={{
                      height: `${h * 86}px`,
                      background: `linear-gradient(to top, rgba(232,93,31,${0.09 + i * 0.045}), transparent)`,
                    }}
                  />
                </div>
              ))}
            </div>
            <div className="flex items-baseline justify-between border-t border-ink-100 pt-5">
              <span className="font-display text-2xl md:text-3xl font-semibold text-ink-900 tracking-ultra-tight">
                45 ml
              </span>
              <span className="text-ink-300 text-sm px-4">———</span>
              <span className="font-display text-2xl md:text-3xl font-semibold text-ink-900 tracking-ultra-tight">
                1 000 ml
              </span>
            </div>
          </div>

          {/* Neck finishes */}
          <div className="lg:col-span-5 bg-white p-8 md:p-10 reveal" style={{ transitionDelay: '100ms' }}>
            <div className="text-[11px] uppercase tracking-[0.22em] text-ink-500 font-medium mb-8">
              {v.necksLabel}
            </div>
            <div className="flex flex-wrap gap-2.5 mb-8">
              {['58#', '63#', '70#', '73#', '82#', '85#', '93#'].map((n) => (
                <span
                  key={n}
                  className="font-display text-sm md:text-base font-medium text-ink-900 border border-ink-200 rounded-full px-4 py-2 transition-colors duration-300 hover:border-ember hover:text-ember"
                >
                  {n}
                </span>
              ))}
            </div>
            <p className="text-[13px] md:text-sm text-ink-500 leading-relaxed">
              {v.necksNote}
            </p>
          </div>
        </div>

        {/* Footer line + CTA */}
        <div className="reveal mt-10 md:mt-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <p className="text-[13px] md:text-sm text-ink-500 max-w-xl leading-relaxed">
            {v.footer}
          </p>
          <LangLink
            to="/#contact"
            className="group inline-flex items-center gap-3 self-start md:self-auto flex-shrink-0 text-sm font-medium text-ink-900 px-6 py-3.5 rounded-full border border-ink-200 hover:border-ink-900 transition-colors duration-300"
          >
            {v.cta}
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">
              <path d="M1 7H13M13 7L7.5 1.5M13 7L7.5 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </LangLink>
        </div>
      </div>
    </section>
  );
}
