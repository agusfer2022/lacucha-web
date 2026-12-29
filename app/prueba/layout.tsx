import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '../admin/admin.css';

export const metadata: Metadata = { title: 'Prueba', robots: { index: false, follow: false } };
export default function Layout({ children }: { children: ReactNode }) { return children; }
