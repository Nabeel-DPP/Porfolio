"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { avatarAsset } from "@/content/avatar";
import { navItems } from "@/content/navigation";
import { profile } from "@/content/profile";
import { useScrollApi } from "@/components/smooth-scroll";
import { cn } from "@/lib/styles";

export function SiteHeader({ resumeAvailable }: { resumeAvailable: boolean }) {
  const pathname = usePathname();
  const scrollApi = useScrollApi();
  const [open, setOpen] = useState(false);
  const [sectionId, setSectionId] = useState<string | null>(null);
  const active = pathname.startsWith("/projects") ? "work" : sectionId;
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (pathname !== "/") return;
    const nodes = navItems
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => node instanceof HTMLElement);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setSectionId(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    scrollApi?.setLocked(open);
    if (!open) return;
    const panel = panelRef.current;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const focusable = panel.querySelectorAll<HTMLElement>("a, button");
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      scrollApi?.setLocked(false);
    };
  }, [open, scrollApi]);

  function onNavigate(event: MouseEvent<HTMLAnchorElement>, href: string) {
    const hashIndex = href.indexOf("#");
    if (hashIndex === -1) return;
    if (pathname !== "/") return;
    event.preventDefault();
    setOpen(false);
    const hash = href.slice(hashIndex);
    setSectionId(hash.slice(1));
    if (scrollApi) scrollApi.scrollToHash(hash);
    else document.querySelector(hash)?.scrollIntoView();
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line surface-glass">
      <div className="mx-auto flex h-16 w-full max-w-[1180px] items-center justify-between gap-4 px-5 md:px-8">
        <Link href="/" className="font-display text-2xl uppercase tracking-[0.04em]" onClick={() => setOpen(false)}>
          {profile.name}
        </Link>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              aria-current={active === item.id ? "true" : undefined}
              onClick={(event) => onNavigate(event, item.href)}
              className={cn(
                "text-sm text-ink-soft transition-colors hover:text-ink",
                active === item.id && "text-ink",
              )}
            >
              {item.label}
            </Link>
          ))}
          {resumeAvailable ? (
            <a
              href={avatarAsset.resumePath}
              download
              className="inline-flex items-center gap-2 border border-line-strong px-3 py-2 text-sm text-ink hover:border-accent"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Resume
            </a>
          ) : null}
        </nav>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center border border-line md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>
      {open ? (
        <div
          id="mobile-nav"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Primary"
          className="fixed inset-x-0 top-16 bottom-0 z-40 surface-glass-strong px-5 py-6 md:hidden"
        >
          <button
            ref={closeRef}
            type="button"
            className="mb-6 inline-flex items-center gap-2 text-sm text-ink-soft"
            onClick={() => setOpen(false)}
          >
            <X className="h-4 w-4" aria-hidden="true" />
            Close
          </button>
          <nav className="flex flex-col gap-2" aria-label="Mobile">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={(event) => onNavigate(event, item.href)}
                className="border-b border-line py-4 font-display text-5xl uppercase"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          {resumeAvailable ? (
            <a href={avatarAsset.resumePath} download className="mt-8 inline-flex items-center gap-2 text-sm text-accent">
              <Download className="h-4 w-4" aria-hidden="true" />
              Download resume
            </a>
          ) : null}
        </div>
      ) : null}
    </header>
  );
}

export function SiteHeaderFallback({ resumeAvailable }: { resumeAvailable: boolean }) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line surface-glass">
      <div className="mx-auto flex h-16 w-full max-w-[1180px] items-center justify-between px-5 md:px-8">
        <span className="font-display text-2xl uppercase tracking-[0.04em]">{profile.name}</span>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a key={item.id} href={item.href} className="text-sm text-ink-soft">
              {item.label}
            </a>
          ))}
          {resumeAvailable ? (
            <a href={avatarAsset.resumePath} download className="border border-line-strong px-3 py-2 text-sm">
              Resume
            </a>
          ) : null}
        </nav>
      </div>
    </header>
  );
}
