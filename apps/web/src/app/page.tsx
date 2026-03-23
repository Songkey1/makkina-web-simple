'use client';

import { MakinnaLogo } from '@/components/MakinnaLogo';
import {
  AnimatePresence,
  type MotionStyle,
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  Brain,
  ChevronDown,
  FileText,
  Layers,
  Palette,
  PenTool,
  Rocket,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

const ACCENT = '#10B981';

const steps = [
  {
    number: '01',
    title: '브레인스토밍',
    desc: '자유 텍스트를 AI가 7개 카테고리로 구조화합니다.',
    icon: Brain,
  },
  { number: '02', title: '제품 정의', desc: '기능 목록과 MVP 범위를 설계합니다.', icon: Layers },
  {
    number: '03',
    title: '서비스 기획',
    desc: '화면 구조와 사용자 흐름을 기획합니다.',
    icon: PenTool,
  },
  { number: '04', title: '브랜딩', desc: '브랜드 이름, 톤, 컬러를 생성합니다.', icon: Palette },
  { number: '05', title: '마케팅', desc: '포지셔닝과 채널 전략을 수립합니다.', icon: TrendingUp },
  { number: '06', title: '가격 설계', desc: '가격 모델과 티어를 구성합니다.', icon: FileText },
  { number: '07', title: '내보내기', desc: '모든 결과를 문서로 패키징합니다.', icon: Rocket },
];

const services = [
  {
    label: 'AI 구조화',
    title: '브레인스토밍',
    desc: '머릿속 아이디어를 자유롭게 입력하면, OpenAI가 핵심 아이디어, 타겟 고객, 차별점 등 7개 카테고리로 자동 정리합니다.',
    icon: Brain,
  },
  {
    label: 'AI 기획',
    title: '제품 · 서비스 설계',
    desc: '구조화된 아이디어를 기반으로 기능 목록, 사용자 스토리, 화면 구조, MVP 범위까지 체계적으로 설계합니다.',
    icon: Layers,
  },
  {
    label: 'AI 크리에이티브',
    title: '브랜딩 · 마케팅',
    desc: 'Gemini AI가 브랜드 네이밍, 톤앤매너, 컬러 팔레트, 포지셔닝 전략, 채널별 마케팅 카피를 생성합니다.',
    icon: Palette,
  },
  {
    label: 'AI 전략',
    title: '가격 · 내보내기',
    desc: 'GPT가 경쟁사 참조 기반 가격 모델을 설계하고, 모든 결과물을 실행 가능한 문서로 패키징합니다.',
    icon: Zap,
  },
];

const faqs = [
  {
    q: 'MAKINNA는 어떤 서비스인가요?',
    a: 'MAKINNA는 AI와 7단계 워크플로우로 서비스 아이디어를 실행 가능한 기획 문서로 만들어주는 플랫폼입니다. 브레인스토밍부터 브랜딩, 마케팅, 가격 설계까지 한 번에 완성됩니다.',
  },
  {
    q: '어떤 AI가 사용되나요?',
    a: 'OpenAI(구조화·기획·전략)와 Gemini(크리에이티브·브랜딩)가 각 단계에 최적화되어 배정됩니다.',
  },
  {
    q: '기획 완성까지 얼마나 걸리나요?',
    a: '평균 20분 내에 7단계 전체를 완료할 수 있습니다. 각 단계에서 AI가 초안을 생성하고, 사용자가 검토·수정하는 방식입니다.',
  },
  {
    q: '무료로 사용할 수 있나요?',
    a: '네, 무료 플랜에서 프로젝트 1개와 각 단계별 AI 생성 1회를 제공합니다. 신용카드 없이 바로 시작할 수 있습니다.',
  },
  {
    q: '어떤 결과물을 받을 수 있나요?',
    a: '제품 스펙 문서, 브랜드 가이드, 마케팅 카피 모음, 가격표, 실행 로드맵 등을 Markdown 또는 PDF로 내보낼 수 있습니다.',
  },
  {
    q: '기존에 진행 중인 아이디어도 가능한가요?',
    a: '물론입니다. 초기 아이디어부터 이미 구체화된 사업 계획까지, 어떤 단계에서든 시작할 수 있습니다.',
  },
];

function Marquee({ children, reverse = false }: { children: React.ReactNode; reverse?: boolean }) {
  return (
    <div className="flex overflow-hidden select-none">
      <div
        className={`flex shrink-0 items-center gap-8 ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}
      >
        {children}
        {children}
      </div>
    </div>
  );
}

// ─── ClipReveal: Text slides up from bottom ───
function ClipReveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <div className="overflow-hidden">
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

// ─── ScrollReveal: Enhanced with direction support ───
function ScrollReveal({
  children,
  delay = 0,
  direction = 'up',
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'left' | 'right';
  className?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  const variants = {
    up: { y: 40, x: 0 },
    left: { y: 0, x: -40 },
    right: { y: 0, x: 40 },
  };

  const from = variants[direction];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...from }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, ...from }}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Counter: Animated number counter ───
function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(0, value, {
      duration: 2,
      ease: 'easeOut',
      onUpdate: (v) => setDisplayValue(Math.round(v)),
    });

    return () => controls.stop();
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {displayValue}
      {suffix}
    </span>
  );
}

// ─── TiltCard: 3D tilt effect on mouse move ───
function TiltCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), {
    stiffness: 300,
    damping: 30,
  });

  function handleMouse(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = (ref.current as HTMLDivElement).getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  const tiltStyle: MotionStyle = {
    rotateX,
    rotateY,
    transformStyle: 'preserve-3d',
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      style={tiltStyle}
      whileHover={{ scale: 1.02 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── FaqItem: Expandable FAQ ───
function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/8">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-6 text-left"
      >
        <span className="text-lg font-semibold">{q}</span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3 }}>
          <ChevronDown className="h-5 w-5 shrink-0 text-white/50" />
        </motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-[15px] leading-relaxed text-white/70">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function HomePage() {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.15], [0, -60]);
  const orbScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.5]);

  return (
    <div
      className="min-h-screen bg-[#0A0A0A] text-white"
      style={{ fontFamily: 'var(--font-body), sans-serif' }}
    >
      {/* ─── Nav ─── */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-[#0A0A0A]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2.5 text-white no-underline">
            <MakinnaLogo size={26} />
            <span className="font-heading text-[15px] font-bold tracking-tight">MAKINNA</span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-white/70 md:flex">
            <a href="#features" className="transition-colors hover:text-white">
              기능
            </a>
            <a href="#workflow" className="transition-colors hover:text-white">
              워크플로우
            </a>
            <a href="#faq" className="transition-colors hover:text-white">
              FAQ
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/auth"
              className="hidden text-sm text-white/70 transition-colors hover:text-white md:block"
            >
              로그인
            </Link>
            <Link
              href="/auth"
              className="rounded-full px-5 py-2 text-sm font-medium text-black transition-colors"
              style={{ backgroundColor: ACCENT }}
            >
              시작하기
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* ─── Hero with Parallax + Clip Reveal + Scroll Indicator ─── */}
        <motion.section
          style={{ opacity: heroOpacity, y: heroY }}
          className="relative overflow-hidden px-6 pb-20 pt-24 md:pb-32 md:pt-40"
        >
          {/* Parallax Glow Orb */}
          <motion.div
            style={{ scale: orbScale }}
            className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2"
          >
            <div
              className="h-[600px] w-[600px] rounded-full opacity-20 blur-[120px]"
              style={{ background: `radial-gradient(circle, ${ACCENT}, transparent 70%)` }}
            />
          </motion.div>

          <div className="relative mx-auto max-w-5xl text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0 }}
              className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium"
              style={{ borderColor: `${ACCENT}33`, color: ACCENT }}
            >
              <Sparkles className="h-3.5 w-3.5" />
              AI-Powered Product Planning
            </motion.div>

            {/* Hero Title with ClipReveal */}
            <ClipReveal delay={0.2}>
              <h1
                className="font-heading text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
                style={{ letterSpacing: '-0.04em' }}
              >
                MAKINNA
              </h1>
            </ClipReveal>

            {/* Hero Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg"
            >
              아이디어를 체계적인 서비스 기획으로 전환하는 AI 플랫폼. 브레인스토밍부터 브랜딩,
              마케팅, 가격 설계까지 — 7단계 워크플로우로 한 번에 완성합니다.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Link
                href="/auth"
                className="inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90"
                style={{ backgroundColor: ACCENT }}
              >
                무료로 시작하기
                <ArrowRight className="h-4 w-4" />
              </Link>
              <span className="text-sm text-white/35">신용카드 불필요</span>
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: [0, 8, 0] }}
            transition={{
              opacity: { delay: 1.2, duration: 0.5 },
              y: { duration: 2, repeat: Number.POSITIVE_INFINITY },
            }}
            className="mt-16 flex flex-col items-center gap-2"
          >
            <span className="text-xs text-white/50 tracking-widest uppercase">Scroll</span>
            <ChevronDown className="h-4 w-4 text-white/50" />
          </motion.div>
        </motion.section>

        {/* ─── Marquee ─── */}
        <section className="border-y border-white/5 py-5">
          <Marquee>
            {[
              'AI 서비스 기획',
              '브레인스토밍',
              '제품 정의',
              '브랜딩',
              '마케팅',
              '가격 설계',
              '문서 내보내기',
            ].map((t) => (
              <span
                key={t}
                className="flex items-center gap-8 text-xl font-bold uppercase tracking-wide text-white/10"
              >
                {t}
                <span style={{ color: ACCENT }}>✦</span>
              </span>
            ))}
          </Marquee>
        </section>

        {/* ─── Stats with Counter Animation ─── */}
        <section className="px-6 py-20">
          <ScrollReveal>
            <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-12 md:gap-20">
              {[
                { value: 7, suffix: '단계', label: 'AI 워크플로우' },
                { value: 2, suffix: '종 AI', label: 'OpenAI · Gemini' },
                { value: 20, suffix: '분', label: '평균 기획 완성 시간' },
              ].map(({ value, suffix, label }) => (
                <div key={label} className="text-center">
                  <p
                    className="font-heading text-3xl font-bold md:text-4xl"
                    style={{ color: ACCENT }}
                  >
                    <Counter value={value} suffix={suffix} />
                  </p>
                  <p className="mt-2 text-sm text-white/60">{label}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </section>

        {/* ─── Services with 3D Tilt + Glow ─── */}
        <section id="features" className="px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <ScrollReveal>
              <div>
                <p
                  className="text-xs font-semibold uppercase tracking-[0.25em]"
                  style={{ color: ACCENT }}
                >
                  Our Solutions
                </p>
                <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight md:text-5xl">
                  기획의 모든 단계를
                  <br />
                  하나의 플랫폼에서
                </h2>
              </div>
            </ScrollReveal>
            <div className="mt-16 grid gap-5 md:grid-cols-2">
              {services.map(({ label, title, desc, icon: Icon }, i) => (
                <ScrollReveal key={title} delay={i * 0.1}>
                  <TiltCard className="group relative overflow-hidden rounded-2xl border border-white/8 bg-white/[0.03] p-8 transition-all hover:border-white/15 hover:bg-white/[0.05] hover:shadow-[0_0_40px_rgba(16,185,129,0.15)] md:p-10">
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-10 w-10 items-center justify-center rounded-xl"
                        style={{ backgroundColor: `${ACCENT}15`, color: ACCENT }}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-medium uppercase tracking-widest text-white/50">
                        {label}
                      </span>
                    </div>
                    <h3 className="mt-6 text-xl font-bold">{title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-white/70">{desc}</p>
                  </TiltCard>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Workflow (7 Steps) with Alternating Slide-in ─── */}
        <section id="workflow" className="border-t border-white/5 px-6 py-20 md:py-28 bg-[#111111]">
          <div className="mx-auto max-w-6xl">
            <ScrollReveal>
              <div className="text-center">
                <p
                  className="text-xs font-semibold uppercase tracking-[0.25em]"
                  style={{ color: ACCENT }}
                >
                  Workflow
                </p>
                <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight md:text-4xl">
                  7단계로 완성하는 서비스 기획
                </h2>
              </div>
            </ScrollReveal>
            <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {steps.slice(0, 4).map(({ number, title, desc, icon: Icon }, i) => (
                <ScrollReveal
                  key={number}
                  delay={i * 0.08}
                  direction={i % 2 === 0 ? 'left' : 'right'}
                >
                  <div className="rounded-xl border border-white/5 bg-white/[0.02] p-6 hover:border-white/10 transition-colors">
                    <div className="flex items-center justify-between">
                      <span
                        className="flex h-8 w-8 items-center justify-center rounded-lg font-mono text-xs font-bold"
                        style={{ backgroundColor: `${ACCENT}15`, color: ACCENT }}
                      >
                        {number}
                      </span>
                      <Icon className="h-4 w-4 text-white/20" />
                    </div>
                    <h3 className="mt-5 text-[15px] font-bold">{title}</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-white/60">{desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
            <div className="mx-auto mt-4 grid max-w-4xl gap-4 sm:grid-cols-3">
              {steps.slice(4).map(({ number, title, desc, icon: Icon }, i) => (
                <ScrollReveal
                  key={number}
                  delay={i * 0.08}
                  direction={i % 2 === 0 ? 'left' : 'right'}
                >
                  <div className="rounded-xl border border-white/5 bg-white/[0.02] p-6 hover:border-white/10 transition-colors">
                    <div className="flex items-center justify-between">
                      <span
                        className="flex h-8 w-8 items-center justify-center rounded-lg font-mono text-xs font-bold"
                        style={{ backgroundColor: `${ACCENT}15`, color: ACCENT }}
                      >
                        {number}
                      </span>
                      <Icon className="h-4 w-4 text-white/20" />
                    </div>
                    <h3 className="mt-5 text-[15px] font-bold">{title}</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-white/60">{desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ─── FAQ ─── */}
        <section id="faq" className="border-t border-white/5 px-6 py-20 md:py-28">
          <div className="mx-auto max-w-3xl">
            <ScrollReveal>
              <div>
                <p
                  className="text-xs font-semibold uppercase tracking-[0.25em]"
                  style={{ color: ACCENT }}
                >
                  FAQ
                </p>
                <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight md:text-4xl">
                  자주 묻는 질문
                </h2>
              </div>
            </ScrollReveal>
            <div className="mt-12">
              {faqs.map(({ q, a }, i) => (
                <ScrollReveal key={q} delay={i * 0.05}>
                  <FaqItem q={q} a={a} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ─── CTA with Rotated Diamond Card ─── */}
        <section className="px-6 py-24 md:py-32 bg-gradient-to-b from-[#0A0A0A] via-emerald-950/30 to-[#0A0A0A]">
          <ScrollReveal>
            <motion.div
              initial={{ rotate: 12, scale: 0.9 }}
              whileInView={{ rotate: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto max-w-lg rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-600 p-12 text-center text-black shadow-2xl shadow-emerald-500/20"
            >
              <h2 className="font-heading text-3xl font-bold md:text-4xl">
                지금, 기획을 시작하세요
              </h2>
              <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-black/70">
                복잡한 기획 과정을 AI가 체계적으로 도와줍니다. 무료로 시작하고, 첫 프로젝트를
                완성해보세요.
              </p>
              <div className="mt-8">
                <Link
                  href="/auth"
                  className="inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-semibold bg-black text-white transition-opacity hover:opacity-90"
                >
                  무료로 시작하기
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </ScrollReveal>
        </section>
      </main>

      {/* ─── Footer with Full Emerald Background ─── */}
      <footer className="bg-[#10B981] px-6 py-16 text-black">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div>
              <div className="flex items-center gap-2.5">
                <MakinnaLogo size={24} />
                <span className="font-heading text-lg font-bold">MAKINNA</span>
              </div>
              <p className="mt-2 text-sm text-black/60">AI 서비스 기획 플랫폼</p>
            </div>
            <div className="flex gap-12 text-sm">
              <div>
                <h4 className="font-bold mb-2">서비스</h4>
                <p className="text-black/60 hover:text-black transition-colors cursor-pointer">
                  브레인스토밍
                </p>
                <p className="text-black/60 hover:text-black transition-colors cursor-pointer">
                  제품 정의
                </p>
                <p className="text-black/60 hover:text-black transition-colors cursor-pointer">
                  브랜딩
                </p>
              </div>
              <div>
                <h4 className="font-bold mb-2">더보기</h4>
                <p className="text-black/60 hover:text-black transition-colors cursor-pointer">
                  가격
                </p>
                <p className="text-black/60 hover:text-black transition-colors cursor-pointer">
                  FAQ
                </p>
                <p className="text-black/60 hover:text-black transition-colors cursor-pointer">
                  문의
                </p>
              </div>
            </div>
          </div>
          <div className="mt-8 border-t border-black/10 pt-8 text-center">
            <p className="text-xs text-black/40">© 2026 MAKINNA. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
