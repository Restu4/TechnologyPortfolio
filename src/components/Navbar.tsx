"use client";

import { useEffect, useState } from "react";
import { navItems } from "@/lib/data";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      if (window.scrollY < 100) {
        setActiveSection("");
        return;
      }

      let current = "";
      let closest = Infinity;

      for (const id of navItems) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = Math.abs(el.getBoundingClientRect().top);
        if (top < closest) {
          closest = top;
          current = id;
        }
      }

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-black/60 backdrop-blur-lg" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <a
          href="#"
          className="text-base font-medium tracking-tight text-zinc-50"
        >
          <span className="text-zinc-50" style={{ textShadow: "0 0 10px rgba(255,255,255,0.12)" }}>NARES.</span>
        </a>

        <div className="hidden items-center gap-10 text-base md:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className="group relative text-zinc-50 transition-colors duration-200"
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
              <span
                className={`absolute -bottom-1 left-0 h-px bg-zinc-50 transition-all duration-300 ${
                  activeSection === item ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </a>
          ))}
        </div>

        <button
          type="button"
          className="flex flex-col gap-1.5 p-1 md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block h-px w-5 bg-zinc-400 transition-all duration-200 ${
              mobileOpen ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-px w-5 bg-zinc-400 transition-all duration-200 ${
              mobileOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-px w-5 bg-zinc-400 transition-all duration-200 ${
              mobileOpen ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-zinc-800 bg-black md:hidden">
          <div className="flex flex-col gap-4 px-6 py-6">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item}`}
                className="text-base text-zinc-50 transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
