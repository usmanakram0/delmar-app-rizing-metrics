"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, Phone } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { nav, serviceAreas, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [areasOpen, setAreasOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setServicesOpen(false);
    setAreasOpen(false);
    setOpen(false);
  }, [pathname]);

  const floating = scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 z-50 transition-[top,padding] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
        floating ? "top-3 px-3 sm:px-4" : "top-0 px-0",
      )}>
      <div
        className={cn(
          "mx-auto flex w-full items-center justify-between gap-4 border transition-[max-width,height,padding,border-radius,border-color,background-color,box-shadow,backdrop-filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
          floating
            ? "h-[68px] max-w-6xl rounded-[34px] border-white/12 bg-transparent px-4 shadow-[0_12px_40px_rgba(0,0,0,0.28)] backdrop-blur-xl sm:px-5"
            : cn(
                "h-[84px] max-w-full rounded-none px-4 shadow-none backdrop-blur-none sm:px-6",
                isHome
                  ? "border-transparent bg-transparent"
                  : "border-x-transparent border-t-transparent border-b-white/10 bg-[#0b1020]",
              ),
        )}>
        <Link href="/" className="relative z-10 flex items-center gap-3">
          <span className="relative size-11 overflow-hidden rounded-full ring-1 ring-white/20 sm:size-12">
            <Image
              src="/logo/logo.png"
              alt="Delmar Roofing and Siding logo"
              fill
              sizes="48px"
              className="object-cover"
              preload
            />
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block font-heading text-sm font-bold tracking-[0.16em] text-white uppercase">
              Delmar
            </span>
            <span className="block text-xs text-white/65">
              Roofing & Siding
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          <NavLink href="/">Home</NavLink>
          <NavLink href="/about">About Us</NavLink>
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}>
            <button
              type="button"
              className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm text-white/80 transition hover:bg-white/8 hover:text-white"
              aria-expanded={servicesOpen}
              onClick={() => setServicesOpen((value) => !value)}>
              Services
              <ChevronDown
                className={cn(
                  "size-4 transition",
                  servicesOpen && "rotate-180",
                )}
              />
            </button>
            <div
              className={cn(
                "absolute top-full left-1/2 z-50 w-[720px] -translate-x-1/2 pt-3 transition",
                servicesOpen ? "visible opacity-100" : "invisible opacity-0",
              )}>
              <div className="grid grid-cols-4 gap-4 rounded-2xl border border-white/10 bg-[#10182b]/95 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.35)] backdrop-blur-xl">
                {nav.services.map((group) => (
                  <div key={group.label}>
                    <Link
                      href={group.href}
                      className="font-heading text-sm font-bold text-white hover:text-primary">
                      {group.label}
                    </Link>
                    <div className="mt-3 flex flex-col gap-2">
                      {group.children.map((child) =>
                        child.ready ? (
                          <Link
                            key={child.label}
                            href={child.href}
                            className="text-sm text-white/70 transition hover:text-white">
                            {child.label}
                          </Link>
                        ) : (
                          <span
                            key={child.label}
                            className="text-sm text-white/35">
                            {child.label}
                          </span>
                        ),
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div
            className="relative"
            onMouseEnter={() => setAreasOpen(true)}
            onMouseLeave={() => setAreasOpen(false)}>
            <button
              type="button"
              className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm text-white/80 transition hover:bg-white/8 hover:text-white"
              aria-expanded={areasOpen}
              onClick={() => setAreasOpen((value) => !value)}>
              Areas
              <ChevronDown
                className={cn("size-4 transition", areasOpen && "rotate-180")}
              />
            </button>
            <div
              className={cn(
                "absolute top-full left-1/2 z-50 w-56 -translate-x-1/2 pt-3 transition",
                areasOpen ? "visible opacity-100" : "invisible opacity-0",
              )}>
              <div className="rounded-2xl border border-white/10 bg-[#10182b]/95 p-3 shadow-[0_20px_50px_rgba(0,0,0,0.35)] backdrop-blur-xl">
                {serviceAreas.map((area) => (
                  <Link
                    key={area}
                    href="/#areas"
                    className="block rounded-xl px-3 py-2 text-sm text-white/75 transition hover:bg-white/6 hover:text-white">
                    {area}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <NavLink href="/projects">Projects</NavLink>
          <NavLink href="/contact">Contact</NavLink>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-2 text-sm font-medium text-white/90 transition hover:text-primary">
            <Phone className="size-4 text-primary" />
            {site.phone}
          </a>
          <Link
            href="/contact"
            className="btn-glow inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90">
            Get a Free Estimate
          </Link>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white lg:hidden"
            aria-label="Open navigation menu">
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[88vw] border-white/10 bg-[#0b1020] text-white">
            <SheetHeader>
              <SheetTitle className="text-white">
                <Link
                  href="/"
                  className="relative z-10 flex items-center gap-3">
                  <Image
                    src="/logo/logo.png"
                    alt=""
                    width={40}
                    height={40}
                    className="size-10 rounded-full object-cover ring-1 ring-white/20"
                  />
                  <span className="leading-tight sm:block">
                    <span className="block font-heading text-sm font-bold tracking-[0.16em] text-white uppercase">
                      Delmar
                    </span>
                    <span className="block text-xs text-white/65">
                      Roofing & Siding
                    </span>
                  </span>
                </Link>
              </SheetTitle>
            </SheetHeader>
            <div className="mobile-nav-scroll flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto overscroll-contain px-4 pb-8">
              <MobileLink href="/" onClick={() => setOpen(false)}>
                Home
              </MobileLink>
              <MobileLink href="/about" onClick={() => setOpen(false)}>
                About Us
              </MobileLink>
              {nav.services.map((group) => (
                <div
                  key={group.label}
                  className="rounded-2xl border border-white/10 p-3">
                  <MobileLink href={group.href} onClick={() => setOpen(false)}>
                    {group.label}
                  </MobileLink>
                  <div className="mt-2 flex flex-col gap-1 pl-2">
                    {group.children.map((child) =>
                      child.ready ? (
                        <MobileLink
                          key={child.label}
                          href={child.href}
                          onClick={() => setOpen(false)}
                          muted>
                          {child.label}
                        </MobileLink>
                      ) : (
                        <span
                          key={child.label}
                          className="px-2 py-1 text-sm text-white/35">
                          {child.label}
                        </span>
                      ),
                    )}
                  </div>
                </div>
              ))}
              <MobileLink href="/projects" onClick={() => setOpen(false)}>
                Our Projects
              </MobileLink>
              <MobileLink href="/contact" onClick={() => setOpen(false)}>
                Contact
              </MobileLink>
              <a
                href={site.phoneHref}
                className="mt-2 py-2 inline-flex h-12 items-center justify-center rounded-full border border-white/15 text-sm">
                Call {site.phone}
              </a>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="btn-glow py-2 inline-flex h-12 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                Get a Free Estimate
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="rounded-full px-3 py-2 text-sm text-white/80 transition hover:bg-white/8 hover:text-white">
      {children}
    </Link>
  );
}

function MobileLink({
  href,
  children,
  onClick,
  muted = false,
}: {
  href: string;
  children: React.ReactNode;
  onClick: () => void;
  muted?: boolean;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "rounded-xl px-2 py-2 text-base",
        muted ? "text-white/70" : "font-medium text-white",
      )}>
      {children}
    </Link>
  );
}
