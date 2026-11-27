'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Links } from '@/content/site';
import { ThemeToggle } from './ThemeToggle';
import { MobileMenu } from './MobileMenu';
import { ArrowRight } from '@/components/ui/icons';
import { cn } from '@/libs/utils';

const isActive = (pathname: string, href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  // Solid background after leaving the hero's top edge; hide on scroll down, show on up.
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setSolid(y > 40);
        const delta = y - lastY.current;
        if (Math.abs(delta) > 4) setHidden(delta > 0 && y > 240);
        lastY.current = y;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Route change: close the menu and show the header (state adjusted during render).
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
    setHidden(false);
  }

  const overlay = open || !solid; // transparent over dark heroes / the open menu

  return (
    <>
      <header
        className={cn(
          'site-header fixed inset-x-0 top-0 z-[60]',
          overlay ? 'bg-transparent text-paper' : 'border-b border-line bg-bg text-fg'
        )}
        data-hidden={hidden && !open ? 'true' : 'false'}
      >
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:bg-bg focus:px-4 focus:py-2 focus:text-fg">
          Skip to content
        </a>
        <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link href="/" aria-label="Modern Construction Company, home" className="flex shrink-0 items-center gap-3">
            <span className="relative block h-11 w-12 rounded-sm bg-white p-1">
              <Image src="/MCC-LOGO.png" alt="" fill sizes="48px" className="object-contain p-0.5" priority />
            </span>
            <span className="hidden flex-col text-[0.625rem] font-semibold leading-tight tracking-[0.16em] uppercase xl:flex">
              <span>Modern</span>
              <span>Construction Co.</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-10">
              {Links.slice(0, 4).map((l) => (
                <li key={l.id}>
                  <Link
                    href={l.href}
                    aria-current={isActive(pathname, l.href) ? 'page' : undefined}
                    className="link-line label py-1"
                  >
                    {l.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 lg:gap-4">
            <ThemeToggle />
            <Link
              href="/contact"
              data-magnetic=""
              aria-current={pathname === '/contact' ? 'page' : undefined}
              className="btn btn-red hidden lg:inline-flex"
            >
              <span>Contact Us</span>
              <ArrowRight className="btn-arrow" />
            </Link>
            <button
              type="button"
              className="label inline-flex h-11 items-center gap-3 px-1 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span>{open ? 'Close' : 'Menu'}</span>
              <span aria-hidden="true" className="relative block h-3 w-6">
                <span className={cn('absolute left-0 h-px w-6 bg-current transition-transform duration-500', open ? 'top-1.5 rotate-45' : 'top-0')} />
                <span className={cn('absolute left-0 h-px w-6 bg-current transition-transform duration-500', open ? 'top-1.5 -rotate-45' : 'top-3')} />
              </span>
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} pathname={pathname} />
    </>
  );
}
