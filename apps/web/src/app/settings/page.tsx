'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Loader2, Monitor, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useRouter } from 'next/navigation';
import { type FormEvent, useEffect, useState } from 'react';

type SessionUser = {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  updatedAt: string;
};

type SessionResponse = {
  user?: SessionUser | null;
};

const API_BASE = process.env.NEXT_PUBLIC_API_URL?.trim() || '';

async function getErrorMessage(response: Response, fallback: string) {
  try {
    const data: { error?: string; message?: string } = await response.json();
    return data.message ?? data.error ?? fallback;
  } catch {
    return fallback;
  }
}

export default function SettingsPage() {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const [sessionUser, setSessionUser] = useState<SessionUser | null>(null);
  const [isSessionLoading, setIsSessionLoading] = useState(true);
  const [sessionError, setSessionError] = useState('');

  const [name, setName] = useState('');
  const [profileError, setProfileError] = useState('');
  const [profileSuccess, setProfileSuccess] = useState('');
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  const [accountError, setAccountError] = useState('');
  const [isSigningOut, setIsSigningOut] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const loadSession = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/auth/session`, {
          credentials: 'include',
        });

        if (!response.ok) {
          throw new Error('session');
        }

        const data: SessionResponse = await response.json();

        if (!data.user) {
          setSessionUser(null);
          setSessionError('현재 사용자 정보를 찾을 수 없습니다. 다시 로그인해 주세요.');
          return;
        }

        setSessionUser(data.user);
        setName(data.user.name);
      } catch {
        setSessionUser(null);
        setSessionError('프로필 정보를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.');
      } finally {
        setIsSessionLoading(false);
      }
    };

    void loadSession();
  }, []);

  const handleProfileSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    setProfileError('');
    setProfileSuccess('');

    if (!trimmedName) {
      setProfileError('이름을 입력해 주세요.');
      return;
    }

    setIsSavingProfile(true);

    try {
      const response = await fetch(`${API_BASE}/api/auth/update-user`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name: trimmedName }),
      });

      if (!response.ok) {
        setProfileError(await getErrorMessage(response, '이름 저장에 실패했습니다.'));
        return;
      }

      setSessionUser((prev) => (prev ? { ...prev, name: trimmedName } : prev));
      setName(trimmedName);
      setProfileSuccess('이름이 저장되었습니다.');
    } catch {
      setProfileError('네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handlePasswordSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPasswordError('');
    setPasswordSuccess('');

    if (newPassword !== confirmPassword) {
      setPasswordError('새 비밀번호가 일치하지 않습니다.');
      return;
    }

    setIsChangingPassword(true);

    try {
      const response = await fetch(`${API_BASE}/api/auth/change-password`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ currentPassword, newPassword }),
      });

      if (!response.ok) {
        setPasswordError(await getErrorMessage(response, '비밀번호 변경에 실패했습니다.'));
        return;
      }

      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setPasswordSuccess('비밀번호가 변경되었습니다.');
    } catch {
      setPasswordError('네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsChangingPassword(false);
    }
  };

  const handleSignOut = async () => {
    setAccountError('');
    setIsSigningOut(true);

    try {
      const response = await fetch(`${API_BASE}/api/auth/sign-out`, {
        method: 'POST',
        credentials: 'include',
      });

      if (!response.ok) {
        setAccountError(await getErrorMessage(response, '로그아웃에 실패했습니다.'));
        return;
      }

      router.push('/');
    } catch {
      setAccountError('네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsSigningOut(false);
    }
  };

  return (
    <section className="mx-auto w-full max-w-2xl px-6 py-10">
      <div className="mb-8 space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">설정</h1>
        <p className="text-sm text-muted-foreground">
          계정 정보와 보안 설정을 한 곳에서 관리하세요.
        </p>
      </div>

      <div className="space-y-6">
        <Card className="border-border/80 bg-card/95 shadow-lg shadow-black/5 dark:shadow-black/20">
          <CardHeader>
            <CardTitle>프로필</CardTitle>
            <CardDescription>이름을 수정하고 현재 로그인된 이메일을 확인합니다.</CardDescription>
          </CardHeader>
          <CardContent>
            {isSessionLoading ? (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" /> 프로필 정보를 불러오는 중...
              </div>
            ) : (
              <form className="space-y-4" onSubmit={handleProfileSubmit}>
                <div className="space-y-2">
                  <label className="text-sm font-medium" htmlFor="settings-name">
                    이름
                  </label>
                  <Input
                    id="settings-name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    disabled={!sessionUser || isSavingProfile}
                    placeholder="이름을 입력하세요"
                  />
                </div>

                <div className="space-y-2">
                  <p className="text-sm font-medium">이메일</p>
                  <div className="rounded-lg border border-border/70 bg-muted/60 px-3 py-2 text-sm text-foreground">
                    {sessionUser?.email ?? '-'}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    이메일 변경 기능은 아직 제공하지 않습니다.
                  </p>
                </div>

                {sessionError ? (
                  <p className="rounded-lg border border-destructive/25 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                    {sessionError}
                  </p>
                ) : null}
                {profileError ? (
                  <p className="rounded-lg border border-destructive/25 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                    {profileError}
                  </p>
                ) : null}
                {profileSuccess ? (
                  <p className="rounded-lg border border-primary/20 bg-primary/10 px-3 py-2 text-sm text-primary">
                    {profileSuccess}
                  </p>
                ) : null}

                <Button disabled={!sessionUser || isSavingProfile || !name.trim()} type="submit">
                  {isSavingProfile ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                  저장
                </Button>
              </form>
            )}
          </CardContent>
        </Card>

        <hr className="border-border" />

        <Card className="border-border/80 bg-card/95 shadow-lg shadow-black/5 dark:shadow-black/20">
          <CardHeader>
            <CardTitle>테마</CardTitle>
            <CardDescription>화면 테마를 선택하세요.</CardDescription>
          </CardHeader>
          <CardContent>
            {mounted ? (
              <div className="flex gap-2">
                {[
                  { value: 'system', label: '시스템', icon: Monitor },
                  { value: 'light', label: '라이트', icon: Sun },
                  { value: 'dark', label: '다크', icon: Moon },
                ].map((option) => {
                  const Icon = option.icon;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setTheme(option.value)}
                      className={`flex items-center gap-2 rounded-xl border px-4 py-2 text-sm transition-colors ${
                        theme === option.value
                          ? 'border-primary/40 bg-primary/10 text-primary shadow-sm'
                          : 'border-border/80 bg-muted/35 text-muted-foreground hover:border-primary/30 hover:bg-background/40 hover:text-foreground'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {option.label}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="h-10" />
            )}
          </CardContent>
        </Card>

        <hr className="border-border" />

        <Card className="border-border/80 bg-card/95 shadow-lg shadow-black/5 dark:shadow-black/20">
          <CardHeader>
            <CardTitle>비밀번호 변경</CardTitle>
            <CardDescription>계정 보안을 위해 새로운 비밀번호로 갱신하세요.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handlePasswordSubmit}>
              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="current-password">
                  현재 비밀번호
                </label>
                <Input
                  id="current-password"
                  type="password"
                  value={currentPassword}
                  onChange={(event) => setCurrentPassword(event.target.value)}
                  disabled={isChangingPassword}
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="new-password">
                  새 비밀번호
                </label>
                <Input
                  id="new-password"
                  minLength={8}
                  type="password"
                  value={newPassword}
                  onChange={(event) => setNewPassword(event.target.value)}
                  disabled={isChangingPassword}
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="confirm-password">
                  새 비밀번호 확인
                </label>
                <Input
                  id="confirm-password"
                  minLength={8}
                  type="password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  disabled={isChangingPassword}
                  required
                />
              </div>

              {passwordError ? (
                <p className="rounded-lg border border-destructive/25 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                  {passwordError}
                </p>
              ) : null}
              {passwordSuccess ? (
                <p className="rounded-lg border border-primary/20 bg-primary/10 px-3 py-2 text-sm text-primary">
                  {passwordSuccess}
                </p>
              ) : null}

              <Button disabled={isChangingPassword} type="submit">
                {isChangingPassword ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                변경
              </Button>
            </form>
          </CardContent>
        </Card>

        <hr className="border-border" />

        <Card className="border-border/80 bg-card/95 shadow-lg shadow-black/5 dark:shadow-black/20">
          <CardHeader>
            <div className="flex items-center gap-2">
              <CardTitle>플랜 정보</CardTitle>
              <Badge variant="secondary">Free</Badge>
            </div>
            <CardDescription>현재 이용 가능한 무료 플랜 기능을 확인하세요.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>프로젝트 1개</li>
              <li>단계별 AI 생성 1회</li>
              <li>Markdown 내보내기</li>
            </ul>

            <Button disabled type="button" variant="outline">
              Pro 업그레이드 (준비 중)
            </Button>
          </CardContent>
        </Card>

        <hr className="border-border" />

        <Card className="border-border/80 bg-card/95 shadow-lg shadow-black/5 dark:shadow-black/20">
          <CardHeader>
            <CardTitle>계정</CardTitle>
            <CardDescription>세션 종료와 계정 관련 작업을 관리합니다.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button disabled={isSigningOut} onClick={handleSignOut} type="button">
                {isSigningOut ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                로그아웃
              </Button>

              <span className="w-fit" title="계정 탈퇴 기능은 준비 중입니다.">
                <Button className="text-muted-foreground" disabled type="button" variant="outline">
                  계정 탈퇴
                </Button>
              </span>
            </div>

            <p className="text-xs text-muted-foreground">계정 탈퇴 기능은 준비 중입니다.</p>
            {accountError ? (
              <p className="rounded-lg border border-destructive/25 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {accountError}
              </p>
            ) : null}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
