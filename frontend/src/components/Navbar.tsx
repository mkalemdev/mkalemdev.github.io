"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#expertise", label: "Stack" },
  { href: "#projects", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#testimonials", label: "Feedback" },
];

export function Navbar({ brand }: { brand: string }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#09090B]/85 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#"
          className="inline-flex items-center gap-2.5 font-mono text-xs font-medium tracking-[0.18em] text-[#F4F4F5] hover:text-[#E5A93C] transition-colors uppercase"
        >
          <span className="h-2 w-2 rounded-full bg-[#E5A93C]" aria-hidden="true" />
          <span>{brand}</span>
        </a>

        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-mono uppercase tracking-wider text-[#A1A1AA] hover:text-[#F4F4F5] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F4F4F5] text-[#09090B] text-xs font-semibold tracking-wide hover:bg-[#E5A93C] transition-colors"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-lg border border-white/10 text-[#A1A1AA] hover:text-[#F4F4F5]"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <nav
          className="md:hidden border-t border-white/[0.08] bg-[#09090B] px-6 py-4 flex flex-col gap-3"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-1.5 font-mono text-xs uppercase tracking-wider text-[#A1A1AA] hover:text-[#F4F4F5]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-1 px-4 py-2.5 rounded-full bg-[#F4F4F5] text-[#09090B] text-xs font-semibold text-center"
          >
            Start a Project
          </a>
        </nav>
      )}
    </header>
  );
}
