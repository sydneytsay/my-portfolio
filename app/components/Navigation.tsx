"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { label: "Work", href: "work" },
  { label: "About", href: "about" },
  { label: "Contact", href: "contact" },
];

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + window.innerHeight / 3;
      for (const { href } of [...navLinks].reverse()) {
        const el = document.getElementById(href);
        if (el && el.offsetTop <= scrollY) {
          setActiveSection(href);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* ── Desktop Sidebar ─────────────────────────────── */}
      <nav
        className="hidden md:flex fixed top-0 left-0 h-full w-[220px] flex-col px-9 py-12 z-40 bg-[#f8f7f4] border-r border-neutral-200"
        aria-label="Primary navigation"
      >
        <ul className="flex flex-col gap-5 my-auto" role="list">
          {navLinks.map(({ label, href }) => (
            <li key={href}>
              <button
                onClick={() => scrollTo(href)}
                className={`text-[11px] tracking-[0.18em] uppercase transition-all duration-200 block ${
                  activeSection === href
                    ? "text-neutral-900 font-medium"
                    : "text-neutral-500 font-light hover:text-neutral-700"
                }`}
                aria-current={activeSection === href ? "true" : undefined}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        <p className="text-[9px] tracking-[0.28em] uppercase text-neutral-500 font-light mt-auto">
          © {new Date().getFullYear()}
        </p>
      </nav>

      {/* ── Mobile Header ───────────────────────────────── */}
      <header className="md:hidden fixed top-0 left-0 right-0 h-[60px] flex items-center justify-end px-6 z-50 bg-[#f8f7f4] border-b border-neutral-200">
        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="flex flex-col justify-between w-6 h-[18px] py-[1px]"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span
            className={`block w-full h-px bg-neutral-900 origin-center transition-transform duration-300 ${
              menuOpen ? "translate-y-[8px] rotate-45" : ""
            }`}
          />
          <span
            className={`block w-4 h-px bg-neutral-900 transition-all duration-300 ${
              menuOpen ? "opacity-0 w-0" : "opacity-100"
            }`}
          />
          <span
            className={`block w-full h-px bg-neutral-900 origin-center transition-transform duration-300 ${
              menuOpen ? "-translate-y-[8px] -rotate-45" : ""
            }`}
          />
        </button>
      </header>

      {/* ── Mobile Menu Overlay ─────────────────────────── */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-label="Navigation menu"
        aria-hidden={!menuOpen}
        className={`md:hidden fixed inset-0 top-[60px] z-40 bg-[#f8f7f4] flex flex-col px-8 py-12 transition-opacity duration-300 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <ul className="flex flex-col gap-8 flex-1" role="list">
          {navLinks.map(({ label, href }) => (
            <li key={href}>
              <button
                onClick={() => scrollTo(href)}
                tabIndex={menuOpen ? 0 : -1}
                className="text-3xl font-light tracking-[0.08em] uppercase text-neutral-900 hover:text-neutral-500 transition-colors duration-200"
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
        <p className="text-[9px] tracking-[0.28em] uppercase text-neutral-500 font-light">
          © {new Date().getFullYear()}
        </p>
      </div>
    </>
  );
}
