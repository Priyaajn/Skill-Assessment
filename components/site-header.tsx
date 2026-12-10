
"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 sm:px-5">
      <nav className="relative mx-auto mt-3 flex h-[76px] w-full max-w-4xl items-center justify-between rounded-2xl bg-[#356493] px-5 shadow-lg sm:px-7">

        {/* Horizontal transparent logo */}
        <Link
          href="/"
          aria-label="SkillKwiz home"
          onClick={() => setIsMenuOpen(false)}
          className="flex w-[155px] shrink-0 items-center sm:w-[180px]"
        >
          <Image
            src="/images/skillkwiz-logo.svg"
            alt="SkillKwiz - How much do you know?"
            width={480}
            height={160}
            priority
            unoptimized
            className="h-auto w-full object-contain"
          />
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-4 lg:flex xl:gap-5">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap text-sm font-semibold transition hover:text-[#f6c648] ${
                isActive(link.href) ? "text-[#f6c648]" : "text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="/services"
            className="whitespace-nowrap rounded-full bg-[#f73e5d] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#df2d4d]"
          >
            Sign In
          </Link>
        </div>

        {/* Mobile menu */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          className="rounded-lg p-2 text-white hover:bg-white/10 lg:hidden"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        {isMenuOpen && (
          <div
            id="mobile-navigation"
            className="absolute left-0 right-0 top-[calc(100%+10px)] flex flex-col gap-1 rounded-xl bg-white p-4 shadow-xl lg:hidden"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`rounded-lg px-4 py-3 text-center font-semibold hover:bg-gray-100 ${
                  isActive(link.href) ? "text-[#f73e5d]" : "text-[#26354a]"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/services"
              onClick={() => setIsMenuOpen(false)}
              className="mt-2 rounded-full bg-[#f73e5d] px-4 py-3 text-center font-semibold text-white"
            >
              Sign In / Sign Up
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
