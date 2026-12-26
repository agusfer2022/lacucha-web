import { notFound } from 'next/navigation';
import { SedeVista } from '@/components/views';
import { getSede, getSedes } from '@/lib/content';
import { meta } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getSedes().map((s) => ({ slug: s.id }));

export async function generateMetadata({ params }: Props) {
  const s = getSede((await params).slug);
  if (!s) return {};
  return meta(`Centro de entrenamiento en ${s.localidad}`, `La Cucha ${s.nombre}: calistenia, entrenamiento funcional y preparación física en ${s.direccion}, ${s.localidad}. Coordiná tu clase de prueba.`, `/sedes/${s.id}`);
}

export default async function Page({ params }: Props) {
  const s = getSede((await params).slug);
  if (!s) notFound();
  return <SedeVista s={s} />;
}
