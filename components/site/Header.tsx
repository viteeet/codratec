'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { CodratecLogo } from '@/components/CodratecLogo';
import { SITE_NAV } from '@/lib/site';

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    document.body.classList.toggle('site-menu-open', open);
    return () => {
      document.body.style.overflow = '';
      document.body.classList.remove('site-menu-open');
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top)] ${
        scrolled || open ? 'bg-[#070b14]' : 'bg-[#070b14]/80'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:h-16 sm:px-6">
        <Link
          href="/"
          aria-label="CODRATEC — início"
          className="flex min-w-0 items-center gap-3 text-white"
          onClick={() => setOpen(false)}
        >
          <CodratecLogo className="h-6 w-auto max-w-[9.5rem] text-white sm:h-7 sm:max-w-[10.5rem]" />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Principal">
          {SITE_NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-slate-300 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="/#contato"
            className="hidden min-h-11 items-center bg-sky-400 px-4 text-sm font-medium text-slate-950 hover:bg-sky-300 sm:inline-flex"
          >
            Conversar sobre meu projeto
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center text-white lg:hidden"
            aria-expanded={open}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="fixed inset-x-0 bottom-0 top-[calc(3.5rem+env(safe-area-inset-top))] z-[60] bg-[#070b14] px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6 lg:hidden"
          aria-label="Mobile"
        >
          <div className="flex h-full flex-col">
            {SITE_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-14 items-center border-b border-white/10 text-2xl text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href="/#contato"
              onClick={() => setOpen(false)}
              className="mt-auto inline-flex min-h-12 items-center justify-center bg-sky-400 px-4 text-base font-medium text-slate-950"
            >
              Conversar sobre meu projeto
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
