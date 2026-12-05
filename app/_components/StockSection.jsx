import './stock.css';
import { waLink } from './lib/wa';
import { WhatsAppIcon } from './atoms';
import { CTA_PRINCIPAL } from '@/lib/content';

// Bloco "o que temos" (mesmo padrão das LPs Lifan v2). Dado vem de data/v2.json,
// montado a partir do saldo disponível do M8. Lista vazia não vira cartão.
// O botão usa o mesmo link rastreado do resto da LP (bridge /wa/<slug>).

const ICONS = {
  temos: <polyline points="20 6 9 17 4 12" />,
  consulte: <><circle cx="12" cy="12" r="9" /><polyline points="12 7 12 12 15 14" /></>,
  nao: <><line x1="6" y1="6" x2="18" y2="18" /><line x1="18" y1="6" x2="6" y2="18" /></>,
};

function Group({ kind, title, note, items }) {
  if (!items?.length) return null;
  return (
    <div className={`stock-card is-${kind}`}>
      <div className="stock-head">
        <svg className="stock-ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {ICONS[kind]}
        </svg>
        <h3 className="stock-ttl">{title}</h3>
      </div>
      <p className="stock-note">{note}</p>
      <ul className="stock-list">
        {items.map((it) => (
          <li key={it.ttl}>
            <b>{it.ttl}</b>
            {it.ex ? <span>{it.ex}</span> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function StockSection({ cfg }) {
  const e = cfg.estoque;
  return (
    <section className="sec-off sec-pad stock" id="o-que-temos">
      <div className="container">
        <div className="eyebrow stock-eyebrow">{e.eyebrow}</div>
        <h2 className="h2">{e.h2_l1}<br />{e.h2_l2}</h2>
        <p className="stock-lead">{e.lead}</p>
        <div className="stock-grid">
          <Group kind="temos" title="Em estoque" note="Pronta entrega em Chapecó/SC." items={e.temos} />
          <Group kind="consulte" title="Sob encomenda" note="Hoje sem estoque. Pergunte o prazo." items={e.consulte} />
          <Group kind="nao" title="Não trabalhamos" note="Pra você não perder tempo." items={e.nao} />
        </div>
        <div className="stock-cta">
          <p>{e.cta_texto}</p>
          <a className="btn btn-red btn-lg" href={waLink(cfg.wa.final_cta, cfg.slug)} target="_blank" rel="noreferrer">
            <WhatsAppIcon /> {CTA_PRINCIPAL}
          </a>
        </div>
      </div>
    </section>
  );
}
