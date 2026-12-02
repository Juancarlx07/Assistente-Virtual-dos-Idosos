import Link from 'next/link';
import { contatos, empresa, navegacao } from './conteudo';
import { MenuMobile } from './MenuMobile';

export function Cabecalho() {
  const cta = { rotulo: 'Fale com a gente', href: '/#contato' };
  const itens = navegacao.map((n) => ({ ...n, href: `/${n.href}` }));
  return (
    <header className="s-header">
      <div className="s-wrap s-header-in">
        <Link href="/" className="s-logo" aria-label={`${empresa.nome} — início`}>
          <span className="s-logo-marca" aria-hidden="true" />
          {empresa.nome}
        </Link>
        <nav className="s-nav" aria-label="Principal">
          <ul>
            {itens.map((i) => (
              <li key={i.href}><a href={i.href}>{i.rotulo}</a></li>
            ))}
          </ul>
        </nav>
        <div className="s-header-acoes">
          <Link className="s-link-entrar" href="/entrar">Entrar</Link>
          <a className="s-btn s-btn-sm" href={cta.href}>{cta.rotulo}</a>
        </div>
        <MenuMobile itens={itens} cta={cta} />
      </div>
    </header>
  );
}

export function Rodape() {
  const ano = new Date().getFullYear();
  return (
    <footer className="s-footer">
      <div className="s-wrap s-footer-grid">
        <div>
          <p className="s-logo s-logo-claro">
            <span className="s-logo-marca" aria-hidden="true" />
            {empresa.nome}
          </p>
          <p className="s-footer-txt">{empresa.descricaoCurta}</p>
          {empresa.razaoSocial && (
            <p className="s-footer-peq">
              {empresa.razaoSocial}
              {empresa.cnpj ? ` · CNPJ ${empresa.cnpj}` : ''}
            </p>
          )}
        </div>
        <nav aria-label="Rodapé">
          <h2 className="s-footer-t">Navegação</h2>
          <ul>
            {navegacao.map((n) => (
              <li key={n.href}><a href={`/${n.href}`}>{n.rotulo}</a></li>
            ))}
            <li><Link href="/entrar">Entrar</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="s-footer-t">Contato</h2>
          <ul>
            {contatos.email && (
              <li><a href={`mailto:${contatos.email}`}>{contatos.email}</a></li>
            )}
            {contatos.whatsapp && (
              <li><a href={`https://wa.me/${contatos.whatsapp}`}>WhatsApp</a></li>
            )}
            {contatos.telefone && <li>{contatos.telefone}</li>}
            {contatos.endereco && <li>{contatos.endereco}</li>}
            {contatos.redes.map((r) => (
              <li key={r.url}>
                <a href={r.url} rel="noopener noreferrer" target="_blank">{r.nome}</a>
              </li>
            ))}
            <li><a href="/#contato">Enviar mensagem</a></li>
          </ul>
        </div>
      </div>
      <div className="s-wrap s-footer-base">
        <span>© {ano} {empresa.razaoSocial ?? empresa.nome}. Todos os direitos reservados.</span>
        <Link href="/privacidade">Política de privacidade</Link>
      </div>
    </footer>
  );
}
