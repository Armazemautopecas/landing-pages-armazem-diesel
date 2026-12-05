import V2 from '@/data/v2.json';
import '../../../_components/styles.css';
import MaquinaV2 from '../../../_components/MaquinaV2';
import PecasUmBotao from '../../../_components/PecasUmBotao';

// Versão 2 das LPs, AO LADO das atuais: /injecao-diesel/v2/<slug>/, noindex.
// O slug continua sendo o último segmento da URL e o mesmo de /wa/<slug>,
// então o rastreio (inclusive o casamento por IP, que compara segmentos) é igual.

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys({ ...V2.maquinas, ...V2.um_botao }).map((slug) => ({ slug }));
}

async function getCfg(slug) {
  return (await import(`../../${slug}/config.json`)).default;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const cfg = await getCfg(slug);
  const um = V2.um_botao[slug];
  return {
    title: um ? `${um.titulo} | Armazém Auto Peças` : cfg.seo.title,
    description: um ? um.sub : V2.maquinas[slug].hero_sub,
    robots: { index: false, follow: false },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const cfg = await getCfg(slug);
  const um = V2.um_botao[slug];
  if (um) return <PecasUmBotao cfg={cfg} dados={um} />;
  const m = V2.maquinas[slug];
  return <MaquinaV2 cfg={{ ...cfg, hero: { ...cfg.hero, sub: m.hero_sub }, estoque: m.estoque }} />;
}
