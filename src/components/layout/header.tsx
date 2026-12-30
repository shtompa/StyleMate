"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Heart, Search, User } from "lucide-react";
import { Dialog } from "@/components/ui/dialog";
import { PageContainer } from "./page-container";

interface HeaderProps {
  wishlistCount?: number;
  isAuthenticated?: boolean;
}

const DESKTOP_LINKS = [
  { href: "/", label: "Home" },
  { href: "/explore", label: "Explore" },
  { href: "/style-quiz", label: "Find Your Style" },
  { href: "/recommendations", label: "For You" },
];

const QUICK_SEARCH_CHIPS = [
  { label: "Old Money", href: "/explore?style=old-money" },
  { label: "Linen", href: "/explore?q=linen" },
  { label: "Wedding", href: "/explore?occasion=wedding" },
  { label: "Minimalist", href: "/explore?style=minimalist" },
  { label: "Office", href: "/explore?occasion=office" },
  { label: "Streetwear", href: "/explore?style=streetwear" },
];

export function Header({ wishlistCount = 0, isAuthenticated = false }: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const searchTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 24);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  function handleSearchSubmit(event: React.FormEvent) {
    event.preventDefault();
    const trimmed = query.trim();
    setSearchOpen(false);
    setQuery("");
    router.push(trimmed ? `/explore?q=${encodeURIComponent(trimmed)}` : "/explore");
  }

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-[background-color,border-color,box-shadow] duration-200 ${
          scrolled
            ? "border-b border-[var(--border)] bg-[var(--bg-glass)] shadow-[var(--shadow-soft)] backdrop-blur-xl"
            : "border-b border-transparent bg-[var(--bg-primary)]/85 backdrop-blur-md"
        }`}
      >
        <PageContainer className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-8 lg:gap-10">
            <Link
              href="/"
              className="shrink-0 whitespace-nowrap font-serif text-[26px] leading-none tracking-[-0.02em] text-[var(--text-primary)] transition-opacity hover:opacity-80"
            >
              StyleMate
            </Link>

            <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
              {DESKTOP_LINKS.map((link) => {
                const isActive =
                  link.href === "/" ? pathname === "/" : pathname?.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors ${
                      isActive
                        ? "text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="header-active-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-0 -z-10 rounded-full bg-[var(--bg-secondary)]"
                        aria-hidden="true"
                      />
                    ) : null}
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              ref={searchTriggerRef}
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[var(--bg-secondary)]/85 px-3 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="sr-only lg:not-sr-only">Search looks</span>
              <kbd className="hidden rounded-full bg-[var(--glass-light)] px-1.5 py-0.5 font-mono text-[11px] font-medium text-[var(--text-tertiary)] lg:inline">
                ⌘K
              </kbd>
            </button>

            <Link
              href="/wishlist"
              className="relative inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-secondary)]"
            >
              <Heart className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">Wishlist (</span>
              <span className="tabular-nums inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--accent)] px-1.5 text-[11px] font-semibold leading-none text-white">
                {wishlistCount}
              </span>
              <span className="sr-only"> saved)</span>
            </Link>

            {isAuthenticated ? (
              <Link
                href="/profile"
                className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--text-primary)] px-4 text-xs font-medium text-[var(--bg-primary)] transition-[background-color,box-shadow] hover:bg-[var(--accent)] hover:shadow-[var(--shadow-accent)]"
              >
                <User className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Profile</span>
              </Link>
            ) : (
              <Link
                href="/login"
                className="inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-full bg-[var(--text-primary)] px-4 text-xs font-medium text-[var(--bg-primary)] transition-[background-color,box-shadow] hover:bg-[var(--accent)] hover:shadow-[var(--shadow-accent)]"
              >
                Login
              </Link>
            )}
          </div>
        </PageContainer>

        {/* Native CSS compositor scroll progress hairline */}
        <div
          aria-hidden="true"
          className="scroll-progress-bar pointer-events-none h-[2px] w-full scale-x-0 bg-[var(--accent)]/85"
        />
      </header>

      <Dialog
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        title="Search the Archive"
        returnFocusTo={searchTriggerRef}
      >
        <form onSubmit={handleSearchSubmit} className="space-y-5">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-tertiary)]"
              aria-hidden="true"
            />
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try “linen”, “Zara”, “old money”, “wedding”…"
              className="w-full rounded-full bg-[var(--bg-secondary)] py-3.5 pl-11 pr-5 text-base text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] transition-colors focus:bg-[var(--bg-primary)] sm:text-sm"
            />
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-medium text-[var(--text-tertiary)]">Popular searches</p>
            <div className="flex flex-wrap gap-2">
              {QUICK_SEARCH_CHIPS.map((chip) => (
                <Link
                  key={chip.label}
                  href={chip.href}
                  onClick={() => setSearchOpen(false)}
                  className="rounded-full bg-[var(--bg-secondary)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--text-primary)] hover:text-[var(--bg-primary)]"
                >
                  {chip.label}
                </Link>
              ))}
            </div>
          </div>
        </form>
      </Dialog>
    </>
  );
}
