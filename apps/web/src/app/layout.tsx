import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '서비스갓 - 서비스 아이디어를 제품으로',
  description: 'AI 에이전트와 함께 서비스 아이디어를 출시 가능한 제품으로 만들기',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-background font-sans antialiased">{children}</body>
    </html>
  );
}
