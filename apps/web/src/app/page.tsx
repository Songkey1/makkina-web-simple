'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  ArrowRight,
  Brain,
  DollarSign,
  Download,
  FileText,
  Github,
  type LucideIcon,
  Megaphone,
  Sparkles,
  Zap,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const features: Array<{
  step: string;
  icon: LucideIcon;
  title: string;
  description: string;
}> = [
  {
    step: '01',
    icon: Brain,
    title: '브레인스토밍',
    description:
      '머릿속에 있는 아이디어를 꺼내세요. 서비스갓이 타겟, 문제, 솔루션을 구조화해서 방향을 잡아드립니다.',
  },
  {
    step: '02',
    icon: FileText,
    title: '제품 스펙',
    description:
      "'뭘 만들어야 하지?'에서 '이걸 만들면 되겠다'로. 핵심 기능 목록과 유저 스토리를 자동으로 초안 작성합니다.",
  },
  {
    step: '03',
    icon: Megaphone,
    title: '마케팅 카피',
    description:
      '랜딩 페이지 문구, SNS 카피, 원페이저까지. 마케터 없이도 설득력 있는 카피를 바로 쓸 수 있습니다.',
  },
  {
    step: '04',
    icon: DollarSign,
    title: '가격 전략',
    description:
      '얼마를 받아야 할지 막막하셨죠? 서비스 특성에 맞는 가격 구조와 플랜 옵션을 제안해드립니다.',
  },
  {
    step: '05',
    icon: Download,
    title: '문서 내보내기',
    description:
      '완성된 기획 문서를 Notion, PDF, Markdown으로 바로 출력. 투자자 미팅이든, 개발자 온보딩이든 바로 쓸 수 있습니다.',
  },
];

export default function HomePage() {
  const router = useRouter();
  const [email, setEmail] = useState('');

  return (
    <div
      className="relative min-h-screen"
      style={{
        background: '#080c14',
        color: '#f8fafc',
        fontFamily: "'Noto Sans KR', sans-serif",
      }}
    >
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(245,158,11,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.035) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 40% at 50% -5%, rgba(245,158,11,0.18), transparent)',
        }}
      />

      <div className="relative z-10">
        <header
          className="sticky top-0 z-50 border-b"
          style={{
            borderColor: 'rgba(255,255,255,0.06)',
            background: 'rgba(8,12,20,0.85)',
            backdropFilter: 'blur(12px)',
          }}
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <div className="flex items-center gap-3 font-semibold tracking-tight">
              <div
                className="flex h-9 w-9 items-center justify-center rounded-xl"
                style={{
                  background: 'linear-gradient(135deg, #F59E0B, #FBBF24)',
                  boxShadow: '0 0 28px rgba(245,158,11,0.45)',
                }}
              >
                <Zap className="h-4 w-4" style={{ color: '#05070c' }} />
              </div>
              서비스갓
            </div>

            <nav className="flex items-center gap-3">
              <Button
                asChild
                variant="ghost"
                size="sm"
                className="hover:bg-transparent"
                style={{ color: '#94a3b8' }}
              >
                <Link href="/auth">로그인</Link>
              </Button>

              <Button
                asChild
                size="sm"
                className="border-0"
                style={{
                  background: 'linear-gradient(135deg, #F59E0B, #FBBF24)',
                  color: '#05070c',
                }}
              >
                <Link href="/auth">무료로 시작하기</Link>
              </Button>
            </nav>
          </div>
        </header>

        <main>
          <section className="py-28 md:py-40">
            <div className="mx-auto max-w-5xl px-6 text-center">
              <div
                className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm"
                style={{
                  background: 'rgba(245,158,11,0.1)',
                  borderColor: 'rgba(245,158,11,0.25)',
                  color: '#FBBF24',
                }}
              >
                <Sparkles className="h-4 w-4" />
                혼자 만드는 서비스의 첫 번째 공동창업자
              </div>

              <h1 className="mt-8 text-5xl font-extrabold leading-[1.08] tracking-tight md:text-7xl">
                아이디어만 있으면,
                <br />
                나머지는{' '}
                <span
                  style={{
                    background: 'linear-gradient(90deg, #F59E0B, #FBBF24, #FDE68A)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  서비스갓이
                </span>
                <br />
                한다.
              </h1>

              <p
                className="mx-auto mt-7 max-w-3xl text-base leading-8 md:text-lg"
                style={{ color: '#94a3b8' }}
              >
                브레인스토밍부터 가격 전략까지 - 팀 없이도, 컨설턴트 없이도 제대로 된 서비스를
                만듭니다.
              </p>

              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  router.push('/auth');
                }}
                className="mt-11"
              >
                <div className="mx-auto flex w-full max-w-xl flex-col gap-3 sm:flex-row">
                  <Input
                    type="email"
                    placeholder="이메일 주소"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="h-12"
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      borderColor: 'rgba(255,255,255,0.1)',
                      color: '#f8fafc',
                    }}
                  />
                  <Button
                    type="submit"
                    className="h-12 shrink-0 border-0 px-6"
                    style={{
                      background: 'linear-gradient(135deg, #F59E0B, #FBBF24)',
                      color: '#05070c',
                    }}
                  >
                    무료 시작
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </div>
                <p className="mt-3 text-sm" style={{ color: '#94a3b8' }}>
                  신용카드 불필요 · 무료로 시작
                </p>
              </form>
            </div>
          </section>

          <section className="pb-20">
            <div className="mx-auto max-w-6xl px-6">
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="text-3xl font-bold md:text-4xl">5단계로 아이디어를 서비스로</h2>
                <p className="mt-4" style={{ color: '#94a3b8' }}>
                  막막한 기획 과정을 AI 워크플로우로 나눠서, 생각을 실행 가능한 문서와 전략으로
                  바꿉니다.
                </p>
              </div>

              <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
                {features.map(({ step, icon: Icon, title, description }) => (
                  <div
                    key={step}
                    className={`group relative overflow-hidden rounded-2xl p-6 transition duration-300 hover:-translate-y-1 ${step === '05' ? 'lg:col-start-2' : ''}`}
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.07)',
                    }}
                  >
                    <div
                      className="pointer-events-none absolute inset-x-7 top-0 h-20 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                      style={{ background: 'rgba(245,158,11,0.22)' }}
                    />
                    <div
                      className="absolute right-6 top-6 font-mono text-xs tracking-[0.24em]"
                      style={{ color: '#475569' }}
                    >
                      {step}
                    </div>

                    <div
                      className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl"
                      style={{
                        background: 'rgba(245,158,11,0.16)',
                        border: '1px solid rgba(245,158,11,0.28)',
                      }}
                    >
                      <Icon className="h-5 w-5" style={{ color: '#FBBF24' }} />
                    </div>

                    <h3 className="text-xl font-semibold" style={{ color: '#f8fafc' }}>
                      {title}
                    </h3>
                    <p className="mt-3 text-sm leading-7" style={{ color: '#94a3b8' }}>
                      {description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="pb-24">
            <div
              className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-3xl p-12 md:flex-row md:items-center"
              style={{
                background: 'linear-gradient(135deg, rgba(245,158,11,0.2), rgba(251,191,36,0.08))',
                border: '1px solid rgba(245,158,11,0.35)',
              }}
            >
              <div>
                <h2 className="text-3xl font-bold leading-tight md:text-4xl">
                  이번 주 안에, 아이디어를
                  <br />
                  실행 가능한 계획으로 바꿔보세요.
                </h2>
                <p className="mt-3" style={{ color: '#fde68a' }}>
                  지금 시작하면 오늘 안에 첫 서비스 초안까지 완성할 수 있습니다.
                </p>
              </div>
              <Button
                asChild
                size="lg"
                className="border-0 px-7"
                style={{
                  background: 'linear-gradient(135deg, #F59E0B, #FBBF24)',
                  color: '#05070c',
                }}
              >
                <Link href="/auth">
                  무료 시작
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </section>
        </main>

        <footer className="border-t py-8" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
            <p className="text-sm" style={{ color: '#94a3b8' }}>
              © 2026 서비스갓. All rights reserved.
            </p>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors"
              style={{ color: '#94a3b8' }}
            >
              <Github className="h-5 w-5" />
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
