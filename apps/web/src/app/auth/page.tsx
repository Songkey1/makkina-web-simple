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
import { Loader2, Zap } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { type ComponentProps, useState } from 'react';

type AuthTab = 'login' | 'signup';
type FormSubmitHandler = NonNullable<ComponentProps<'form'>['onSubmit']>;

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

const LOGIN_ERROR_MESSAGE = '이메일 또는 비밀번호가 올바르지 않습니다.';
const SIGNUP_ERROR_MESSAGE = '회원가입에 실패했습니다. 입력 정보를 확인해 주세요.';
const SIGNUP_CONFLICT_ERROR_MESSAGE = '이미 사용 중인 이메일입니다.';
const NETWORK_ERROR_MESSAGE = '네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.';

export default function AuthPage() {
  const router = useRouter();
  const [tab, setTab] = useState<AuthTab>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTabChange = (nextTab: AuthTab) => {
    setTab(nextTab);
    setError('');
  };

  const handleSubmit: FormSubmitHandler = async (event) => {
    event.preventDefault();
    setError('');
    setIsLoading(true);

    const isSignup = tab === 'signup';
    const endpoint = isSignup ? '/api/auth/sign-up/email' : '/api/auth/sign-in/email';
    const fallbackError = isSignup ? SIGNUP_ERROR_MESSAGE : LOGIN_ERROR_MESSAGE;
    const body = isSignup ? { email, password, name } : { email, password };

    try {
      const response = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        if (isSignup && response.status === 409) {
          setError(SIGNUP_CONFLICT_ERROR_MESSAGE);
        } else {
          setError(fallbackError);
        }

        return;
      }

      router.push('/dashboard');
    } catch {
      setError(NETWORK_ERROR_MESSAGE);
    } finally {
      setIsLoading(false);
    }
  };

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
              onClick={() => handleTabChange('login')}
              disabled={isLoading}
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
              onClick={() => handleTabChange('signup')}
              disabled={isLoading}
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
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            {tab === 'signup' ? (
              <Input
                required
                placeholder="이름"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                disabled={isLoading}
              />
            ) : null}
            <Input
              required
              placeholder="이메일"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              onInvalid={(event) => {
                const input = event.currentTarget;
                if (input.validity.valueMissing) {
                  input.setCustomValidity('이메일을 입력해 주세요.');
                } else if (input.validity.typeMismatch) {
                  input.setCustomValidity(
                    "올바른 이메일 형식으로 입력해 주세요. ('@'를 포함해야 합니다)",
                  );
                } else {
                  input.setCustomValidity('');
                }
              }}
              onInput={(event) => event.currentTarget.setCustomValidity('')}
              disabled={isLoading}
            />
            <Input
              required
              minLength={8}
              placeholder="비밀번호"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              onInvalid={(event) => {
                const input = event.currentTarget;
                if (input.validity.valueMissing) {
                  input.setCustomValidity('비밀번호를 입력해 주세요.');
                } else if (input.validity.tooShort) {
                  input.setCustomValidity(
                    `비밀번호는 최소 8자 이상이어야 합니다. (현재 ${input.value.length}자)`,
                  );
                } else {
                  input.setCustomValidity('');
                }
              }}
              onInput={(event) => event.currentTarget.setCustomValidity('')}
              disabled={isLoading}
            />
            {error ? <p className="text-center text-sm text-destructive">{error}</p> : null}
          </CardContent>
          <CardFooter>
            <Button className="w-full" type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  처리 중...
                </>
              ) : tab === 'login' ? (
                '로그인'
              ) : (
                '회원가입'
              )}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </main>
  );
}
