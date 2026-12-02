import { describe, expect, it } from 'vitest';
import { validarContato } from '../src/site/validacao';

const assuntos = ['Dúvida sobre o serviço'];
const ok = {
  nome: ' Ana ',
  email: 'ana@exemplo.com',
  assunto: 'Dúvida sobre o serviço',
  mensagem: 'Gostaria de saber mais sobre o serviço.',
  consentimento: true,
};

describe('validarContato', () => {
  it('aceita entrada válida e normaliza espaços', () => {
    const r = validarContato(ok, assuntos);
    expect(r.erros).toEqual({});
    expect(r.valores.nome).toBe('Ana');
  });
  it('rejeita campos inválidos', () => {
    const r = validarContato(
      { nome: '', email: 'x', assunto: 'outro', mensagem: 'curta', consentimento: false },
      assuntos,
    );
    expect(Object.keys(r.erros).sort()).toEqual(
      ['assunto', 'consentimento', 'email', 'mensagem', 'nome'],
    );
  });
});
