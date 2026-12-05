import './pecas-v2.css';
import WaClickBeacon from './WaClickBeacon';
import { WhatsAppIcon } from './atoms';
import { waLink } from './lib/wa';
import { CTA_PRINCIPAL } from '@/lib/content';

// LP de um botão só: código, foto e preço de cada bico. O preço não é publicado
// porque loja, Mercado Livre e WhatsApp cotam valores diferentes (28/11/2026).
// Sem o <Footer/> padrão de propósito: o pixel.js transforma o número de
// WhatsApp escrito na página em link, o que criaria um segundo botão.

function Lista({ titulo, selo, tipo, itens }) {
  if (!itens.length) return null;
  return (
    <section className={`pv-grupo is-${tipo}`}>
      <h2>{titulo}</h2>
      <ul>
        {itens.map((p) => (
          <li key={p.codigo}>
            <img src={`/injecao-diesel/pecas/v2/${p.foto}.webp`} alt={`Bico injetor ${p.codigo}`} width="600" height="600" loading="lazy" />
            <div>
              <span className="pv-selo">{selo}</span>
              <h3>{p.nome}</h3>
              <p className="pv-cod">{p.codigo}</p>
              <p>{p.aplicacao}</p>
              <p className="pv-preco">Preço no PIX pelo WhatsApp</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function PecasUmBotao({ cfg, dados }) {
  return (
    <div className="pv">
      <header>
        <div className="pv-wrap">
          <img src="/injecao-diesel/logo-armazem.png" alt="Armazém Auto Peças" width="120" height="56" />
          <h1>{dados.titulo}</h1>
          <p>{dados.sub}</p>
        </div>
      </header>
      <main className="pv-wrap">
        <Lista titulo="Temos em estoque" selo="Em estoque" tipo="temos" itens={dados.temos} />
        <Lista titulo="Sob encomenda" selo="Hoje sem estoque" tipo="consulte" itens={dados.consulte} />
        <p className="pv-rodape">
          Envio de Chapecó/SC pra todo o Brasil, com nota fiscal. Armazém Auto Peças Ltda. CNPJ 20.195.765/0001-31.{' '}
          <a href="https://www.armazemautopecas.com.br/privacidade">Política de Privacidade</a>
        </p>
      </main>
      <div className="pv-barra">
        <a href={waLink(cfg.wa.final_cta, cfg.slug)} target="_blank" rel="noreferrer">
          <WhatsAppIcon size={20} /> {CTA_PRINCIPAL}
        </a>
      </div>
      <WaClickBeacon slug={cfg.slug} />
    </div>
  );
}
