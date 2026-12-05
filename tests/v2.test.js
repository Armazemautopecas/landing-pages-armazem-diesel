import { existsSync, readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
import V2 from '../data/v2.json';

describe('LPs v2', () => {
  const slugs = Object.keys({ ...V2.maquinas, ...V2.um_botao });

  it('cada slug tem a LP atual equivalente (mesmo rastreio)', () => {
    for (const slug of slugs) {
      const cfg = JSON.parse(readFileSync(`app/injecao-diesel/${slug}/config.json`, 'utf8'));
      expect(cfg.slug).toBe(slug);
    }
  });

  it('toda peça com foto tem o arquivo e código', () => {
    for (const d of Object.values(V2.um_botao)) {
      for (const p of [...d.temos, ...d.consulte]) {
        expect(p.codigo).toBeTruthy();
        expect(existsSync(`public/injecao-diesel/pecas/v2/${p.foto}.webp`), p.foto).toBe(true);
      }
    }
  });

  it('não publica preço', () => {
    expect(JSON.stringify(V2)).not.toMatch(/R\$/);
  });
});
