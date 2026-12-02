'use client';

import { useActionState } from 'react';
import { enviarContato, type EstadoContato } from './acoes';

const inicial: EstadoContato = { ok: false, mensagem: '' };

export function FormularioContato({ assuntos }: { assuntos: string[] }) {
  const [estado, acao, enviando] = useActionState(enviarContato, inicial);
  const erros = estado.erros ?? {};

  if (estado.ok) {
    return (
      <div className="s-form-ok" role="status">
        <h3>Recebemos sua mensagem</h3>
        <p>{estado.mensagem}</p>
      </div>
    );
  }

  return (
    <form action={acao} className="s-form" noValidate>
      {estado.mensagem && (
        <p className="s-form-erro" role="alert">
          {estado.mensagem}
        </p>
      )}

      <div className="s-campo">
        <label htmlFor="c-nome">Nome</label>
        <input id="c-nome" name="nome" autoComplete="name" required
          aria-invalid={!!erros.nome} aria-describedby={erros.nome ? 'e-nome' : undefined} />
        {erros.nome && <span id="e-nome" className="s-erro">{erros.nome}</span>}
      </div>

      <div className="s-campo">
        <label htmlFor="c-email">E-mail</label>
        <input id="c-email" name="email" type="email" autoComplete="email" required
          aria-invalid={!!erros.email} aria-describedby={erros.email ? 'e-email' : undefined} />
        {erros.email && <span id="e-email" className="s-erro">{erros.email}</span>}
      </div>

      <div className="s-campo">
        <label htmlFor="c-assunto">Assunto</label>
        <select id="c-assunto" name="assunto" defaultValue="" required
          aria-invalid={!!erros.assunto} aria-describedby={erros.assunto ? 'e-assunto' : undefined}>
          <option value="" disabled>Selecione…</option>
          {assuntos.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
        {erros.assunto && <span id="e-assunto" className="s-erro">{erros.assunto}</span>}
      </div>

      <div className="s-campo">
        <label htmlFor="c-mensagem">Mensagem</label>
        <textarea id="c-mensagem" name="mensagem" rows={5} required maxLength={2000}
          aria-invalid={!!erros.mensagem} aria-describedby={erros.mensagem ? 'e-mensagem' : undefined} />
        {erros.mensagem && <span id="e-mensagem" className="s-erro">{erros.mensagem}</span>}
      </div>

      {/* Campo-isca anti-robô: oculto para pessoas e leitores de tela. */}
      <div className="s-isca" aria-hidden="true">
        <label htmlFor="c-site">Não preencha</label>
        <input id="c-site" name="site" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="s-campo s-check">
        <input id="c-consent" name="consentimento" type="checkbox"
          aria-invalid={!!erros.consentimento}
          aria-describedby={erros.consentimento ? 'e-consent' : undefined} />
        <label htmlFor="c-consent">
          Concordo em ser contatado por e-mail sobre esta mensagem, conforme a{' '}
          <a href="/privacidade">política de privacidade</a>.
        </label>
        {erros.consentimento && (
          <span id="e-consent" className="s-erro">{erros.consentimento}</span>
        )}
      </div>

      <button className="s-btn" type="submit" disabled={enviando}>
        {enviando ? 'Enviando…' : 'Enviar mensagem'}
      </button>
    </form>
  );
}
