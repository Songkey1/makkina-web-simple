'use client';

import { MakinnaLogo } from '@/components/MakinnaLogo';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const steps = [
  { number: '01', title: '브레인스토밍', desc: '자유 텍스트를 AI가 구조화합니다.' },
  { number: '02', title: '제품 정의', desc: '기능 목록과 MVP 범위를 설계합니다.' },
  { number: '03', title: '서비스 기획', desc: '화면 구조와 사용자 흐름을 기획합니다.' },
  { number: '04', title: '브랜딩', desc: '브랜드 이름, 톤, 컬러를 생성합니다.' },
  { number: '05', title: '마케팅', desc: '포지셔닝과 채널 전략을 수립합니다.' },
  { number: '06', title: '가격 설계', desc: '가격 모델과 티어를 구성합니다.' },
  { number: '07', title: '내보내기', desc: '모든 결과를 문서로 패키징합니다.' },
];

function HeroSteps() {
  return (
    <div className="hidden md:flex md:flex-col md:gap-5">
      {steps.map(({ number, title, desc }) => (
        <div key={number} className="flex items-start gap-4">
          <div
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-semibold ${
              number === '01'
                ? 'border-primary text-primary'
                : 'border-border text-muted-foreground'
            }`}
          >
            {number}
          </div>
          <div className="pt-0.5">
            <p className="text-sm font-bold tracking-tight">{title}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">{desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2.5 text-foreground no-underline">
            <MakinnaLogo size={30} />
            <span className="text-[17px] font-bold tracking-tight">MAKINNA</span>
          </Link>
          <nav className="flex items-center gap-3">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:bg-transparent"
            >
              <Link href="/auth">로그인</Link>
            </Button>
            <Button asChild size="sm" className="border-0 font-semibold">
              <Link href="/auth">시작하기</Link>
            </Button>
          </nav>
        </div>
      </header>

      <main>
        <section className="relative px-6 pb-24 pt-24 md:pb-32 md:pt-40">
          <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2">
            <div className="h-[500px] w-[500px] rounded-full bg-gradient-to-br from-primary/20 via-accent/10 to-transparent blur-3xl" />
          </div>
          <div className="relative mx-auto flex max-w-6xl flex-col gap-16 md:flex-row md:items-center md:justify-between">
            <div className="shrink-0">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                AI Product Planning
              </p>
              <h1
                className="mt-7 text-[56px] font-extrabold leading-[1.04] md:text-[80px] lg:text-[100px]"
                style={{ letterSpacing: '-0.045em', maxWidth: '12ch' }}
              >
                당신의 아이디어에
                <br />
                <span className="text-primary">신</span>을 내려보내다
              </h1>
              <p className="mt-8 max-w-md text-base leading-7 text-muted-foreground">
                AI와 7단계 워크플로우로 아이디어를 실행 가능한 기획 문서로 완성하세요.
              </p>
              <div className="mt-10 flex items-center gap-4">
                <Button asChild size="lg" className="border-0 px-7 font-semibold">
                  <Link href="/auth">
                    무료로 시작하기
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <span className="text-xs text-muted-foreground">신용카드 불필요</span>
              </div>
            </div>

            <HeroSteps />
          </div>
        </section>

        <section className="border-t border-border px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <p className="mb-12 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              워크플로우
            </p>
            <div className="grid gap-px md:grid-cols-7">
              {steps.map(({ number, title, desc }, i) => (
                <div
                  key={number}
                  className={`py-6 md:pr-8 md:py-0 ${
                    i < steps.length - 1 ? 'border-b border-border md:border-b-0' : ''
                  }`}
                >
                  <span className="font-mono text-[11px] font-medium text-primary">{number}</span>
                  <h3 className="mt-2 text-[15px] font-bold tracking-tight">{title}</h3>
                  <p className="mt-1.5 text-[13px] leading-5 text-muted-foreground">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-foreground px-6 py-24 text-background md:py-32">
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
                className="shrink-0 border-0 bg-primary px-7 font-semibold text-primary-foreground hover:bg-primary/90"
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

      <footer className="border-t border-border px-6 py-6">
        <div className="mx-auto flex max-w-6xl items-center gap-2.5">
          <MakinnaLogo size={18} />
          <p className="text-xs text-muted-foreground">© 2026 MAKINNA</p>
        </div>
      </footer>
    </div>
  );
}
