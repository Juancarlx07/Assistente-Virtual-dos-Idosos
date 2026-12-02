'use client';

import { useState } from 'react';

type Item = { rotulo: string; href: string };

export function MenuMobile({ itens, cta }: { itens: Item[]; cta: Item }) {
  const [aberto, setAberto] = useState(false);
  return (
    <div className="s-menu-mobile">
      <button
        type="button"
        className="s-menu-botao"
        aria-expanded={aberto}
        aria-controls="menu-mobile-lista"
        onClick={() => setAberto((v) => !v)}
      >
        {aberto ? 'Fechar' : 'Menu'}
      </button>
      <nav id="menu-mobile-lista" aria-label="Principal (celular)" hidden={!aberto}>
        <ul>
          {itens.map((i) => (
            <li key={i.href}>
              <a href={i.href} onClick={() => setAberto(false)}>{i.rotulo}</a>
            </li>
          ))}
          <li>
            <a className="s-btn" href={cta.href} onClick={() => setAberto(false)}>
              {cta.rotulo}
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
}
