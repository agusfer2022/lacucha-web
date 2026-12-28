import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { BarraMovil } from '@/components/layout/BarraMovil';
import { Footer } from '@/components/layout/Footer';
import { Nav } from '@/components/layout/Nav';
import { Cursor } from '@/components/ui/Cursor';
import { Animaciones } from '@/components/ui/Animaciones';
import { site } from '@/data/site';
import './globals.css';

const archivo = localFont({
  src: './fonts/archivo.woff2',
  variable: '--fuente',
  weight: '100 900',
  display: 'swap',
  declarations: [{ prop: 'font-stretch', value: '62% 125%' }],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.nombreLargo} | Centro de entrenamiento en Villa Urquiza y Florida`, template: `%s | ${site.nombreLargo}` },
  description: site.descripcion,
  // La versión de revisión no compite con el sitio oficial en buscadores.
  ...(process.env.NOINDEX && { robots: { index: false, follow: false } }),
  // iOS subrayaba las direcciones como si fueran links.
  formatDetection: { telephone: false, address: false },
  openGraph: { title: `${site.nombreLargo}. ${site.lema}`, description: site.descripcion, siteName: site.nombreLargo, locale: 'es_AR', type: 'website', images: ['/og.png'] },
  twitter: { card: 'summary_large_image' },
};
// Eventos y vencimientos dependen de la fecha: las páginas se regeneran cada hora.
export const revalidate = 3600;
export const viewport: Viewport = { themeColor: '#0d0b0b' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-AR" className={archivo.variable} data-scroll-behavior="smooth">
      <body>
        <a className="saltar" href="#contenido">Ir al contenido</a>
        <Nav />
        <main id="contenido" tabIndex={-1}>{children}</main>
        <Footer />
        <BarraMovil />
        <Animaciones />
        <Cursor />
      </body>
    </html>
  );
}
