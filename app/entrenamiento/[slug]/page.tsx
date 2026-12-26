import { notFound } from 'next/navigation';
import { DisciplinaVista } from '@/components/views';
import { getDisciplina, getDisciplinas } from '@/lib/content';
import { meta } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getDisciplinas().map((d) => ({ slug: d.id }));

export async function generateMetadata({ params }: Props) {
  const d = getDisciplina((await params).slug);
  if (!d) return {};
  return meta(`${d.nombre} en Villa Urquiza y Vicente López`, `${d.resumen} Entrená en La Cucha.`, `/entrenamiento/${d.id}`);
}

export default async function Page({ params }: Props) {
  const d = getDisciplina((await params).slug);
  if (!d) notFound();
  return <DisciplinaVista d={d} />;
}
