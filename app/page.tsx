import Link from 'next/link';
import { FormularioContato } from '@/src/site/Formulario';
import { Cabecalho, Rodape } from '@/src/site/Estrutura';
import {
  cases, certificacoes, contatos, contatoTexto, ctaFinal, depoimentos,
  diferenciais, empresa, hero, parceiros, sobre, solucoes, validacao,
} from '@/src/site/conteudo';
import './site.css';

export default function Home() {
  const temCredenciais =
    cases.length + depoimentos.length + parceiros.length + certificacoes.length > 0;
  const canais = [
    contatos.email && { r: 'E-mail', v: contatos.email, h: `mailto:${contatos.email}` },
    contatos.whatsapp && { r: 'WhatsApp', v: 'Conversar agora', h: `https://wa.me/${contatos.whatsapp}` },
    contatos.telefone && { r: 'Telefone', v: contatos.telefone, h: `tel:${contatos.telefone.replace(/\D/g, '')}` },
    contatos.endereco && { r: 'Endereço', v: contatos.endereco, h: '' },
  ].filter(Boolean) as { r: string; v: string; h: string }[];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: empresa.nome,
    description: empresa.descricaoCurta,
    ...(contatos.email ? { email: contatos.email } : {}),
    ...(contatos.redes.length ? { sameAs: contatos.redes.map((r) => r.url) } : {}),
  };

  return (
    <div className="site">
      <a className="s-pular" href="#conteudo">Pular para o conteúdo</a>
      <Cabecalho />
      <main id="conteudo">
        {/* 02 — HERO · Atenção */}
        <section className="s-hero" aria-labelledby="h-hero">
          <div className="s-wrap s-hero-grid">
            <div className="s-hero-txt">
              <p className="s-selo">{hero.selo}</p>
              <h1 id="h-hero">{hero.titulo}</h1>
              <p className="s-lead">{hero.subtitulo}</p>
              <div className="s-acoes">
                <Link className="s-btn" href={hero.ctaPrincipal.href}>{hero.ctaPrincipal.rotulo}</Link>
                <a className="s-btn s-btn-ghost" href={hero.ctaSecundario.href}>{hero.ctaSecundario.rotulo}</a>
              </div>
            </div>
            <figure className="s-cartao" aria-label="Exemplo ilustrativo de sugestão da semana">
              <p className="s-cartao-topo">Sugestão da semana <span>exemplo ilustrativo</span></p>
              <h2 className="s-cartao-t">Uma carta curta, sem motivo especial</h2>
              <p className="s-cartao-j">
                <strong>Por que agora:</strong> faz tempo desde o último gesto para essa pessoa, e cartas estão entre as preferências dela.
              </p>
              <div className="s-cartao-campo">
                <span>Seu toque pessoal (obrigatório)</span>
                <em>“Lembrei de quando…”</em>
              </div>
              <p className="s-cartao-rodape">O gesto só fica pronto depois que você escreve a sua parte.</p>
            </figure>
          </div>
        </section>

        {/* 03 — SOBRE · Interesse */}
        <section id="sobre" className="s-sec" aria-labelledby="h-sobre">
          <div className="s-wrap s-duas">
            <div>
              <p className="s-eyebrow">Sobre</p>
              <h2 id="h-sobre">{sobre.titulo}</h2>
              {sobre.paragrafos.map((p) => <p key={p}>{p}</p>)}
              {sobre.missao && <p><strong>Missão.</strong> {sobre.missao}</p>}
              {sobre.visao && <p><strong>Visão.</strong> {sobre.visao}</p>}
              {empresa.fundacao && <p className="s-peq">Desde {empresa.fundacao}.</p>}
            </div>
            <div>
              <h3 className="s-sub">{sobre.valoresTitulo}</h3>
              <dl className="s-valores">
                {sobre.valores.map((v) => (
                  <div key={v.nome}>
                    <dt>{v.nome}</dt>
                    <dd>{v.texto}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* 04 — SOLUÇÕES */}
        <section id="solucoes" className="s-sec s-sec-alt" aria-labelledby="h-solucoes">
          <div className="s-wrap">
            <p className="s-eyebrow">Como funciona</p>
            <h2 id="h-solucoes">Quatro peças, um mesmo cuidado</h2>
            <p className="s-intro">
              Nesta fase de validação, os lembretes são preparados e enviados manualmente por nós; a automação vem depois de comprovarmos que ela não tira a autenticidade.
            </p>
            <div className="s-solucoes">
              {solucoes.map((s) => (
                <article key={s.id} className="s-solucao" id={s.id}>
                  <h3>{s.nome}</h3>
                  <p>{s.descricao}</p>
                  <p className="s-problema"><span>Resolve</span> {s.problema}</p>
                  <ul>
                    {s.beneficios.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                  <p className="s-dif"><strong>Diferencial:</strong> {s.diferencial}</p>
                  <Link className="s-link" href={s.cta.href}>{s.cta.rotulo} →</Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 05 — DIFERENCIAIS */}
        <section id="diferenciais" className="s-sec" aria-labelledby="h-dif">
          <div className="s-wrap">
            <p className="s-eyebrow">Diferenciais</p>
            <h2 id="h-dif">{diferenciais.titulo}</h2>
            <ol className="s-difs">
              {diferenciais.itens.map((d) => (
                <li key={d.titulo}>
                  <h3>{d.titulo}</h3>
                  <p>{d.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 06 e 07 — CASES / CREDIBILIDADE · Confiança */}
        <section id="confianca" className="s-sec s-sec-escura" aria-labelledby="h-conf">
          <div className="s-wrap">
            <p className="s-eyebrow">Validação e credibilidade</p>
            <h2 id="h-conf">{validacao.titulo}</h2>
            <p className="s-intro">{validacao.intro}</p>
            <ol className="s-hip">
              {validacao.hipoteses.map((h) => (
                <li key={h.numero}>
                  <span className="s-num">{h.numero}</span>
                  <h3>{h.titulo}</h3>
                  <p><strong>Meta:</strong> {h.meta}</p>
                  <p className="s-peq">{h.como}</p>
                </li>
              ))}
            </ol>
            <p className="s-parada">{validacao.regraDeParada}</p>

            {temCredenciais && (
              <div className="s-cred">
                {cases.map((c) => (
                  <article key={c.titulo}>
                    <h3>{c.titulo}</h3><p>{c.contexto}</p>
                    {c.resultado && <p><strong>{c.resultado}</strong></p>}
                  </article>
                ))}
                {depoimentos.map((d) => (
                  <blockquote key={d.autor}>
                    <p>“{d.texto}”</p>
                    <footer>{d.autor}{d.funcao ? `, ${d.funcao}` : ''}</footer>
                  </blockquote>
                ))}
                {[...parceiros.map((p) => p.nome), ...certificacoes.map((c) => c.nome)].map((n) => (
                  <p key={n} className="s-selo-cred">{n}</p>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 08 — CTA · Ação */}
        <section className="s-cta" aria-labelledby="h-cta">
          <div className="s-wrap s-cta-in">
            <div>
              <h2 id="h-cta">{ctaFinal.titulo}</h2>
              <p>{ctaFinal.texto}</p>
            </div>
            <div className="s-acoes">
              <Link className="s-btn s-btn-claro" href={ctaFinal.ctaPrincipal.href}>{ctaFinal.ctaPrincipal.rotulo}</Link>
              <a className="s-btn s-btn-ghost-claro" href={ctaFinal.ctaSecundario.href}>{ctaFinal.ctaSecundario.rotulo}</a>
            </div>
          </div>
        </section>

        {/* 09 — CONTATO */}
        <section id="contato" className="s-sec" aria-labelledby="h-contato">
          <div className="s-wrap s-duas">
            <div>
              <p className="s-eyebrow">Contato</p>
              <h2 id="h-contato">{contatoTexto.titulo}</h2>
              <p>{contatoTexto.texto}</p>
              {canais.length > 0 && (
                <ul className="s-canais">
                  {canais.map((c) => (
                    <li key={c.r}>
                      <span>{c.r}</span>
                      {c.h ? <a href={c.h}>{c.v}</a> : c.v}
                    </li>
                  ))}
                </ul>
              )}
              {contatos.redes.length > 0 && (
                <ul className="s-canais">
                  {contatos.redes.map((r) => (
                    <li key={r.url}><a href={r.url} target="_blank" rel="noopener noreferrer">{r.nome}</a></li>
                  ))}
                </ul>
              )}
            </div>
            <FormularioContato assuntos={contatoTexto.assuntos} />
          </div>
        </section>
      </main>
      <Rodape />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </div>
  );
}
