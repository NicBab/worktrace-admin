"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import Link from "next/link";

import {
  Building2,
  CreditCard,
  LayoutDashboard,
  LogOut,
  ChevronDown,

  Menu,
  ScrollText,
  ShieldCheck,
  Settings,

  Users,
  X,
} from "lucide-react";

import { toast } from "sonner";

import {
  usePlatformSession,
} from "@/features/auth/PlatformSessionProvider";

import {
  getApiErrorMessage,
} from "@/lib/api/api-error";

//************************************************************** */

export type AdminSection =
  | "overview"
  | "organizations"
  | "users"
  | "billing"
  | "audit"
  | "security";

const navigation = [
  {
    id: "overview",
    label: "Overview",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    id: "organizations",
    label: "Organizations",
    href: "/organizations",
    icon: Building2,
  },
  {
    id: "users",
    label: "Users",
    href: "/users",
    icon: Users,
  },
  {
    id: "billing",
    label: "Billing",
    href: "/billing",
    icon: CreditCard,
  },
  {
    id: "audit",
    label: "Audit Logs",
    href: "/audit",
    icon: ScrollText,
  },
] as const;

//************************************************************** */

export function AdminShell({
  activeSection,
  title,
  description,
  children,
}: {
  activeSection: AdminSection;
  title: string;
  description: string;
  children: ReactNode;
}) {
  const { session, signOut } = usePlatformSession();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!userMenuOpen) return;
    const outside = (event: PointerEvent) => {
      if (!userMenuRef.current?.contains(event.target as Node)) setUserMenuOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setUserMenuOpen(false);
        userMenuRef.current?.querySelector("button")?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [userMenuOpen]);


  async function handleSignOut(): Promise<void> {
    if (isSigningOut) {
      return;
    }

    setIsSigningOut(true);

    try {
      await signOut();
    } catch (error) {
      toast.error(
        getApiErrorMessage(
          error,
          "Worktrace could not complete sign-out.",
        ),
      );
    } finally {
      setIsSigningOut(false);
    }
  }

  const displayName = session
    ? [
        session.user.firstName,
        session.user.lastName,
      ].filter(Boolean).join(" ")
    : "Administrator";

  //************************************************************** */

  return (
    <div className="min-h-screen bg-zinc-100">
      <Link
        href="#admin-main"
        className="sr-only z-50 rounded-lg bg-white px-4 py-2 text-sm text-zinc-900 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </Link>

      {mobileMenuOpen ? (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
        />
      ) : null}

      <aside
        id="admin-navigation"
        className={[
          "fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-zinc-950 text-white transition-transform lg:translate-x-0",
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-5">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3"
          >
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-orange-500">
              <ShieldCheck className="h-5 w-5" />
            </div>

            <div>
              <p className="text-lg font-bold tracking-tight">
                Worktrace
              </p>

              <p className="text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
                Platform Administration
              </p>
            </div>
          </Link>

          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setMobileMenuOpen(false)}
            className="rounded-lg p-1 text-zinc-400 hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav
          aria-label="Platform navigation"
          className="flex-1 space-y-1 overflow-y-auto px-3 py-6"
        >
          {navigation.map((item) => {
            const selected = activeSection === item.id;
            const Icon = item.icon;

            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={selected ? "page" : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className={[
                  "flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition",
                  selected
                    ? "bg-orange-500/15 text-orange-400"
                    : "text-zinc-400 hover:bg-white/5 hover:text-white",
                ].join(" ")}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

      </aside>

      <div className="lg:pl-64">
        <header className="flex min-h-20 items-center gap-4 border-b border-zinc-200 bg-white px-4 py-4 sm:px-8">
          <button
            type="button"
            aria-label="Open navigation"
            aria-expanded={mobileMenuOpen}
            aria-controls="admin-navigation"
            onClick={() => setMobileMenuOpen(true)}
            className="rounded-lg border border-zinc-200 p-2 text-zinc-600 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="min-w-0">
            <h1 className="text-xl font-bold tracking-tight text-zinc-900">
              {title}
            </h1>

            <p className="mt-1 text-sm text-zinc-500">
              {description}
            </p>
          </div>
          <div ref={userMenuRef} className="relative shrink-0 ml-auto">
            <button type="button" aria-label="User menu" aria-expanded={userMenuOpen} onClick={() => setUserMenuOpen(v => !v)} className="flex items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-zinc-100">
              <span className="grid size-8 shrink-0 place-items-center rounded-full border border-blue-200 bg-blue-50 text-blue-700 text-xs uppercase">{session?.user.firstName?.[0]}{session?.user.lastName?.[0]}</span>
              <span className="hidden sm:block"><span className="block max-w-36 truncate text-sm font-medium">{displayName}</span><span className="block text-xs capitalize text-zinc-500">{session?.platformAdmin.role === "SUPER_ADMIN" ? "Super Administrator" : "Platform Administrator"}</span></span>
              <ChevronDown className="size-4 text-zinc-500" />
            </button>
            {userMenuOpen && <div className="absolute right-0 top-full z-50 mt-2 w-64 max-w-[85vw] rounded-xl border border-zinc-200 bg-white text-zinc-900 shadow-xl">
              <div className="flex items-center gap-3 border-b border-zinc-200 p-4"><span className="grid size-8 shrink-0 place-items-center rounded-full border border-blue-200 bg-blue-50 text-blue-700 text-xs uppercase">{session?.user.firstName?.[0]}{session?.user.lastName?.[0]}</span><div className="min-w-0"><p className="truncate text-sm font-medium">{displayName}</p><p className="truncate text-xs text-zinc-500">{session?.user.email}</p></div></div>
              <div className="p-2"><Link href="/account/settings" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm hover:bg-zinc-100"><Settings className="size-4" />Settings</Link><Link href="/account/security" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm hover:bg-zinc-100"><ShieldCheck className="size-4" />Account security</Link></div>
              <div className="border-t border-zinc-200 p-2"><button type="button" disabled={isSigningOut} onClick={() => void handleSignOut()} className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left text-sm text-red-600 hover:bg-zinc-100 disabled:opacity-50"><LogOut className="size-4" />Log out</button></div>
            </div>}
          </div>
        </header>

        <main
          id="admin-main"
          tabIndex={-1}
          className="mx-auto max-w-[1600px] space-y-6 p-4 outline-none sm:p-8"
        >
          {process.env.NODE_ENV === "development" && process.env.NEXT_PUBLIC_ADMIN_PREVIEW === "true" && <p className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">Local UI preview — synthetic data, no server access.</p>}
          {children}
        </main>
      </div>
    </div>
  );
}

//************************************************************** */