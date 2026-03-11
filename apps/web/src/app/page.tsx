'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const ACCENT = '#D4552A';
const MUTED = '#8b8b8b';
const BORDER = '#e8e8e6';

const steps = [
  { n: '01', title: '브레인스토밍', desc: '아이디어를 구조화합니다' },
  { n: '02', title: '제품 스펙', desc: '기능과 유저 스토리를 정의합니다' },
  { n: '03', title: '마케팅 카피', desc: '설득력 있는 문구를 생성합니다' },
  { n: '04', title: '가격 전략', desc: '최적의 가격 구조를 설계합니다' },
  { n: '05', title: '문서 출력', desc: 'PDF·Notion·MD로 내보냅니다' },
];

const MuseLogo = ({ size = 32 }: { size?: number }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: '50%',
      background: ACCENT,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      fontWeight: 800,
      fontSize: Math.round(size * 0.44),
      fontFamily: 'Georgia, "Times New Roman", serif',
      flexShrink: 0,
      letterSpacing: '-0.02em',
    }}
  >
    M
  </div>
);

function HeroSteps() {
  return (
    <div className="hidden md:flex md:flex-col md:gap-5">
      {steps.map(({ n, title, desc }) => (
        <div key={n} className="flex items-start gap-4">
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold"
            style={{
              border: `1.5px solid ${n === '01' ? ACCENT : BORDER}`,
              color: n === '01' ? ACCENT : MUTED,
            }}
          >
            {n}
          </div>
          <div style={{ paddingTop: 2 }}>
            <p className="text-sm font-bold" style={{ letterSpacing: '-0.02em' }}>
              {title}
            </p>
            <p className="mt-0.5 text-xs" style={{ color: MUTED }}>
              {desc}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <div
      className="min-h-screen"
      style={{
        background: '#FAFAF8',
        color: '#1a1a1a',
        fontFamily: "'Noto Sans KR', sans-serif",
      }}
    >
      <header style={{ borderBottom: `1px solid ${BORDER}` }}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 no-underline"
            style={{ color: '#1a1a1a' }}
          >
            <MuseLogo size={30} />
            <span style={{ fontWeight: 700, fontSize: 17, letterSpacing: '-0.03em' }}>Muse</span>
          </Link>
          <nav className="flex items-center gap-3">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="hover:bg-transparent"
              style={{ color: MUTED }}
            >
              <Link href="/auth">로그인</Link>
            </Button>
            <Button
              asChild
              size="sm"
              className="border-0 font-semibold"
              style={{ background: '#1a1a1a', color: '#FAFAF8' }}
            >
              <Link href="/auth">시작하기</Link>
            </Button>
          </nav>
        </div>
      </header>

      <main>
        <section className="px-6 pb-24 pt-24 md:pb-32 md:pt-40">
          <div className="mx-auto flex max-w-6xl flex-col gap-16 md:flex-row md:items-center md:justify-between">
            <div className="shrink-0">
              <p
                className="text-xs font-semibold uppercase tracking-[0.22em]"
                style={{ color: ACCENT }}
              >
                AI Product Planning
              </p>
              <h1
                className="mt-7 text-[56px] font-extrabold leading-[1.04] md:text-[80px] lg:text-[100px]"
                style={{ letterSpacing: '-0.045em', maxWidth: '12ch' }}
              >
                생각을
                <br />
                <span style={{ color: ACCENT }}>제품</span>으로.
              </h1>
              <p className="mt-8 max-w-md text-base leading-7" style={{ color: '#6b7280' }}>
                팀도, 컨설턴트도 필요 없습니다.
                <br />
                AI와 5단계 워크플로우로 아이디어를 실행 가능한 기획 문서로 완성하세요.
              </p>
              <div className="mt-10 flex items-center gap-4">
                <Button
                  asChild
                  size="lg"
                  className="border-0 px-7 font-semibold"
                  style={{ background: '#1a1a1a', color: '#FAFAF8' }}
                >
                  <Link href="/auth">
                    무료로 시작하기
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <span className="text-xs" style={{ color: MUTED }}>
                  신용카드 불필요
                </span>
              </div>
            </div>

            <HeroSteps />
          </div>
        </section>

        <section className="px-6 py-20" style={{ borderTop: `1px solid ${BORDER}` }}>
          <div className="mx-auto max-w-6xl">
            <p
              className="mb-12 text-xs font-semibold uppercase tracking-[0.22em]"
              style={{ color: MUTED }}
            >
              워크플로우
            </p>
            <div className="grid gap-px md:grid-cols-5">
              {steps.map(({ n, title, desc }, i) => (
                <div
                  key={n}
                  className="py-6 md:pr-8 md:py-0"
                  style={{
                    borderBottom: i < steps.length - 1 ? `1px solid ${BORDER}` : 'none',
                  }}
                >
                  <span className="font-mono text-[11px] font-medium" style={{ color: ACCENT }}>
                    {n}
                  </span>
                  <h3 className="mt-2 text-[15px] font-bold" style={{ letterSpacing: '-0.02em' }}>
                    {title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-5" style={{ color: MUTED }}>
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className="px-6 py-24 md:py-32"
          style={{ background: '#1a1a1a', color: '#FAFAF8' }}
        >
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
              <h2
                className="text-4xl font-extrabold leading-[1.1] md:text-[56px]"
                style={{ letterSpacing: '-0.04em', maxWidth: '14ch' }}
              >
                아이디어가 있다면, 지금 시작하세요.
              </h2>
              <Button
                asChild
                size="lg"
                className="shrink-0 border-0 px-7 font-semibold"
                style={{ background: ACCENT, color: '#fff' }}
              >
                <Link href="/auth">
                  시작하기
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="px-6 py-6" style={{ borderTop: `1px solid ${BORDER}` }}>
        <div className="mx-auto flex max-w-6xl items-center gap-2.5">
          <MuseLogo size={18} />
          <p className="text-xs" style={{ color: MUTED }}>
            © 2026 Muse
          </p>
        </div>
      </footer>
    </div>
  );
}
