import type { Metadata } from 'next';
import { Noto_Sans_KR } from 'next/font/google';
import './globals.css';

const notoSansKR = Noto_Sans_KR({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Muse — 생각을 제품으로',
  description: 'AI와 5단계 워크플로우로 아이디어를 실행 가능한 기획 문서로 완성하세요.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className={`${notoSansKR.className} min-h-screen bg-background antialiased`}>
        {children}
      </body>
    </html>
  );
}
