'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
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
  Zap,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const features: Array<{
  icon: LucideIcon;
  title: string;
  description: string;
}> = [
  {
    icon: Brain,
    title: '브레인스토밍',
    description:
      '머릿속에 있는 아이디어를 꺼내세요. 서비스갓이 타겟, 문제, 솔루션을 구조화해서 방향을 잡아드립니다.',
  },
  {
    icon: FileText,
    title: '제품 스펙',
    description:
      "'뭘 만들어야 하지?'에서 '이걸 만들면 되겠다'로. 핵심 기능 목록과 유저 스토리를 자동으로 초안 작성합니다.",
  },
  {
    icon: Megaphone,
    title: '마케팅 카피',
    description:
      '랜딩 페이지 문구, SNS 카피, 원페이저까지. 마케터 없이도 설득력 있는 카피를 바로 쓸 수 있습니다.',
  },
  {
    icon: DollarSign,
    title: '가격 전략',
    description:
      '얼마를 받아야 할지 막막하셨죠? 서비스 특성에 맞는 가격 구조와 플랜 옵션을 제안해드립니다.',
  },
  {
    icon: Download,
    title: '내보내기',
    description:
      '완성된 기획 문서를 Notion, PDF, Markdown으로 바로 출력. 투자자 미팅이든, 개발자 온보딩이든 바로 쓸 수 있습니다.',
  },
];

export default function HomePage() {
  const router = useRouter();
  const [email, setEmail] = useState('');

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2 font-semibold">
            <Zap className="h-5 w-5 text-yellow-400" />
            서비스갓
          </div>
          <nav className="flex items-center gap-3">
            <Button asChild variant="ghost" size="sm">
              <Link href="/auth">로그인</Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/auth">무료로 시작하기</Link>
            </Button>
          </nav>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/30 py-24 md:py-36">
          <div className="absolute inset-x-0 top-0 -z-10 h-full bg-[radial-gradient(circle_at_top,_rgba(250,204,21,0.18),_transparent_35%),radial-gradient(circle_at_20%_30%,_rgba(59,130,246,0.14),_transparent_30%)]" />
          <div className="mx-auto max-w-4xl px-6 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/70 px-4 py-2 text-sm text-muted-foreground shadow-sm backdrop-blur">
              <Zap className="h-4 w-4 text-yellow-400" />
              혼자 만드는 서비스의 첫 번째 공동창업자
            </div>
            <h1 className="mt-8 text-4xl font-bold tracking-tight md:text-6xl">
              아이디어만 있으면, 나머지는 서비스갓이 한다.
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-muted-foreground md:text-lg">
              브레인스토밍부터 가격 전략까지 — 혼자 창업하는 사람을 위한 AI 기획 파트너. 팀 없이도,
              컨설턴트 없이도, 제대로 된 서비스를 만들 수 있습니다.
            </p>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                router.push('/auth');
              }}
              className="mt-10"
            >
              <div className="mx-auto flex max-w-md flex-col gap-2 sm:flex-row">
                <Input
                  type="email"
                  placeholder="이메일 주소"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="h-11 bg-background/90"
                />
                <Button type="submit" className="h-11 shrink-0">
                  무료로 시작하기
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">신용카드 불필요 · 무료로 시작</p>
            </form>
          </div>
        </section>

        <section className="bg-muted/20 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold">5단계로 아이디어를 서비스로</h2>
              <p className="mt-4 text-muted-foreground">
                막막한 기획 과정을 AI 워크플로우로 나눠서, 생각을 실행 가능한 문서와 전략으로
                바꿉니다.
              </p>
            </div>

            <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
              {features.map(({ icon: Icon, title, description }) => (
                <Card
                  key={title}
                  className="border-border/60 bg-background/80 transition-shadow hover:shadow-md"
                >
                  <CardHeader>
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-yellow-400/15 text-yellow-500">
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="pt-4 text-xl">{title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm leading-7 text-muted-foreground">
                      {description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 text-center">
          <div className="mx-auto max-w-3xl px-6">
            <h2 className="text-3xl font-bold">지금 아이디어 하나 꺼내보세요.</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              완벽한 아이디어 아니어도 됩니다. 서비스갓이 다듬어드립니다.
            </p>
            <Button asChild size="lg" className="mt-8">
              <Link href="/auth">
                무료로 시작하기
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t py-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
          <p className="text-sm text-muted-foreground">© 2026 서비스갓. All rights reserved.</p>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            <Github className="h-5 w-5" />
          </a>
        </div>
      </footer>
    </div>
  );
}
