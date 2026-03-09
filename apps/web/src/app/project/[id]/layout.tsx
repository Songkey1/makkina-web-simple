'use client';

import { Sidebar } from '@/components/layout/Sidebar';
import { WizardNav } from '@/components/layout/WizardNav';
import { useParams } from 'next/navigation';
import type { ReactNode } from 'react';

export default function ProjectLayout({ children }: { children: ReactNode }) {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <WizardNav projectId={id} />
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
