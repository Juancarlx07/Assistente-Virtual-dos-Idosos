import { contatoTexto } from './conteudo';

export const assuntosValidos: string[] = contatoTexto.assuntos;

export type EntradaContato = {
  nome: string;
  email: string;
  assunto: string;
  mensagem: string;
  consentimento: boolean;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Validação pura do formulário de contato (testável sem rede). */
export function validarContato(entrada: EntradaContato, assuntos: string[]) {
  const nome = entrada.nome.trim();
  const email = entrada.email.trim();
  const mensagem = entrada.mensagem.trim();
  const erros: Partial<Record<string, string>> = {};

  if (nome.length < 2 || nome.length > 120) erros.nome = 'Informe seu nome.';
  if (!EMAIL.test(email) || email.length > 254)
    erros.email = 'Informe um e-mail válido.';
  if (!assuntos.includes(entrada.assunto))
    erros.assunto = 'Escolha um assunto.';
  if (mensagem.length < 10 || mensagem.length > 2000)
    erros.mensagem = 'Escreva entre 10 e 2000 caracteres.';
  if (!entrada.consentimento)
    erros.consentimento = 'É preciso concordar para enviarmos a resposta.';

  return {
    valores: {
      nome,
      email,
      assunto: entrada.assunto,
      mensagem,
      consentimento: entrada.consentimento,
    },
    erros,
  };
}
