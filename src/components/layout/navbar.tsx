"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu as AccountMenu } from "@base-ui/react/menu";
import { Menu, Search, User, LogOut, Shield, PenLine, BookOpen, GraduationCap, HeartHandshake } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useAuth } from "@/lib/auth-context";
import { cn, getInitials } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";
import { NotificationBell } from "./notification-bell";
import type { ReactNode } from "react";

const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/artikel", label: "Materi Belajar" },
  { href: "/bacaan", label: "Bacaan & Berita" },
  { href: "/event", label: "Event" },
  { href: "/leaderboard", label: "Peringkat" },
  { href: "/badge", label: "Lencana" },
];

const audienceLinks = [
  { href: "/artikel", label: "Saya pelajar Pramuka", desc: "Materi belajar sesuai golongan", icon: BookOpen },
  { href: "/program/kursus-pembina", label: "Saya pembina", desc: "Kursus & materi membina", icon: GraduationCap },
  { href: "/bacaan", label: "Saya orang tua / wali", desc: "Berita & bacaan ringan", icon: HeartHandshake },
];

const accountLinks = [
  { href: "/kirim-artikel", label: "Kirim kontribusi", icon: PenLine },
  { href: "/profil", label: "Profil saya", icon: User },
  { href: "/profil#materi-saya", label: "Materi saya", icon: BookOpen },
];
const adminLink = { href: "/admin", label: "Panel admin", icon: Shield };
const accountItem = "flex min-h-10 cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm outline-none hover:bg-muted focus-visible:bg-muted data-highlighted:bg-muted";

function NavLinks({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return navLinks.map(({ href, label }) => {
    const current = pathname === href;
    const inSection = href !== "/" && pathname.startsWith(`${href}/`);
    const className = cn(
      "flex min-h-11 items-center rounded-lg px-3 text-sm font-medium whitespace-nowrap transition-colors",
      current || inSection ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground",
    );

    return (
      <Link
        key={href}
        href={href}
        onNavigate={onNavigate}
        aria-current={current ? "page" : inSection ? "location" : undefined}
        className={className}
      >
        {label}
      </Link>
    );
  });
}

function AccountHeading({ children, username }: { children: ReactNode; username: string }) {
  return (
    <div className="min-w-0 px-3 py-2">
      <p className="truncate text-sm font-semibold">{children}</p>
      <p className="truncate text-xs text-muted-foreground">@{username}</p>
    </div>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const { user, logout } = useAuth();
  const [logoutError, setLogoutError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const canModerate = user?.role === "admin" || user?.role === "moderator";
  const links = canModerate ? [...accountLinks, adminLink] : accountLinks;
  const searchClass = buttonVariants({ variant: "ghost", size: "icon", className: "size-11" });
  const searchIcon = <Search aria-hidden="true" className="size-4.5" />;

  useEffect(() => {
    if (!mobileOpen && !accountOpen) return;
    const desktop = window.matchMedia("(min-width: 64rem)");

    function handleBreakpoint(event: MediaQueryListEvent) {
      if (event.matches) setMobileOpen(false);
      else setAccountOpen(false);
    }

    function handleHistory() {
      setMobileOpen(false);
      setAccountOpen(false);
    }

    desktop.addEventListener("change", handleBreakpoint);
    window.addEventListener("popstate", handleHistory);
    return () => {
      desktop.removeEventListener("change", handleBreakpoint);
      window.removeEventListener("popstate", handleHistory);
    };
  }, [mobileOpen, accountOpen]);

  async function handleLogout() {
    setLogoutError("");
    setLoggingOut(true);
    try {
      await logout();
      setAccountOpen(false);
      setMobileOpen(false);
      router.push("/");
    } catch (error) {
      setLogoutError(error instanceof Error ? error.message : "Tidak bisa keluar dari akun.");
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <header className="sticky top-0 z-30 border-b bg-background/95 shadow-sm backdrop-blur supports-backdrop-filter:bg-background/85">
      <div className="mx-auto flex h-(--site-header-height) max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2 rounded-lg font-heading text-lg font-extrabold tracking-tight text-foreground sm:gap-2.5 sm:text-xl">
          <span aria-hidden="true" className="grid size-8 place-items-center rounded-lg bg-primary text-xl leading-none text-primary-foreground sm:size-9">⚜</span>
          <span className="sr-only min-[375px]:not-sr-only">Pramuka.net</span>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center lg:flex">
          <NavLinks pathname={pathname} />
        </nav>

        <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
          {pathname === "/artikel" ? (
            <a href="#cari" aria-label="Cari materi" className={searchClass}>{searchIcon}</a>
          ) : (
            <Link href="/artikel#cari" aria-label="Cari materi" className={searchClass}>{searchIcon}</Link>
          )}
          <ThemeToggle />
          {user && <NotificationBell />}

          {user ? (
            <AccountMenu.Root modal={false} open={accountOpen} onOpenChange={setAccountOpen}>
              <AccountMenu.Trigger
                aria-label="Menu akun"
                className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "ml-1 hidden size-11 rounded-full p-1 lg:inline-flex")}
              >
                <Avatar className="size-8">
                  <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">{getInitials(user.name)}</AvatarFallback>
                </Avatar>
              </AccountMenu.Trigger>
              <AccountMenu.Portal>
                <AccountMenu.Positioner align="end" sideOffset={8} className="z-60">
                  <AccountMenu.Popup aria-label="Akun" className="w-60 overflow-hidden rounded-xl border bg-popover p-1.5 text-popover-foreground shadow-lg">
                    <AccountHeading username={user.username}>{user.name}</AccountHeading>
                    <AccountMenu.Separator className="my-1 block border-t" />
                    {links.map(({ href, label, icon: Icon }) => (
                      <AccountMenu.LinkItem key={href} closeOnClick render={<Link href={href} />} className={accountItem}>
                        <Icon aria-hidden="true" className="size-4" />
                        {label}
                      </AccountMenu.LinkItem>
                    ))}
                    <AccountMenu.Separator className="my-1 block border-t" />
                    <AccountMenu.Item disabled={loggingOut} className={cn(accountItem, "text-destructive")} onClick={handleLogout}>
                      <LogOut aria-hidden="true" className="size-4" />
                      Keluar
                    </AccountMenu.Item>
                  </AccountMenu.Popup>
                </AccountMenu.Positioner>
              </AccountMenu.Portal>
            </AccountMenu.Root>
          ) : (
            <div className="ml-2 hidden items-center gap-2 lg:flex">
              <Link href="/login" className={buttonVariants({ variant: "outline", className: "h-10 px-4" })}>Masuk</Link>
              <Link href="/register" className={buttonVariants({ className: "h-10 px-4" })}>Daftar</Link>
            </div>
          )}

          <Sheet modal open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              aria-label="Buka menu navigasi"
              render={<Button variant="ghost" size="icon" className="size-11 lg:hidden" />}
            >
              <Menu aria-hidden="true" className="size-5" />
            </SheetTrigger>
            <SheetContent aria-modal="true" className="gap-0 data-[side=right]:w-[min(24rem,calc(100%_-_2rem))]">
              <SheetHeader className="border-b pr-16">
                <SheetTitle className="text-lg font-bold">Jelajahi Pramuka.net</SheetTitle>
                <SheetDescription>Pilih materi, bacaan, program, atau fitur akun.</SheetDescription>
              </SheetHeader>
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-3">
                <div className="mb-3 rounded-2xl border bg-muted/50 p-3">
                  <p className="px-1 pb-2 text-xs font-bold tracking-wide text-muted-foreground uppercase">
                    Baru di sini? Mulai dari sini
                  </p>
                  <div className="space-y-1">
                    {audienceLinks.map(({ href, label, desc, icon: Icon }) => (
                      <Link
                        key={href}
                        href={href}
                        onNavigate={() => setMobileOpen(false)}
                        className={cn(accountItem, "min-h-11")}
                      >
                        <Icon aria-hidden="true" className="size-4 shrink-0 text-primary" />
                        <span className="min-w-0">
                          <span className="block truncate font-semibold">{label}</span>
                          <span className="block truncate text-xs text-muted-foreground">{desc}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
                <nav aria-label="Navigasi seluler" className="space-y-1">
                  <NavLinks pathname={pathname} onNavigate={() => setMobileOpen(false)} />
                </nav>
                {user ? (
                  <div className="mt-3 space-y-1 border-t pt-3">
                    <AccountHeading username={user.username}>{user.name}</AccountHeading>
                    {links.map(({ href, label, icon: Icon }) => (
                      <Link key={href} href={href} onNavigate={() => setMobileOpen(false)} className={cn(accountItem, "min-h-11")}>
                        <Icon aria-hidden="true" className="size-4" />
                        {label}
                      </Link>
                    ))}
                    <button type="button" disabled={loggingOut} className={cn(accountItem, "min-h-11 w-full text-destructive")} onClick={handleLogout}>
                      <LogOut aria-hidden="true" className="size-4" />
                      Keluar
                    </button>
                    {logoutError && <p role="alert" className="px-3 text-sm text-destructive">{logoutError}</p>}
                  </div>
                ) : (
                  <div className="mt-3 grid grid-cols-2 gap-2 border-t pt-4">
                    <Link href="/login" onNavigate={() => setMobileOpen(false)} className={buttonVariants({ variant: "outline", className: "h-11" })}>Masuk</Link>
                    <Link href="/register" onNavigate={() => setMobileOpen(false)} className={buttonVariants({ className: "h-11" })}>Daftar</Link>
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      {logoutError && !mobileOpen && <p role="alert" className="mx-auto max-w-7xl px-4 py-2 text-sm text-destructive">{logoutError}</p>}
    </header>
  );
}
