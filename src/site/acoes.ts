'use server';

import { criarClienteAnon } from '@/src/lib/supabase/anon';
import { assuntosValidos, validarContato } from './validacao';

export type EstadoContato = {
  ok: boolean;
  mensagem: string;
  erros?: Partial<Record<string, string>>;
};

export async function enviarContato(
  _anterior: EstadoContato,
  formData: FormData,
): Promise<EstadoContato> {
  // Campo-isca: humanos não o veem; robôs costumam preencher.
  if (String(formData.get('site') ?? '').trim() !== '') {
    return { ok: true, mensagem: 'Mensagem enviada. Obrigado!' };
  }

  const { valores, erros } = validarContato(
    {
      nome: String(formData.get('nome') ?? ''),
      email: String(formData.get('email') ?? ''),
      assunto: String(formData.get('assunto') ?? ''),
      mensagem: String(formData.get('mensagem') ?? ''),
      consentimento: formData.get('consentimento') === 'on',
    },
    assuntosValidos,
  );

  if (Object.keys(erros).length > 0) {
    return { ok: false, mensagem: 'Confira os campos destacados.', erros };
  }

  try {
    const { error } = await criarClienteAnon()
      .from('contato_site')
      .insert(valores);
    if (error) throw error;
  } catch {
    return {
      ok: false,
      mensagem:
        'Não conseguimos enviar agora. Tente novamente em instantes.',
    };
  }

  return {
    ok: true,
    mensagem: 'Mensagem enviada. Responderemos por e-mail assim que possível.',
  };
}
