import { Sidebar } from '@/components/layout/Sidebar';
import { PageAgentProvider } from '@/components/page-agent-provider';
import { FeedbackButton } from '@/components/ui/feedback-button';
import type { ReactNode } from 'react';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <main className="flex-1 overflow-auto">{children}</main>
      <FeedbackButton />
      <PageAgentProvider />
    </div>
  );
}
