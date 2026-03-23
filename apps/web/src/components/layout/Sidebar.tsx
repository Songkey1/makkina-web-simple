'use client';

import { MakinnaLogo } from '@/components/MakinnaLogo';
import { ThemeToggle } from '@/components/ThemeToggle';
import { cn } from '@/components/ui/utils';
import { LayoutDashboard, LogOut, Settings } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';

const API_BASE = process.env.NEXT_PUBLIC_API_URL?.trim() || '';

const navItems = [
  { href: '/dashboard', label: '대시보드', icon: LayoutDashboard },
  { href: '/settings', label: '설정', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const handleSignOut = async () => {
    setIsSigningOut(true);
    try {
      await fetch(`${API_BASE}/api/auth/sign-out`, { method: 'POST', credentials: 'include' });
      router.push('/');
    } catch {
      router.push('/');
    } finally {
      setIsSigningOut(false);
    }
  };

  return (
    <aside className="flex h-screen w-60 flex-col border-r bg-sidebar text-sidebar-foreground">
      <div className="flex items-center gap-2.5 border-b border-sidebar-border px-4 py-5">
        <MakinnaLogo size={28} />
        <span className="text-lg font-bold tracking-tight">MAKINNA</span>
      </div>
      <nav className="flex-1 space-y-1 p-3">
        {navItems.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              'flex items-center gap-3 rounded-lg border border-transparent px-3 py-2 text-sm transition-colors',
              pathname.startsWith(href)
                ? 'border-sidebar-border bg-sidebar-accent text-sidebar-foreground shadow-sm'
                : 'text-sidebar-foreground/70 hover:bg-sidebar-accent/85 hover:text-sidebar-foreground',
            )}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center justify-between border-t border-sidebar-border/80 p-3">
        <ThemeToggle />
        <button
          type="button"
          onClick={handleSignOut}
          disabled={isSigningOut}
          className="flex h-8 w-8 items-center justify-center rounded-md text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent/85 hover:text-sidebar-foreground disabled:opacity-50"
          aria-label="로그아웃"
          title="로그아웃"
        >
          <LogOut className="h-4 w-4" />
        </button>
      </div>
    </aside>
  );
}
