import type { Metadata } from 'next';
import { Cabecalho, Rodape } from '@/src/site/Estrutura';
import { contatos, empresa } from '@/src/site/conteudo';
import '../site.css';

export const metadata: Metadata = {
  title: 'Política de privacidade',
  description: `Como ${empresa.nome} trata dados pessoais: o que coletamos, para quê e como exercer seus direitos.`,
  alternates: { canonical: '/privacidade' },
};

export default function Privacidade() {
  return (
    <div className="site">
      <Cabecalho />
      <main id="conteudo" className="s-wrap s-texto">
        <h1>Política de privacidade</h1>
        <p className="s-aviso">
          Versão preliminar, baseada nos princípios do produto. Deve passar por
          revisão jurídica e ter o controlador identificado antes da publicação definitiva.
        </p>

        <h2>Quem somos</h2>
        <p>
          {empresa.razaoSocial ?? empresa.nome}
          {empresa.cnpj ? `, CNPJ ${empresa.cnpj}` : ''} é a responsável pelos dados tratados neste site.
          {contatos.email
            ? ` Fale conosco em ${contatos.email}.`
            : ' Para qualquer pedido sobre seus dados, use o formulário de contato do site.'}
        </p>

        <h2>Princípios</h2>
        <ul>
          <li>Dados de uma pessoa querida só são usados com o consentimento explícito dela.</li>
          <li>Ela pode ver, editar e apagar suas informações a qualquer momento, pelo portal.</li>
          <li>Não usamos localização, redes sociais nem conversas.</li>
          <li>Deixamos claro o que é lembrado, por quê e como remover.</li>
        </ul>

        <h2>Dados que coletamos</h2>
        <ul>
          <li><strong>Formulário de contato:</strong> nome, e-mail, assunto e mensagem, usados apenas para responder você.</li>
          <li><strong>Conta no serviço:</strong> dados de cadastro e as informações que você registra sobre pessoas queridas.</li>
          <li><strong>Portal da pessoa querida:</strong> consentimento, preferências e datas que ela mesma informar.</li>
        </ul>

        <h2>Seus direitos</h2>
        <p>
          Nos termos da Lei Geral de Proteção de Dados (Lei 13.709/2018), você pode pedir confirmação do tratamento, acesso, correção, anonimização, eliminação e revogação do consentimento.
        </p>

        <h2>Prazo de guarda</h2>
        <p>Prazos de retenção ainda não foram definidos e serão informados aqui na versão definitiva.</p>
      </main>
      <Rodape />
    </div>
  );
}
