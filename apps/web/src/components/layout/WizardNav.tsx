'use client';

import { cn } from '@/components/ui/utils';
import { Check } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const STEPS = [
  { label: '브레인스토밍', path: 'brainstorm', step: 1 },
  { label: '제품 정의', path: 'spec', step: 2 },
  { label: '서비스 기획', path: 'planning', step: 3 },
  { label: '브랜딩', path: 'branding', step: 4 },
  { label: '마케팅', path: 'marketing', step: 5 },
  { label: '가격', path: 'pricing', step: 6 },
  { label: '내보내기', path: 'export', step: 7 },
];

export function WizardNav({ projectId }: { projectId: string }) {
  const pathname = usePathname();
  const currentIdx = STEPS.findIndex((step) => pathname.endsWith(step.path));

  return (
    <nav className="flex items-center gap-1 overflow-x-auto border-b bg-card px-6 py-3">
      {STEPS.map((step, idx) => {
        const isCompleted = idx < currentIdx;
        const isActive = idx === currentIdx;
        const href = `/project/${projectId}/${step.path}`;

        return (
          <div key={step.path} className="flex items-center gap-1">
            <Link
              href={href}
              className={cn(
                'flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors',
                isActive && 'bg-primary text-primary-foreground',
                isCompleted && 'bg-success/10 text-success hover:bg-success/20',
                !isActive && !isCompleted && 'bg-muted text-muted-foreground hover:bg-muted/80',
              )}
            >
              {isCompleted ? (
                <Check className="h-3 w-3" />
              ) : (
                <span className="flex h-4 w-4 items-center justify-center rounded-full text-[10px]">
                  {step.step}
                </span>
              )}
              {step.label}
            </Link>
            {idx < STEPS.length - 1 && (
              <div className={cn('h-px w-4', isCompleted ? 'bg-success/30' : 'bg-border')} />
            )}
          </div>
        );
      })}
    </nav>
  );
}
