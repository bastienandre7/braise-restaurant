"use client";

import { useEffect, useState } from "react";

const navigation = [
  { label: "La carte", href: "#menu" },
  { label: "Notre histoire", href: "#histoire" },
  { label: "Galerie", href: "#galerie" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuMobileOpen, setMenuMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#1E110A]/95 backdrop-blur-md border-b border-[#D4B483]/10"
          : menuMobileOpen
            ? "bg-[#1E110A]/95 backdrop-blur-md border-b border-[#D4B483]/10 md:bg-transparent md:backdrop-blur-none md:border-b-transparent"
            : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-12 h-24 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="flex flex-col leading-none"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          <span className="text-[#F5ECD7] text-3xl font-light tracking-wide">
            Braise
          </span>
          <span className="text-[#D4B483] text-[11px] tracking-[0.3em] uppercase font-light">
            Uzès · Gard
          </span>
        </a>

        {/* Navigation desktop */}
        <nav className="hidden md:flex items-center gap-10">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[#D4C4A8] hover:text-[#F5ECD7] transition-colors duration-300 text-[13px] tracking-[0.18em] uppercase font-normal"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA réservation */}
        <a
          href="#reservation"
          className="hidden md:inline-flex items-center justify-center px-7 py-3 text-[12px] tracking-[0.15em] uppercase font-medium text-[#2C1A0E] bg-[#D4B483] hover:bg-[#C8A870] transition-colors duration-300"
        >
          Réserver
        </a>

        {/* Menu mobile connecté à l'état du Header */}
        <MobileMenu open={menuMobileOpen} setOpen={setMenuMobileOpen} />
      </div>
    </header>
  );
}

function MobileMenu({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  return (
    <div className="md:hidden">
      <button
        onClick={() => setOpen(!open)}
        className="text-[#F5ECD7] p-2"
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
      >
        <div className="w-6 flex flex-col gap-1.5">
          <span
            className={`block h-px bg-[#D4B483] transition-all duration-300 ${
              open ? "rotate-45 translate-y-[7px]" : ""
            }`}
          />
          <span
            className={`block h-px bg-[#D4B483] transition-all duration-300 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-px bg-[#D4B483] transition-all duration-300 ${
              open ? "-rotate-45 -translate-y-[7px]" : ""
            }`}
          />
        </div>
      </button>

      {/* Drawer mobile */}
      {open && (
        <div className="absolute top-24 left-0 right-0 bg-[#1E110A]/98 backdrop-blur-md border-t border-[#D4B483]/10 px-6 py-8 flex flex-col gap-6">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-[#D4C4A8] hover:text-[#F5ECD7] transition-colors text-sm tracking-widest uppercase font-light"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#reservation"
            onClick={() => setOpen(false)}
            className="inline-flex items-center justify-center px-6 py-3 text-[12px] tracking-[0.15em] uppercase font-medium text-[#2C1A0E] bg-[#D4B483] hover:bg-[#C8A870] transition-colors mt-2"
          >
            Réserver une table
          </a>
        </div>
      )}
    </div>
  );
}
