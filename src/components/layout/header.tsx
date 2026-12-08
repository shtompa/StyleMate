"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { Heart, User } from "lucide-react";

interface HeaderProps {
  wishlistCount?: number;
  isAuthenticated?: boolean;
}

const DESKTOP_LINKS = [
  { href: "/", label: "Home" },
  { href: "/explore", label: "Explore" },
  { href: "/style-quiz", label: "Find Your Style" },
];

export function Header({ wishlistCount = 0, isAuthenticated = false }: HeaderProps) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border)] bg-[var(--bg-primary)]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-10">
          <Link
            href="/"
            className="font-serif text-2xl font-medium tracking-tight text-[var(--text-primary)]"
          >
            StyleMate
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {DESKTOP_LINKS.map((link) => {
              const isActive =
                link.href === "/" ? pathname === "/" : pathname?.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative pb-1.5 text-xs font-semibold uppercase tracking-[0.08em] transition-colors ${
                    isActive
                      ? "text-[var(--accent)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {link.label}
                  {isActive ? (
                    <motion.span
                      layoutId="header-active-tab"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-5">
          <Link
            href="/wishlist"
            className="relative flex items-center gap-1.5 text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
          >
            <Heart className="h-5 w-5" aria-hidden="true" />
            <span className="sr-only">Wishlist (</span>
            <span className="inline-flex min-w-5 items-center justify-center bg-[var(--accent)] px-1.5 py-0.5 text-[11px] font-semibold leading-none text-[var(--bg-primary)]">
              {wishlistCount}
            </span>
            <span className="sr-only"> saved)</span>
          </Link>

          {isAuthenticated ? (
            <Link
              href="/profile"
              className="inline-flex items-center gap-2 border border-[var(--text-primary)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-primary)] transition-colors hover:bg-[var(--text-primary)] hover:text-[var(--bg-primary)]"
            >
              <User className="h-4 w-4" aria-hidden="true" />
              Profile
            </Link>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center border border-[var(--text-primary)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-primary)] transition-colors hover:bg-[var(--text-primary)] hover:text-[var(--bg-primary)]"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
