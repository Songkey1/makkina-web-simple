'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { AlertCircle, RefreshCw } from 'lucide-react';

type AgentErrorProps = {
  message?: string;
} & Partial<Record<'onRetry', () => void>>;

export function AgentError({
  message = 'AI 분석 중 오류가 발생했습니다',
  onRetry,
}: AgentErrorProps) {
  return (
    <Card className="border-rose-200 bg-rose-50/60 text-rose-900 shadow-none">
      <CardHeader className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-100 text-rose-600">
            <AlertCircle className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <CardTitle className="text-lg">에이전트 실행 오류</CardTitle>
            <CardDescription className="text-rose-700">
              요청을 처리하는 중 문제가 발생했습니다.
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-lg border border-rose-200 bg-white/80 px-4 py-3 text-sm text-rose-700">
          {message}
        </div>
      </CardContent>
      {onRetry ? (
        <CardFooter>
          <Button className="w-full sm:w-auto" onClick={onRetry} variant="outline">
            <RefreshCw className="h-4 w-4" />
            다시 시도
          </Button>
        </CardFooter>
      ) : null}
    </Card>
  );
}
