import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Pregnancy Pro+',
  description: 'O Melhor App de Pré-Natal, Gestação e Acompanhamento Materno-Infantil',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
      </body>
    </html>
  );
}