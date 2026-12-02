import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'),
  title: {
    default: 'Gestos de Carinho — carinho constante, sem perder o toque pessoal',
    template: '%s | Gestos de Carinho',
  },
  description:
    'Lembramos e sugerimos gestos de carinho toda semana; você decide e personaliza. Consentimento explícito e sem vigilância.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Gestos de Carinho',
    title: 'Gestos de Carinho',
    description:
      'Carinho constante, sem perder o toque pessoal. O sistema sugere; você personaliza.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
