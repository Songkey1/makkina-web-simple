'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  ArrowRight,
  Brain,
  DollarSign,
  Download,
  FileText,
  type LucideIcon,
  Megaphone,
  Sparkles,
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
    description: '머릿속 아이디어를 꺼내세요. 타겟·문제·솔루션을 구조화해 방향을 잡아드립니다.',
  },
  {
    step: '02',
    icon: FileText,
    title: '제품 스펙',
    description: '핵심 기능 목록과 유저 스토리를 자동 초안으로 작성합니다.',
  },
  {
    step: '03',
    icon: Megaphone,
    title: '마케팅 카피',
    description: '랜딩 카피, SNS 문구, 원페이저까지 설득력 있는 카피를 즉시 완성합니다.',
  },
  {
    step: '04',
    icon: DollarSign,
    title: '가격 전략',
    description: '서비스 특성에 맞는 가격 구조와 플랜 옵션을 제안해드립니다.',
  },
  {
    step: '05',
    icon: Download,
    title: '문서 내보내기',
    description: '완성 문서를 Notion·PDF·Markdown으로 즉시 출력합니다.',
  },
];

const ForgeLogo = ({ size = 32 }: { size?: number }) => (
  <div
    style={{
      width: size,
      height: size,
      background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
      borderRadius: Math.round(size * 0.28),
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 0 24px rgba(124,58,237,0.5)',
      fontWeight: 800,
      fontSize: Math.round(size * 0.5),
      color: '#fff',
      letterSpacing: '-0.02em',
      fontFamily: 'ui-sans-serif, system-ui, sans-serif',
      flexShrink: 0,
    }}
  >
    F
  </div>
);

export default function HomePage() {
  const router = useRouter();
  const [email, setEmail] = useState('');

  return (
    <div
      className="relative min-h-screen overflow-x-hidden"
      style={{
        background: '#04050c',
        color: '#f1f5f9',
        fontFamily: "'Noto Sans KR', sans-serif",
      }}
    >
      {/* Grid background */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(139,92,246,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.045) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
      {/* Top radial glow */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% -5%, rgba(124,58,237,0.25), transparent)',
        }}
      />
      {/* Left ambient glow */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 45% 70% at -5% 55%, rgba(124,58,237,0.07), transparent)',
        }}
      />

      <div className="relative z-10">
        {/* ── Header ── */}
        <header
          className="sticky top-0 z-50 border-b"
          style={{
            borderColor: 'rgba(255,255,255,0.05)',
            background: 'rgba(4,5,12,0.82)',
            backdropFilter: 'blur(16px)',
          }}
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <div className="flex items-center gap-3">
              <ForgeLogo size={32} />
              <span style={{ fontWeight: 700, fontSize: 17, letterSpacing: '-0.03em' }}>Forge</span>
            </div>
            <nav className="flex items-center gap-2">
              <Button
                asChild
                variant="ghost"
                size="sm"
                className="hover:bg-transparent"
                style={{ color: '#64748b' }}
              >
                <Link href="/auth">로그인</Link>
              </Button>
              <Button
                asChild
                size="sm"
                className="border-0 font-semibold"
                style={{
                  background: 'linear-gradient(135deg, #7c3aed, #8b5cf6)',
                  color: '#fff',
                  boxShadow: '0 0 20px rgba(124,58,237,0.35)',
                }}
              >
                <Link href="/auth">무료로 시작하기</Link>
              </Button>
            </nav>
          </div>
        </header>

        <main>
          {/* ── Hero ── */}
          <section className="pb-28 pt-28 md:pb-36 md:pt-44">
            <div className="mx-auto max-w-5xl px-6 text-center">
              {/* Badge */}
              <div
                className="mb-8 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium"
                style={{
                  background: 'rgba(124,58,237,0.1)',
                  borderColor: 'rgba(139,92,246,0.3)',
                  color: '#a78bfa',
                }}
              >
                <Sparkles className="h-3 w-3" />
                AI 기반 제품 기획 워크플로우
              </div>

              {/* Headline */}
              <h1
                className="text-5xl font-extrabold leading-[1.1] md:text-[72px]"
                style={{ letterSpacing: '-0.04em' }}
              >
                아이디어를
                <br />
                <span
                  style={{
                    background: 'linear-gradient(135deg, #c4b5fd, #8b5cf6, #7c3aed)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  제품으로 단조합니다.
                </span>
              </h1>

              {/* Subtitle */}
              <p
                className="mx-auto mt-7 max-w-2xl text-base leading-8 md:text-lg"
                style={{ color: '#64748b' }}
              >
                브레인스토밍부터 가격 전략까지 — 팀도, 컨설턴트도 없이,
                <br className="hidden md:block" />
                AI와 함께 오늘 안에 완성하세요.
              </p>

              {/* CTA form */}
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  router.push('/auth');
                }}
                className="mt-10"
              >
                <div className="mx-auto flex w-full max-w-md flex-col gap-3 sm:flex-row">
                  <Input
                    type="email"
                    placeholder="이메일 주소"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="h-11 flex-1"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      borderColor: 'rgba(255,255,255,0.08)',
                      color: '#f1f5f9',
                    }}
                  />
                  <Button
                    type="submit"
                    className="h-11 shrink-0 border-0 px-5 font-semibold"
                    style={{
                      background: 'linear-gradient(135deg, #7c3aed, #8b5cf6)',
                      color: '#fff',
                      boxShadow: '0 0 24px rgba(124,58,237,0.4)',
                    }}
                  >
                    시작하기
                    <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Button>
                </div>
                <p className="mt-3 text-xs" style={{ color: '#475569' }}>
                  신용카드 불필요 · 무료로 시작
                </p>
              </form>
            </div>
          </section>

          {/* Divider */}
          <div
            className="mx-auto max-w-6xl px-6"
            style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
          />

          {/* ── Features ── */}
          <section className="py-24">
            <div className="mx-auto max-w-6xl px-6">
              <div className="mb-16 text-center">
                <p
                  className="text-xs font-semibold uppercase tracking-[0.22em]"
                  style={{ color: '#7c3aed' }}
                >
                  워크플로우
                </p>
                <h2
                  className="mt-3 text-3xl font-bold md:text-4xl"
                  style={{ letterSpacing: '-0.03em' }}
                >
                  5단계로 완성하는 서비스 기획
                </h2>
                <p className="mt-4 text-sm" style={{ color: '#64748b' }}>
                  막막한 기획 과정을 AI가 단계별로 안내합니다.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {features.map(({ step, icon: Icon, title, description }, index) => (
                  <div
                    key={step}
                    className={`group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1${index === 4 ? ' lg:col-start-2' : ''}`}
                    style={{
                      background: 'rgba(255,255,255,0.025)',
                      border: '1px solid rgba(255,255,255,0.06)',
                    }}
                  >
                    {/* Hover glow */}
                    <div
                      className="pointer-events-none absolute inset-x-8 top-0 h-16 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                      style={{ background: 'rgba(124,58,237,0.35)' }}
                    />
                    {/* Step number */}
                    <div
                      className="absolute right-5 top-5 font-mono text-xs tracking-[0.22em]"
                      style={{ color: 'rgba(255,255,255,0.13)' }}
                    >
                      {step}
                    </div>
                    {/* Icon */}
                    <div
                      className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl"
                      style={{
                        background: 'rgba(124,58,237,0.12)',
                        border: '1px solid rgba(124,58,237,0.22)',
                      }}
                    >
                      <Icon className="h-5 w-5" style={{ color: '#a78bfa' }} />
                    </div>
                    <h3 className="text-base font-semibold" style={{ color: '#e2e8f0' }}>
                      {title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6" style={{ color: '#64748b' }}>
                      {description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ── CTA Banner ── */}
          <section className="px-6 pb-24">
            <div
              className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl p-12"
              style={{
                background: 'linear-gradient(135deg, rgba(124,58,237,0.16), rgba(139,92,246,0.05))',
                border: '1px solid rgba(124,58,237,0.22)',
              }}
            >
              {/* Decorative glow blob */}
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full"
                style={{
                  background: 'radial-gradient(circle, rgba(124,58,237,0.5), transparent 70%)',
                  filter: 'blur(48px)',
                  opacity: 0.4,
                }}
              />
              <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
                <div>
                  <h2
                    className="text-3xl font-bold leading-tight md:text-4xl"
                    style={{ letterSpacing: '-0.03em' }}
                  >
                    아이디어가 있다면,
                    <br />
                    오늘 시작하세요.
                  </h2>
                  <p className="mt-3 text-sm" style={{ color: '#a78bfa' }}>
                    지금 시작하면 오늘 안에 첫 서비스 초안까지 완성할 수 있습니다.
                  </p>
                </div>
                <Button
                  asChild
                  size="lg"
                  className="shrink-0 border-0 px-8 font-semibold"
                  style={{
                    background: 'linear-gradient(135deg, #7c3aed, #8b5cf6)',
                    color: '#fff',
                    boxShadow: '0 0 30px rgba(124,58,237,0.4)',
                  }}
                >
                  <Link href="/auth">
                    무료로 시작하기
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </section>
        </main>

        {/* ── Footer ── */}
        <footer className="border-t py-8" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
            <div className="flex items-center gap-2.5">
              <ForgeLogo size={22} />
              <p className="text-sm" style={{ color: '#475569' }}>
                © 2026 Forge. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
