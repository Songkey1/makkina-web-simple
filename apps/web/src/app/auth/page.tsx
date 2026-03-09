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
import { Input } from '@/components/ui/input';
import { cn } from '@/components/ui/utils';
import { Zap } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

type AuthTab = 'login' | 'signup';

export default function AuthPage() {
  const router = useRouter();
  const [tab, setTab] = useState<AuthTab>('login');

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-4">
          <div className="mx-auto flex items-center gap-2 text-lg font-semibold">
            <Zap className="h-5 w-5 text-yellow-400" />
            <span>서비스갓</span>
          </div>
          {/* 탭 리스트 */}
          <div className="flex rounded-lg border bg-muted p-1">
            <button
              type="button"
              onClick={() => setTab('login')}
              className={cn(
                'flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
                tab === 'login'
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              로그인
            </button>
            <button
              type="button"
              onClick={() => setTab('signup')}
              className={cn(
                'flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
                tab === 'signup'
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              회원가입
            </button>
          </div>
          <div className="space-y-1 text-center">
            <CardTitle>{tab === 'login' ? '로그인' : '회원가입'}</CardTitle>
            <CardDescription>
              {tab === 'login'
                ? '아이디어를 제품으로 만드는 여정을 다시 시작하세요.'
                : '새 계정을 만들고 첫 프로젝트를 시작하세요.'}
            </CardDescription>
          </div>
        </CardHeader>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            router.push('/dashboard');
          }}
        >
          <CardContent className="space-y-4">
            {tab === 'signup' ? <Input required placeholder="이름" type="text" /> : null}
            <Input required placeholder="이메일" type="email" />
            <Input required minLength={8} placeholder="비밀번호" type="password" />
          </CardContent>
          <CardFooter>
            <Button className="w-full" type="submit">
              {tab === 'login' ? '로그인' : '회원가입'}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </main>
  );
}
