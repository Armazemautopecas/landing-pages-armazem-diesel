import HeroMaquina from './HeroMaquina';
import TrustBar from './TrustBar';
import StockSection from './StockSection';
import WhySection from './WhySection';
import Testimonials from './Testimonials';
import MidCTA from './MidCTA';
import FAQ from './FAQ';
import FinalCTA from './FinalCTA';
import Footer from './Footer';
import WaClickBeacon from './WaClickBeacon';
import { WhatsAppIcon } from './atoms';
import { waLink } from './lib/wa';

// LP de máquina v2: o bloco "o que temos" substitui aplicações por motor e
// catálogo (que diziam "pronta entrega" fixo, mesmo sem saldo).
export default function MaquinaV2({ cfg }) {
  return (
    <>
      <HeroMaquina cfg={cfg} />
      <TrustBar cfg={cfg} style="numbers" />
      <StockSection cfg={cfg} />
      <WhySection cfg={cfg} style="stacked" />
      <Testimonials cfg={cfg} />
      <MidCTA cfg={cfg} />
      <FAQ cfg={cfg} />
      <FinalCTA cfg={cfg} />
      <Footer />
      <WaClickBeacon slug={cfg.slug} />

      <a className="wa-fab" href={waLink(cfg.wa.fab_default, cfg.slug)} target="_blank" rel="noreferrer" aria-label="WhatsApp">
        <WhatsAppIcon size={24} />
      </a>
    </>
  );
}
