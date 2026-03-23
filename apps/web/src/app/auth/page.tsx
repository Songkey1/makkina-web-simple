'use client';

import { MakinnaLogo } from '@/components/MakinnaLogo';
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
import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { type ComponentProps, useEffect, useState } from 'react';

type AuthTab = 'login' | 'signup';
type FormSubmitHandler = NonNullable<ComponentProps<'form'>['onSubmit']>;

const API_BASE = process.env.NEXT_PUBLIC_API_URL?.trim() || '';

const LOGIN_ERROR_MESSAGE = '이메일 또는 비밀번호가 올바르지 않습니다.';
const SIGNUP_ERROR_MESSAGE = '회원가입에 실패했습니다. 입력 정보를 확인해 주세요.';
const SIGNUP_CONFLICT_ERROR_MESSAGE = '이미 사용 중인 이메일입니다.';
const NETWORK_ERROR_MESSAGE = '네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.';

const STORAGE_KEY_EMAIL = 'makinna_saved_email';
const STORAGE_KEY_PASSWORD = 'makinna_saved_password';
const STORAGE_KEY_REMEMBER_EMAIL = 'makinna_remember_email';
const STORAGE_KEY_REMEMBER_PASSWORD = 'makinna_remember_password';

export default function AuthPage() {
  const router = useRouter();
  const [tab, setTab] = useState<AuthTab>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [rememberEmail, setRememberEmail] = useState(false);
  const [rememberPassword, setRememberPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const savedRememberEmail = localStorage.getItem(STORAGE_KEY_REMEMBER_EMAIL) === 'true';
    const savedRememberPassword = localStorage.getItem(STORAGE_KEY_REMEMBER_PASSWORD) === 'true';
    setRememberEmail(savedRememberEmail);
    setRememberPassword(savedRememberPassword);
    if (savedRememberEmail) {
      setEmail(localStorage.getItem(STORAGE_KEY_EMAIL) ?? '');
    }
    if (savedRememberPassword) {
      setPassword(localStorage.getItem(STORAGE_KEY_PASSWORD) ?? '');
    }
  }, []);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isKakaoLoading, setIsKakaoLoading] = useState(false);
  const [isNaverLoading, setIsNaverLoading] = useState(false);
  const [isFacebookLoading, setIsFacebookLoading] = useState(false);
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

      if (!isSignup) {
        localStorage.setItem(STORAGE_KEY_REMEMBER_EMAIL, String(rememberEmail));
        localStorage.setItem(STORAGE_KEY_REMEMBER_PASSWORD, String(rememberPassword));
        if (rememberEmail) {
          localStorage.setItem(STORAGE_KEY_EMAIL, email);
        } else {
          localStorage.removeItem(STORAGE_KEY_EMAIL);
        }
        if (rememberPassword) {
          localStorage.setItem(STORAGE_KEY_PASSWORD, password);
        } else {
          localStorage.removeItem(STORAGE_KEY_PASSWORD);
        }
      }

      router.push('/dashboard');
    } catch {
      setError(NETWORK_ERROR_MESSAGE);
    } finally {
      setIsLoading(false);
    }
  };

  const isSocialLoading = isGoogleLoading || isKakaoLoading || isNaverLoading || isFacebookLoading;

  const handleSocialSignIn = async (provider: 'google' | 'kakao' | 'naver' | 'facebook') => {
    const loaderMap = {
      google: setIsGoogleLoading,
      kakao: setIsKakaoLoading,
      naver: setIsNaverLoading,
      facebook: setIsFacebookLoading,
    };
    const setLoading = loaderMap[provider];
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_BASE}/api/auth/sign-in/social`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          provider,
          callbackURL: `${typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000'}/dashboard`,
        }),
      });

      if (!response.ok) {
        const labelMap = {
          google: 'Google',
          kakao: '카카오',
          naver: '네이버',
          facebook: 'Facebook',
        };
        const label = labelMap[provider];
        setError(`${label} 로그인에 실패했습니다. 잠시 후 다시 시도해 주세요.`);
        return;
      }

      const data = (await response.json()) as { url?: string };

      if (data.url) {
        window.location.href = data.url;
      }
    } catch {
      setError(NETWORK_ERROR_MESSAGE);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <Card className="w-full max-w-md border-border/80 bg-card/95 shadow-xl shadow-black/10 dark:shadow-black/35">
        <CardHeader className="space-y-4">
          <div className="mx-auto flex items-center gap-2.5 text-lg font-semibold">
            <MakinnaLogo size={26} />
            <span>MAKINNA</span>
          </div>
          {/* 탭 리스트 */}
          <div className="flex rounded-xl border border-border/70 bg-muted/70 p-1.5">
            <button
              type="button"
              onClick={() => handleTabChange('login')}
              disabled={isLoading}
              className={cn(
                'flex-1 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
                tab === 'login'
                  ? 'border border-border/60 bg-card/95 text-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-background/40 hover:text-foreground',
              )}
            >
              로그인
            </button>
            <button
              type="button"
              onClick={() => handleTabChange('signup')}
              disabled={isLoading}
              className={cn(
                'flex-1 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
                tab === 'signup'
                  ? 'border border-border/60 bg-card/95 text-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-background/40 hover:text-foreground',
              )}
            >
              회원가입
            </button>
          </div>
          <div className="space-y-1 text-center">
            <CardTitle>{tab === 'login' ? '로그인' : '회원가입'}</CardTitle>
            <CardDescription>
              {tab === 'login'
                ? '아이디어에 신을 내려보내는 여정을 다시 시작하세요.'
                : '새 계정을 만들고 첫 프로젝트를 시작하세요.'}
            </CardDescription>
          </div>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            {tab === 'signup' ? (
              <Input
                required
                name="name"
                autoComplete="name"
                placeholder="이름"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                disabled={isLoading}
              />
            ) : null}
            <Input
              required
              name="email"
              autoComplete="email"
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
              name="password"
              autoComplete={tab === 'login' ? 'current-password' : 'new-password'}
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
            {tab === 'login' ? (
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
                  <input
                    type="checkbox"
                    checked={rememberEmail}
                    onChange={(e) => setRememberEmail(e.target.checked)}
                    className="accent-primary"
                  />
                  아이디 저장
                </label>
                <label className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
                  <input
                    type="checkbox"
                    checked={rememberPassword}
                    onChange={(e) => setRememberPassword(e.target.checked)}
                    className="accent-primary"
                  />
                  비밀번호 저장
                </label>
              </div>
            ) : null}
            {error ? (
              <p className="rounded-lg border border-destructive/25 bg-destructive/10 px-3 py-2 text-center text-sm text-destructive">
                {error}
              </p>
            ) : null}
          </CardContent>
          <CardFooter className="flex flex-col gap-3">
            <Button className="w-full" type="submit" disabled={isLoading || isSocialLoading}>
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
            <div className="relative w-full">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border/70" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-card px-2 text-muted-foreground">또는</span>
              </div>
            </div>
            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={() => handleSocialSignIn('google')}
              disabled={isLoading || isSocialLoading}
            >
              {isGoogleLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <svg
                  className="mr-2 h-4 w-4"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
              )}
              Google로 계속하기
            </Button>
            <Button
              type="button"
              className="w-full border-0 font-medium"
              style={{ background: '#FEE500', color: '#191919' }}
              onClick={() => handleSocialSignIn('kakao')}
              disabled={isLoading || isSocialLoading}
            >
              {isKakaoLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <svg
                  className="mr-2 h-4 w-4"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M12 3C6.48 3 2 6.54 2 10.84c0 2.76 1.84 5.19 4.6 6.57-.2.73-.73 2.64-.84 3.05-.13.51.19.5.4.37.16-.11 2.6-1.77 3.65-2.49.7.1 1.42.16 2.19.16 5.52 0 10-3.54 10-7.66C22 6.54 17.52 3 12 3z"
                    fill="#191919"
                  />
                </svg>
              )}
              카카오로 계속하기
            </Button>
            <Button
              type="button"
              className="w-full border-0 font-medium"
              style={{ background: '#03C75A', color: '#fff' }}
              onClick={() => handleSocialSignIn('naver')}
              disabled={isLoading || isSocialLoading}
            >
              {isNaverLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <svg
                  className="mr-2 h-4 w-4"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path d="M16.27 12.27 7.44 3H3v18h4.73V12.73L16.56 21H21V3h-4.73z" fill="#fff" />
                </svg>
              )}
              네이버로 계속하기
            </Button>
            <Button
              type="button"
              className="w-full border-0 font-medium"
              style={{ background: '#1877F2', color: '#fff' }}
              onClick={() => handleSocialSignIn('facebook')}
              disabled={isLoading || isSocialLoading}
            >
              {isFacebookLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <svg
                  className="mr-2 h-4 w-4"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M24 12.073c0-6.627-5.373-12-12-12S0 5.446 0 12.073c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
                    fill="#fff"
                  />
                </svg>
              )}
              Facebook으로 계속하기
            </Button>
          </CardFooter>
        </form>
      </Card>
    </main>
  );
}
