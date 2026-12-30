"use client";

import { MenuIcon, XIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/bridal", label: "Bridal" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({ businessName }: { businessName: string }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const list = (itemStyle: string) => links.map(({ href, label }) => {
    const isCurrent = pathname === href || pathname.startsWith(`${href}/`);
    return (
      <li key={href}>
        <Link
          href={href}
          aria-current={pathname === href ? "page" : undefined}
          onClick={() => setIsOpen(false)}
          className={`block underline-offset-8 hover:underline ${isCurrent ? "underline decoration-rose decoration-2" : ""} ${itemStyle}`}
        >
          {label}
        </Link>
      </li>
    );
  });

  return (
    <header
      className="sticky top-0 z-30 border-b border-line bg-ivory"
      onKeyDown={(event) => { if (event.key === "Escape") setIsOpen(false); }}
    >
      <div className="page-width flex min-h-18 items-center justify-between gap-6">
        <Link href="/" onClick={() => setIsOpen(false)} className="py-2 font-serif text-2xl leading-tight font-semibold">{businessName}</Link>
        <nav aria-label="Main" className="hidden md:block"><ul className="flex gap-8">{list("py-3")}</ul></nav>
        <button
          type="button" aria-expanded={isOpen} aria-controls="mobile-menu" aria-label="Menu"
          onClick={() => setIsOpen(!isOpen)} className="-mr-3 grid size-12 cursor-pointer place-items-center md:hidden"
        >
          {isOpen ? <XIcon aria-hidden /> : <MenuIcon aria-hidden />}
        </button>
      </div>
      <nav id="mobile-menu" aria-label="Mobile" hidden={!isOpen} className="border-t border-line md:hidden">
        <ul className="page-width py-4 font-serif text-3xl">{list("py-3")}</ul>
      </nav>
    </header>
  );
}
